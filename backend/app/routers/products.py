import os
import secrets
from typing import Literal

from fastapi import (
    APIRouter,
    Depends,
    File,
    HTTPException,
    Response,
    UploadFile,
    status,
)
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import require_admin
from app.models import Product
from app.routers.files import UPLOAD_DIR, safe_path

router = APIRouter(prefix="/api/v1", tags=["products"])

Category = Literal[
    "ordinateurs",
    "smartphones",
    "accessoires",
    "vetements",
    "cosmetiques",
    "electronique",
]

CATEGORY_LABELS = {
    "ordinateurs": "Ordinateurs et bureautique",
    "smartphones": "Smartphones",
    "accessoires": "Accessoires",
    "vetements": "Vêtements",
    "cosmetiques": "Produits cosmétiques",
    "electronique": "Appareils électroniques",
}

MAX_IMAGE_BYTES = 2 * 1024 * 1024

# type MIME -> (extension, test de signature)
IMAGE_TYPES = {
    "image/jpeg": (".jpg", lambda b: b.startswith(b"\xff\xd8\xff")),
    "image/png": (".png", lambda b: b.startswith(b"\x89PNG\r\n\x1a\n")),
    "image/webp": (
        ".webp",
        lambda b: b[:4] == b"RIFF" and b[8:12] == b"WEBP",
    ),
}
MIME_BY_EXT = {ext: mime for mime, (ext, _) in IMAGE_TYPES.items()}


class ProductIn(BaseModel):
    name: str = Field(min_length=1, max_length=150)
    description: str = Field(default="", max_length=3000)
    category: Category
    price: int = Field(gt=0, le=2_000_000_000)
    currency: Literal["XOF", "EUR", "USD"] = "XOF"
    is_available: bool = True


class ProductOut(BaseModel):
    id: int
    name: str
    description: str
    category: str
    category_label: str
    price: int
    currency: str
    has_image: bool
    is_available: bool


def to_out(p: Product) -> ProductOut:
    return ProductOut(
        id=p.id,
        name=p.name,
        description=p.description,
        category=p.category,
        category_label=CATEGORY_LABELS.get(p.category, p.category),
        price=p.price,
        currency=p.currency,
        has_image=bool(p.image_name),
        is_available=p.is_available,
    )


def remove_image(name: str | None) -> None:
    if not name:
        return
    try:
        safe_path(name).unlink(missing_ok=True)
    except HTTPException:
        pass


async def get_or_404(db: AsyncSession, product_id: int) -> Product:
    product = await db.get(Product, product_id)
    if product is None:
        raise HTTPException(status_code=404, detail="Produit introuvable.")
    return product


# ---------- Public ----------


@router.get("/products")
async def list_public_products(
    category: Category | None = None,
    db: AsyncSession = Depends(get_db),
) -> list[ProductOut]:
    query = select(Product).where(Product.is_available.is_(True))
    if category:
        query = query.where(Product.category == category)
    result = await db.scalars(query.order_by(Product.id.desc()))
    return [to_out(p) for p in result]


@router.get("/products/{product_id}/image")
async def product_image(
    product_id: int,
    db: AsyncSession = Depends(get_db),
) -> FileResponse:
    product = await db.get(Product, product_id)
    if product is None or not product.is_available or not product.image_name:
        raise HTTPException(status_code=404, detail="Image introuvable.")
    path = safe_path(product.image_name)
    if not path.is_file():
        raise HTTPException(status_code=404, detail="Image introuvable.")
    ext = os.path.splitext(product.image_name)[1].lower()
    return FileResponse(
        path,
        media_type=MIME_BY_EXT.get(ext, "application/octet-stream"),
        headers={"Cache-Control": "public, max-age=300"},
    )


# ---------- Admin ----------

admin = APIRouter(
    prefix="/admin/products",
    dependencies=[Depends(require_admin)],
)


@admin.get("")
async def list_all_products(
    db: AsyncSession = Depends(get_db),
) -> list[ProductOut]:
    result = await db.scalars(select(Product).order_by(Product.id.desc()))
    return [to_out(p) for p in result]


@admin.get("/{product_id}/image")
async def admin_product_image(
    product_id: int, db: AsyncSession = Depends(get_db)
) -> FileResponse:
    product = await get_or_404(db, product_id)
    if not product.image_name:
        raise HTTPException(status_code=404, detail="Image introuvable.")
    path = safe_path(product.image_name)
    if not path.is_file():
        raise HTTPException(status_code=404, detail="Image introuvable.")
    ext = os.path.splitext(product.image_name)[1].lower()
    return FileResponse(
        path, media_type=MIME_BY_EXT.get(ext, "application/octet-stream")
    )


@admin.post("", status_code=status.HTTP_201_CREATED)
async def create_product(
    payload: ProductIn, db: AsyncSession = Depends(get_db)
) -> ProductOut:
    product = Product(
        name=payload.name.strip(),
        description=payload.description.strip(),
        category=payload.category,
        price=payload.price,
        currency=payload.currency,
        is_available=payload.is_available,
    )
    db.add(product)
    await db.commit()
    await db.refresh(product)
    return to_out(product)


@admin.put("/{product_id}")
async def update_product(
    product_id: int,
    payload: ProductIn,
    db: AsyncSession = Depends(get_db),
) -> ProductOut:
    product = await get_or_404(db, product_id)
    product.name = payload.name.strip()
    product.description = payload.description.strip()
    product.category = payload.category
    product.price = payload.price
    product.currency = payload.currency
    product.is_available = payload.is_available
    await db.commit()
    return to_out(product)


@admin.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_product(
    product_id: int, db: AsyncSession = Depends(get_db)
) -> Response:
    product = await get_or_404(db, product_id)
    old = product.image_name
    await db.delete(product)
    await db.commit()
    remove_image(old)
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@admin.post("/{product_id}/image")
async def upload_image(
    product_id: int,
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
) -> ProductOut:
    product = await get_or_404(db, product_id)

    data = await file.read(MAX_IMAGE_BYTES + 1)
    if not data:
        raise HTTPException(status_code=400, detail="Le fichier est vide.")
    if len(data) > MAX_IMAGE_BYTES:
        raise HTTPException(
            status_code=413, detail="Image trop volumineuse (2 Mo maximum)."
        )

    ext: str | None = None
    for _mime, (e, check) in IMAGE_TYPES.items():
        if check(data):
            ext = e
            break
    if ext is None:
        raise HTTPException(
            status_code=400, detail="Formats acceptés : JPEG, PNG ou WebP."
        )

    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    new_name = f"prod-{secrets.token_hex(16)}{ext}"
    safe_path(new_name).write_bytes(data)

    old = product.image_name
    product.image_name = new_name
    try:
        await db.commit()
    except BaseException:
        safe_path(new_name).unlink(missing_ok=True)
        raise
    remove_image(old)
    return to_out(product)


@admin.delete("/{product_id}/image")
async def delete_image(
    product_id: int, db: AsyncSession = Depends(get_db)
) -> ProductOut:
    product = await get_or_404(db, product_id)
    old = product.image_name
    product.image_name = None
    await db.commit()
    remove_image(old)
    return to_out(product)


router.include_router(admin)