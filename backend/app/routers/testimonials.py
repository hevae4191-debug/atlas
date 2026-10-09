from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import require_admin
from app.models import Testimonial
from app.ratelimit import RateLimiter, client_ip, too_many

router = APIRouter(prefix="/api/v1", tags=["testimonials"])

# 3 témoignages déposés par heure et par adresse IP
submissions = RateLimiter(max_events=3, window=60 * 60)


class TestimonialIn(BaseModel):
    author_name: str = Field(min_length=1, max_length=120)
    author_role: str = Field(default="", max_length=150)
    message: str = Field(min_length=10, max_length=1500)
    rating: int = Field(ge=1, le=5)
    # Public : l'auteur accepte la publication.
    # Admin : vous certifiez avoir l'accord de l'auteur.
    consent: bool


class PublicOut(BaseModel):
    id: int
    author_name: str
    author_role: str
    message: str
    rating: int


class AdminOut(PublicOut):
    is_approved: bool
    created_at: datetime


class ApprovalIn(BaseModel):
    is_approved: bool


def to_public(t: Testimonial) -> PublicOut:
    return PublicOut(
        id=t.id,
        author_name=t.author_name,
        author_role=t.author_role,
        message=t.message,
        rating=t.rating,
    )


def to_admin(t: Testimonial) -> AdminOut:
    return AdminOut(
        **to_public(t).model_dump(),
        is_approved=t.is_approved,
        created_at=t.created_at,
    )


def build(payload: TestimonialIn, approved: bool) -> Testimonial:
    if not payload.consent:
        raise HTTPException(
            status_code=400,
            detail="L'accord de publication est obligatoire.",
        )
    return Testimonial(
        author_name=payload.author_name.strip(),
        author_role=payload.author_role.strip(),
        message=payload.message.strip(),
        rating=payload.rating,
        is_approved=approved,
    )


@router.get("/testimonials")
async def list_public(db: AsyncSession = Depends(get_db)) -> list[PublicOut]:
    result = await db.scalars(
        select(Testimonial)
        .where(Testimonial.is_approved.is_(True))
        .order_by(Testimonial.id.desc())
        .limit(50)
    )
    return [to_public(t) for t in result]


@router.post("/testimonials", status_code=status.HTTP_201_CREATED)
async def submit(
    payload: TestimonialIn,
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> dict[str, str]:
    ip = client_ip(request)
    if submissions.is_blocked(ip):
        raise too_many()
    item = build(payload, approved=False)
    submissions.record(ip)
    db.add(item)
    await db.commit()
    return {"status": "pending"}


admin = APIRouter(
    prefix="/admin/testimonials",
    dependencies=[Depends(require_admin)],
)


@admin.get("")
async def list_all(db: AsyncSession = Depends(get_db)) -> list[AdminOut]:
    result = await db.scalars(select(Testimonial).order_by(Testimonial.id.desc()))
    return [to_admin(t) for t in result]


@admin.post("", status_code=status.HTTP_201_CREATED)
async def create(
    payload: TestimonialIn, db: AsyncSession = Depends(get_db)
) -> AdminOut:
    item = build(payload, approved=True)
    db.add(item)
    await db.commit()
    await db.refresh(item)
    return to_admin(item)


@admin.put("/{item_id}/approval")
async def set_approval(
    item_id: int, payload: ApprovalIn, db: AsyncSession = Depends(get_db)
) -> AdminOut:
    item = await db.get(Testimonial, item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Témoignage introuvable.")
    item.is_approved = payload.is_approved
    await db.commit()
    return to_admin(item)


@admin.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
async def remove(item_id: int, db: AsyncSession = Depends(get_db)) -> Response:
    item = await db.get(Testimonial, item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Témoignage introuvable.")
    await db.delete(item)
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


router.include_router(admin)