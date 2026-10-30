import os
import secrets
from datetime import datetime, timezone
from typing import Literal

from fastapi import (
    APIRouter,
    Depends,
    File,
    Form,
    HTTPException,
    Response,
    UploadFile,
    status,
)
from pydantic import BaseModel, Field, model_validator
from sqlalchemy import case, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app import storage
from app.database import get_db
from app.deps import get_current_user, require_admin
from app.models import FreelancerProfile, Gig, GigOrder, OrderMessage, PortfolioItem, User
from app.ratelimit import RateLimiter, too_many

router = APIRouter(prefix="/api/v1/freelance", tags=["freelance"])

COMMISSION_PERCENT = 5
MIN_PRICE = {"essentiel": 3000, "standard": 5000, "premium": 10000}
MAX_DELIVERY_BYTES = 25 * 1024 * 1024
CHUNK = 1024 * 1024

# 10 commandes par heure et par client
order_limiter = RateLimiter(max_events=10, window=60 * 60)

DELIVERY_TYPES = {
    ".pdf": (b"%PDF", "application/pdf"),
    ".zip": (b"PK\x03\x04", "application/zip"),
    ".png": (b"\x89PNG\r\n\x1a\n", "image/png"),
    ".jpg": (b"\xff\xd8\xff", "image/jpeg"),
    ".jpeg": (b"\xff\xd8\xff", "image/jpeg"),
    ".webp": (b"RIFF", "image/webp"),
}

Category = Literal["logo", "affiche", "flyer", "snapchat", "autre"]
Tier = Literal["essentiel", "standard", "premium"]


# ---------- Schémas ----------


class ProfileIn(BaseModel):
    display_name: str = Field(min_length=2, max_length=120)
    bio: str = Field(default="", max_length=1500)
    skills: str = Field(default="", max_length=250)
    city: str = Field(default="", max_length=80)
    phone: str = Field(min_length=6, max_length=30)


class ProfileOut(BaseModel):
    id: int
    display_name: str
    bio: str
    skills: str
    city: str
    phone: str
    status: str


class PortfolioIn(BaseModel):
    title: str = Field(min_length=3, max_length=120)
    description: str = Field(default="", max_length=2000)
    category: str = Field(default="autre", max_length=30)
    project_url: str | None = Field(default=None, max_length=500)
    is_featured: bool = False

    @model_validator(mode="after")
    def validate_project_url(self) -> "PortfolioIn":
        if self.project_url and not self.project_url.startswith(("https://", "http://")):
            raise ValueError("Le lien doit commencer par https:// ou http://.")
        return self


class PortfolioOut(BaseModel):
    id: int
    profile_id: int
    title: str
    description: str
    category: str
    project_url: str | None
    is_featured: bool


class GigIn(BaseModel):
    title: str = Field(min_length=3, max_length=150)
    description: str = Field(default="", max_length=3000)
    category: Category
    tier: Tier
    price: int = Field(gt=0, le=5_000_000)
    delivery_days: int = Field(ge=1, le=60)
    is_active: bool = True

    @model_validator(mode="after")
    def check_price(self) -> "GigIn":
        if self.price < MIN_PRICE[self.tier]:
            raise ValueError(
                f"Prix minimum pour ce niveau : {MIN_PRICE[self.tier]} FCFA."
            )
        return self


class GigOut(BaseModel):
    id: int
    profile_id: int
    title: str
    description: str
    category: str
    tier: str
    price: int
    delivery_days: int
    is_active: bool
    freelancer_name: str
    freelancer_city: str
    freelancer_bio: str
    rating_avg: float | None
    reviews_count: int
    completed: int


class OrderIn(BaseModel):
    gig_id: int
    brief: str = Field(min_length=10, max_length=3000)


class RespondIn(BaseModel):
    accept: bool


class ReviewIn(BaseModel):
    rating: int = Field(ge=1, le=5)
    review: str = Field(default="", max_length=1000)


class OrderOut(BaseModel):
    id: int
    gig_title: str
    price: int
    commission: int
    payout: int
    brief: str
    status: str
    payment_status: str
    delivery_note: str
    has_file: bool
    delivery_name: str | None
    rating: int | None
    review: str | None
    created_at: datetime
    delivered_at: datetime | None
    client_name: str
    freelancer_name: str


# ---------- Utilitaires ----------


async def get_profile(db: AsyncSession, user: User) -> FreelancerProfile | None:
    return await db.scalar(
        select(FreelancerProfile).where(FreelancerProfile.user_id == user.id)
    )


async def get_approved_profile(db: AsyncSession, user: User) -> FreelancerProfile:
    profile = await get_profile(db, user)
    if profile is None or profile.status != "approved":
        raise HTTPException(
            status_code=403,
            detail="Votre profil freelance doit d'abord être validé par ATLAS.",
        )
    return profile


async def stats(
    db: AsyncSession, profile_ids: list[int]
) -> dict[int, tuple[float | None, int, int]]:
    if not profile_ids:
        return {}
    rows = await db.execute(
        select(
            GigOrder.profile_id,
            func.avg(GigOrder.rating),
            func.count(GigOrder.rating),
            func.sum(case((GigOrder.status == "terminee", 1), else_=0)),
        )
        .where(GigOrder.profile_id.in_(profile_ids))
        .group_by(GigOrder.profile_id)
    )
    return {
        pid: (float(avg) if avg is not None else None, int(cnt), int(done or 0))
        for pid, avg, cnt, done in rows.all()
    }


def gig_out(
    g: Gig,
    p: FreelancerProfile,
    st: dict[int, tuple[float | None, int, int]],
) -> GigOut:
    avg, cnt, done = st.get(p.id, (None, 0, 0))
    return GigOut(
        id=g.id,
        profile_id=p.id,
        title=g.title,
        description=g.description,
        category=g.category,
        tier=g.tier,
        price=g.price,
        delivery_days=g.delivery_days,
        is_active=g.is_active,
        freelancer_name=p.display_name,
        freelancer_city=p.city,
        freelancer_bio=p.bio,
        rating_avg=round(avg, 1) if avg is not None else None,
        reviews_count=cnt,
        completed=done,
    )


def profile_out(p: FreelancerProfile) -> ProfileOut:
    return ProfileOut(
        id=p.id,
        display_name=p.display_name,
        bio=p.bio,
        skills=p.skills,
        city=p.city,
        phone=p.phone,
        status=p.status,
    )


def order_out(o: GigOrder, client_name: str, freelancer_name: str) -> OrderOut:
    return OrderOut(
        id=o.id,
        gig_title=o.gig_title,
        price=o.price,
        commission=o.commission,
        payout=o.price - o.commission,
        brief=o.brief,
        status=o.status,
        payment_status=o.payment_status,
        delivery_note=o.delivery_note,
        has_file=bool(o.delivery_file),
        delivery_name=o.delivery_name,
        rating=o.rating,
        review=o.review,
        created_at=o.created_at,
        delivered_at=o.delivered_at,
        client_name=client_name,
        freelancer_name=freelancer_name,
    )


def can_access_order_file(
    user: User, order: GigOrder, profile: FreelancerProfile | None
) -> bool:
    """Only the client, the order's freelancer, or an admin may download delivery."""
    return (
        user.role == "admin"
        or order.client_id == user.id
        or (profile is not None and profile.user_id == user.id)
    )


# ---------- Public ----------


@router.get("/gigs")
async def list_gigs(
    category: Category | None = None, db: AsyncSession = Depends(get_db)
) -> list[GigOut]:
    query = (
        select(Gig, FreelancerProfile)
        .join(FreelancerProfile, Gig.profile_id == FreelancerProfile.id)
        .where(Gig.is_active.is_(True), FreelancerProfile.status == "approved")
    )
    if category:
        query = query.where(Gig.category == category)
    rows = (await db.execute(query.order_by(Gig.id.desc()).limit(100))).all()
    st = await stats(db, list({p.id for _, p in rows}))
    return [gig_out(g, p, st) for g, p in rows]


# ---------- Profil du freelance ----------


@router.get("/me")
async def my_profile(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> ProfileOut | None:
    profile = await get_profile(db, user)
    return profile_out(profile) if profile else None


@router.put("/me")
async def save_profile(
    payload: ProfileIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> ProfileOut:
    profile = await get_profile(db, user)
    if profile is None:
        profile = FreelancerProfile(user_id=user.id, status="pending")
        db.add(profile)
    profile.display_name = payload.display_name.strip()
    profile.bio = payload.bio.strip()
    profile.skills = payload.skills.strip()
    profile.city = payload.city.strip()
    profile.phone = payload.phone.strip()
    await db.commit()
    await db.refresh(profile)
    return profile_out(profile)


# ---------- Portfolio professionnel ----------


def portfolio_out(item: PortfolioItem) -> PortfolioOut:
    return PortfolioOut(
        id=item.id,
        profile_id=item.profile_id,
        title=item.title,
        description=item.description,
        category=item.category,
        project_url=item.project_url,
        is_featured=item.is_featured,
    )


@router.get("/profiles/{profile_id}/portfolio")
async def public_portfolio(
    profile_id: int, db: AsyncSession = Depends(get_db)
) -> list[PortfolioOut]:
    profile = await db.get(FreelancerProfile, profile_id)
    if profile is None or profile.status != "approved":
        raise HTTPException(status_code=404, detail="Profil introuvable.")
    rows = await db.scalars(
        select(PortfolioItem)
        .where(PortfolioItem.profile_id == profile_id)
        .order_by(PortfolioItem.is_featured.desc(), PortfolioItem.created_at.desc())
        .limit(30)
    )
    return [portfolio_out(item) for item in rows]


@router.get("/me/portfolio")
async def my_portfolio(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> list[PortfolioOut]:
    profile = await get_profile(db, user)
    if profile is None:
        return []
    rows = await db.scalars(
        select(PortfolioItem)
        .where(PortfolioItem.profile_id == profile.id)
        .order_by(PortfolioItem.is_featured.desc(), PortfolioItem.created_at.desc())
    )
    return [portfolio_out(item) for item in rows]


@router.post("/me/portfolio", status_code=status.HTTP_201_CREATED)
async def create_portfolio_item(
    payload: PortfolioIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> PortfolioOut:
    profile = await get_profile(db, user)
    if profile is None:
        raise HTTPException(status_code=403, detail="Créez d'abord votre profil freelance.")
    item = PortfolioItem(profile_id=profile.id, **payload.model_dump())
    db.add(item)
    await db.commit()
    await db.refresh(item)
    return portfolio_out(item)


@router.put("/me/portfolio/{item_id}")
async def update_portfolio_item(
    item_id: int,
    payload: PortfolioIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> PortfolioOut:
    profile = await get_profile(db, user)
    item = await db.get(PortfolioItem, item_id)
    if profile is None or item is None or item.profile_id != profile.id:
        raise HTTPException(status_code=404, detail="Réalisation introuvable.")
    for key, value in payload.model_dump().items():
        setattr(item, key, value)
    await db.commit()
    await db.refresh(item)
    return portfolio_out(item)


@router.delete("/me/portfolio/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_portfolio_item(
    item_id: int,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> Response:
    profile = await get_profile(db, user)
    item = await db.get(PortfolioItem, item_id)
    if profile is None or item is None or item.profile_id != profile.id:
        raise HTTPException(status_code=404, detail="Réalisation introuvable.")
    await db.delete(item)
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


# ---------- Prestations du freelance ----------


@router.get("/me/gigs")
async def my_gigs(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> list[GigOut]:
    profile = await get_approved_profile(db, user)
    st = await stats(db, [profile.id])
    result = await db.scalars(
        select(Gig).where(Gig.profile_id == profile.id).order_by(Gig.id.desc())
    )
    return [gig_out(g, profile, st) for g in result]


@router.post("/me/gigs", status_code=status.HTTP_201_CREATED)
async def create_gig(
    payload: GigIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> GigOut:
    profile = await get_approved_profile(db, user)
    gig = Gig(profile_id=profile.id)
    apply_gig(gig, payload)
    db.add(gig)
    await db.commit()
    await db.refresh(gig)
    return gig_out(gig, profile, await stats(db, [profile.id]))


def apply_gig(gig: Gig, payload: GigIn) -> None:
    gig.title = payload.title.strip()
    gig.description = payload.description.strip()
    gig.category = payload.category
    gig.tier = payload.tier
    gig.price = payload.price
    gig.delivery_days = payload.delivery_days
    gig.is_active = payload.is_active


async def own_gig(db: AsyncSession, gig_id: int, profile: FreelancerProfile) -> Gig:
    gig = await db.get(Gig, gig_id)
    if gig is None or gig.profile_id != profile.id:
        raise HTTPException(status_code=404, detail="Prestation introuvable.")
    return gig


@router.put("/me/gigs/{gig_id}")
async def update_gig(
    gig_id: int,
    payload: GigIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> GigOut:
    profile = await get_approved_profile(db, user)
    gig = await own_gig(db, gig_id, profile)
    apply_gig(gig, payload)
    await db.commit()
    return gig_out(gig, profile, await stats(db, [profile.id]))


@router.delete("/me/gigs/{gig_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_gig(
    gig_id: int,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> Response:
    profile = await get_approved_profile(db, user)
    gig = await own_gig(db, gig_id, profile)
    used = await db.scalar(
        select(func.count()).select_from(GigOrder).where(GigOrder.gig_id == gig.id)
    )
    if used:
        raise HTTPException(
            status_code=409,
            detail="Cette prestation a des commandes : désactivez-la plutôt.",
        )
    await db.delete(gig)
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


# ---------- Commandes ----------


@router.post("/orders", status_code=status.HTTP_201_CREATED)
async def create_order(
    payload: OrderIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> OrderOut:
    if order_limiter.is_blocked(str(user.id)):
        raise too_many()
    gig = await db.get(Gig, payload.gig_id)
    profile = await db.get(FreelancerProfile, gig.profile_id) if gig else None
    if (
        gig is None
        or not gig.is_active
        or profile is None
        or profile.status != "approved"
    ):
        raise HTTPException(status_code=404, detail="Prestation introuvable.")
    if profile.user_id == user.id:
        raise HTTPException(
            status_code=400,
            detail="Vous ne pouvez pas commander votre propre prestation.",
        )
    order_limiter.record(str(user.id))
    order = GigOrder(
        gig_id=gig.id,
        client_id=user.id,
        profile_id=profile.id,
        gig_title=gig.title,
        price=gig.price,
        commission=gig.price * COMMISSION_PERCENT // 100,
        brief=payload.brief.strip(),
    )
    db.add(order)
    await db.commit()
    await db.refresh(order)
    return order_out(order, user.full_name, profile.display_name)


@router.get("/orders/mine")
async def orders_as_client(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> list[OrderOut]:
    rows = (
        await db.execute(
            select(GigOrder, FreelancerProfile)
            .join(FreelancerProfile, GigOrder.profile_id == FreelancerProfile.id)
            .where(GigOrder.client_id == user.id)
            .order_by(GigOrder.id.desc())
        )
    ).all()
    return [order_out(o, user.full_name, p.display_name) for o, p in rows]


@router.get("/orders/received")
async def orders_as_freelancer(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> list[OrderOut]:
    profile = await get_profile(db, user)
    if profile is None:
        return []
    rows = (
        await db.execute(
            select(GigOrder, User)
            .join(User, GigOrder.client_id == User.id)
            .where(GigOrder.profile_id == profile.id)
            .order_by(GigOrder.id.desc())
        )
    ).all()
    return [order_out(o, u.full_name, profile.display_name) for o, u in rows]


async def freelancer_order(
    db: AsyncSession, order_id: int, user: User
) -> tuple[GigOrder, FreelancerProfile]:
    profile = await get_profile(db, user)
    order = await db.get(GigOrder, order_id)
    if profile is None or order is None or order.profile_id != profile.id:
        raise HTTPException(status_code=404, detail="Commande introuvable.")
    return order, profile


async def client_order(db: AsyncSession, order_id: int, user: User) -> GigOrder:
    order = await db.get(GigOrder, order_id)
    if order is None or order.client_id != user.id:
        raise HTTPException(status_code=404, detail="Commande introuvable.")
    return order


@router.put("/orders/{order_id}/respond")
async def respond(
    order_id: int,
    payload: RespondIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> OrderOut:
    order, profile = await freelancer_order(db, order_id, user)
    if order.status != "demandee":
        raise HTTPException(status_code=400, detail="Cette commande a déjà reçu une réponse.")
    order.status = "acceptee" if payload.accept else "refusee"
    await db.commit()
    client = await db.get(User, order.client_id)
    return order_out(order, client.full_name if client else "", profile.display_name)


@router.post("/orders/{order_id}/deliver")
async def deliver(
    order_id: int,
    note: str = Form(""),
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> OrderOut:
    order, profile = await freelancer_order(db, order_id, user)
    if order.status != "acceptee":
        raise HTTPException(status_code=400, detail="Cette commande n'attend pas de livraison.")
    if order.payment_status != "recu":
        raise HTTPException(
            status_code=400,
            detail="Le paiement n'a pas encore été reçu par ATLAS : attendez sa confirmation.",
        )

    display_name = os.path.basename((file.filename or "").replace("\\", "/"))
    display_name = "".join(c for c in display_name if c.isprintable())[:240].strip()
    ext = os.path.splitext(display_name)[1].lower()
    if ext not in DELIVERY_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Formats acceptés : PDF, ZIP, PNG, JPEG ou WebP.",
        )
    signature, mime = DELIVERY_TYPES[ext]

    stored = f"gig-{secrets.token_hex(16)}{ext}"
    tmp = storage.temp_path()
    total = 0
    try:
        with open(tmp, "wb") as out:
            first = True
            while True:
                chunk = await file.read(CHUNK)
                if not chunk:
                    break
                if first:
                    if not chunk.startswith(signature) or (
                        ext == ".webp" and chunk[8:12] != b"WEBP"
                    ):
                        raise HTTPException(
                            status_code=400,
                            detail="Le contenu ne correspond pas au type du fichier.",
                        )
                    first = False
                total += len(chunk)
                if total > MAX_DELIVERY_BYTES:
                    raise HTTPException(
                        status_code=413,
                        detail="Fichier trop volumineux (25 Mo maximum).",
                    )
                out.write(chunk)
        if total == 0:
            raise HTTPException(status_code=400, detail="Le fichier est vide.")
        await storage.store_from_path(stored, tmp, mime)
    except BaseException:
        tmp.unlink(missing_ok=True)
        raise

    try:
        order.delivery_file = stored
        order.delivery_name = display_name or f"livraison{ext}"
        order.delivery_note = note.strip()[:1000]
        order.status = "livree"
        order.delivered_at = datetime.now(timezone.utc)
        await db.commit()
    except BaseException:
        await storage.delete(stored)
        raise

    client = await db.get(User, order.client_id)
    return order_out(order, client.full_name if client else "", profile.display_name)


@router.put("/orders/{order_id}/validate")
async def validate(
    order_id: int,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> OrderOut:
    order = await client_order(db, order_id, user)
    if order.status != "livree":
        raise HTTPException(status_code=400, detail="Aucune livraison à valider.")
    order.status = "terminee"
    await db.commit()
    profile = await db.get(FreelancerProfile, order.profile_id)
    return order_out(order, user.full_name, profile.display_name if profile else "")


@router.post("/orders/{order_id}/review")
async def review(
    order_id: int,
    payload: ReviewIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> OrderOut:
    order = await client_order(db, order_id, user)
    if order.status != "terminee":
        raise HTTPException(status_code=400, detail="Validez d'abord la livraison.")
    if order.rating is not None:
        raise HTTPException(status_code=409, detail="Vous avez déjà donné votre avis.")
    order.rating = payload.rating
    order.review = payload.review.strip()
    await db.commit()
    profile = await db.get(FreelancerProfile, order.profile_id)
    return order_out(order, user.full_name, profile.display_name if profile else "")


@router.get("/orders/{order_id}/file")
async def order_file(
    order_id: int,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> Response:
    not_found = HTTPException(status_code=404, detail="Fichier introuvable.")
    order = await db.get(GigOrder, order_id)
    if (
        order is None
        or not order.delivery_file
        or order.status not in ("livree", "terminee")
    ):
        raise not_found
    profile = await db.get(FreelancerProfile, order.profile_id)
    if not can_access_order_file(user, order, profile):
        raise not_found
    ext = os.path.splitext(order.delivery_file)[1].lower()
    return await storage.serve(
        order.delivery_file,
        media_type=DELIVERY_TYPES.get(ext, (b"", "application/octet-stream"))[1],
        filename=order.delivery_name or f"livraison{ext}",
    )



# ---------- Conversation liée à une commande ----------


class MessageIn(BaseModel):
    body: str = Field(min_length=1, max_length=3000)


class MessageOut(BaseModel):
    id: int
    order_id: int
    sender_id: int
    sender_name: str
    body: str
    created_at: datetime


async def accessible_order(
    order_id: int, db: AsyncSession, user: User
) -> tuple[GigOrder, FreelancerProfile]:
    order = await db.get(GigOrder, order_id)
    if order is None:
        raise HTTPException(status_code=404, detail="Commande introuvable.")
    profile = await db.get(FreelancerProfile, order.profile_id)
    if profile is None or (user.role != "admin" and order.client_id != user.id and profile.user_id != user.id):
        raise HTTPException(status_code=404, detail="Commande introuvable.")
    return order, profile


@router.get("/orders/{order_id}/messages")
async def list_order_messages(
    order_id: int,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> list[MessageOut]:
    order, profile = await accessible_order(order_id, db, user)
    rows = (await db.execute(
        select(OrderMessage, User)
        .join(User, OrderMessage.sender_id == User.id)
        .where(OrderMessage.order_id == order.id)
        .order_by(OrderMessage.created_at.asc(), OrderMessage.id.asc())
        .limit(300)
    )).all()
    return [
        MessageOut(id=m.id, order_id=m.order_id, sender_id=m.sender_id,
                   sender_name=u.full_name, body=m.body, created_at=m.created_at)
        for m, u in rows
    ]


@router.post("/orders/{order_id}/messages", status_code=status.HTTP_201_CREATED)
async def send_order_message(
    order_id: int,
    payload: MessageIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> MessageOut:
    order, profile = await accessible_order(order_id, db, user)
    if order.status in ("terminee", "annulee", "refusee"):
        raise HTTPException(status_code=409, detail="Cette commande est clôturée : la conversation est en lecture seule.")
    body = payload.body.strip()
    if not body:
        raise HTTPException(status_code=422, detail="Le message ne peut pas être vide.")
    message = OrderMessage(order_id=order.id, sender_id=user.id, body=body)
    db.add(message)
    await db.commit()
    await db.refresh(message)
    return MessageOut(id=message.id, order_id=message.order_id, sender_id=message.sender_id,
                      sender_name=user.full_name, body=message.body, created_at=message.created_at)


# ---------- Administration ----------

admin = APIRouter(prefix="/admin", dependencies=[Depends(require_admin)])


class AdminProfileOut(ProfileOut):
    user_name: str
    user_email: str


class AdminOrderOut(OrderOut):
    client_email: str
    freelancer_phone: str


class ProfileStatusIn(BaseModel):
    status: Literal["pending", "approved", "rejected"]


class PaymentIn(BaseModel):
    payment_status: Literal["recu", "verse", "rembourse"]


@admin.get("/profiles")
async def admin_profiles(db: AsyncSession = Depends(get_db)) -> list[AdminProfileOut]:
    rows = (
        await db.execute(
            select(FreelancerProfile, User)
            .join(User, FreelancerProfile.user_id == User.id)
            .order_by(FreelancerProfile.id.desc())
        )
    ).all()
    return [
        AdminProfileOut(
            **profile_out(p).model_dump(), user_name=u.full_name, user_email=u.email
        )
        for p, u in rows
    ]


@admin.put("/profiles/{profile_id}/status")
async def admin_profile_status(
    profile_id: int,
    payload: ProfileStatusIn,
    db: AsyncSession = Depends(get_db),
) -> ProfileOut:
    profile = await db.get(FreelancerProfile, profile_id)
    if profile is None:
        raise HTTPException(status_code=404, detail="Profil introuvable.")
    profile.status = payload.status
    await db.commit()
    return profile_out(profile)


@admin.get("/orders")
async def admin_orders(db: AsyncSession = Depends(get_db)) -> list[AdminOrderOut]:
    rows = (
        await db.execute(
            select(GigOrder, User, FreelancerProfile)
            .join(User, GigOrder.client_id == User.id)
            .join(FreelancerProfile, GigOrder.profile_id == FreelancerProfile.id)
            .order_by(GigOrder.id.desc())
            .limit(200)
        )
    ).all()
    return [
        AdminOrderOut(
            **order_out(o, u.full_name, p.display_name).model_dump(),
            client_email=u.email,
            freelancer_phone=p.phone,
        )
        for o, u, p in rows
    ]


@admin.put("/orders/{order_id}/payment")
async def admin_payment(
    order_id: int,
    payload: PaymentIn,
    db: AsyncSession = Depends(get_db),
) -> dict[str, str]:
    order = await db.get(GigOrder, order_id)
    if order is None:
        raise HTTPException(status_code=404, detail="Commande introuvable.")
    new = payload.payment_status
    ok = (
        (new == "recu" and order.status == "acceptee" and order.payment_status == "a_payer")
        or (new == "verse" and order.status == "terminee" and order.payment_status == "recu")
        or (new == "rembourse" and order.status == "annulee" and order.payment_status == "recu")
    )
    if not ok:
        raise HTTPException(
            status_code=400,
            detail="Ce changement de paiement n'est pas possible dans l'état actuel.",
        )
    order.payment_status = new
    await db.commit()
    return {"status": "ok"}


@admin.put("/orders/{order_id}/cancel")
async def admin_cancel(
    order_id: int, db: AsyncSession = Depends(get_db)
) -> dict[str, str]:
    order = await db.get(GigOrder, order_id)
    if order is None:
        raise HTTPException(status_code=404, detail="Commande introuvable.")
    if order.status in ("terminee", "annulee"):
        raise HTTPException(status_code=400, detail="Cette commande ne peut plus être annulée.")
    order.status = "annulee"
    await db.commit()
    return {"status": "ok"}


router.include_router(admin)