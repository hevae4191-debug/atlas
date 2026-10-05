from datetime import date
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Response, status
from pydantic import BaseModel, Field, model_validator
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import require_admin
from app.models import Deliverable, Invoice, Project, User

router = APIRouter(
    prefix="/api/v1/admin/invoices",
    tags=["admin-invoices"],
    dependencies=[Depends(require_admin)],
)


class InvoiceIn(BaseModel):
    number: str = Field(min_length=1, max_length=40)
    user_id: int
    project_slug: str | None = Field(default=None, max_length=60)
    deliverable_id: int | None = None
    description: str = Field(min_length=1, max_length=250)
    amount: int = Field(gt=0, le=2_000_000_000)
    currency: Literal["XOF", "EUR", "USD"] = "XOF"
    status: Literal["a_payer", "payee"] = "a_payer"
    issued_on: date
    due_on: date | None = None
    paid_on: date | None = None

    @model_validator(mode="after")
    def check_dates(self) -> "InvoiceIn":
        if self.due_on and self.due_on < self.issued_on:
            raise ValueError("L'échéance ne peut pas précéder la date d'émission.")
        return self


class InvoiceOut(BaseModel):
    id: int
    number: str
    user_id: int
    project_slug: str | None
    project_title: str | None
    deliverable_id: int | None
    description: str
    amount: int
    currency: str
    status: str
    issued_on: date
    due_on: date | None
    paid_on: date | None


async def to_out(db: AsyncSession, inv: Invoice) -> InvoiceOut:
    project = await db.get(Project, inv.project_id) if inv.project_id else None
    return InvoiceOut(
        id=inv.id,
        number=inv.number,
        user_id=inv.user_id,
        project_slug=project.slug if project else None,
        project_title=project.title if project else None,
        deliverable_id=inv.deliverable_id,
        description=inv.description,
        amount=inv.amount,
        currency=inv.currency,
        status=inv.status,
        issued_on=inv.issued_on,
        due_on=inv.due_on,
        paid_on=inv.paid_on,
    )


async def resolve_links(
    db: AsyncSession, payload: InvoiceIn
) -> tuple[int | None, int | None]:
    if await db.get(User, payload.user_id) is None:
        raise HTTPException(status_code=404, detail="Client introuvable.")

    project: Project | None = None
    if payload.project_slug:
        project = await db.scalar(
            select(Project).where(Project.slug == payload.project_slug)
        )
        if project is None:
            raise HTTPException(status_code=404, detail="Projet introuvable.")
        if project.user_id != payload.user_id:
            raise HTTPException(
                status_code=400,
                detail="Ce projet n'appartient pas à ce client.",
            )

    project_id = project.id if project else None
    deliverable_id: int | None = None
    if payload.deliverable_id is not None:
        deliverable = await db.get(Deliverable, payload.deliverable_id)
        if deliverable is None:
            raise HTTPException(status_code=404, detail="Livrable introuvable.")
        owner = await db.get(Project, deliverable.project_id)
        if owner is None or owner.user_id != payload.user_id:
            raise HTTPException(
                status_code=400,
                detail="Ce livrable n'appartient pas à ce client.",
            )
        if project_id is not None and deliverable.project_id != project_id:
            raise HTTPException(
                status_code=400,
                detail="Ce livrable n'appartient pas au projet choisi.",
            )
        project_id = deliverable.project_id
        deliverable_id = deliverable.id

    return project_id, deliverable_id


def apply_payload(
    inv: Invoice,
    payload: InvoiceIn,
    project_id: int | None,
    deliverable_id: int | None,
) -> None:
    inv.number = payload.number.strip()
    inv.user_id = payload.user_id
    inv.project_id = project_id
    inv.deliverable_id = deliverable_id
    inv.description = payload.description.strip()
    inv.amount = payload.amount
    inv.currency = payload.currency
    inv.status = payload.status
    inv.issued_on = payload.issued_on
    inv.due_on = payload.due_on
    if payload.status == "payee":
        inv.paid_on = payload.paid_on or date.today()
    else:
        inv.paid_on = None


def conflict() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_409_CONFLICT,
        detail="Ce numéro de facture existe déjà.",
    )


@router.get("")
async def list_invoices(db: AsyncSession = Depends(get_db)) -> list[InvoiceOut]:
    result = await db.scalars(select(Invoice).order_by(Invoice.id.desc()))
    return [await to_out(db, inv) for inv in result]


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_invoice(
    payload: InvoiceIn, db: AsyncSession = Depends(get_db)
) -> InvoiceOut:
    project_id, deliverable_id = await resolve_links(db, payload)
    inv = Invoice()
    apply_payload(inv, payload, project_id, deliverable_id)
    db.add(inv)
    try:
        await db.commit()
    except IntegrityError:
        await db.rollback()
        raise conflict()
    return await to_out(db, inv)


@router.put("/{invoice_id}")
async def update_invoice(
    invoice_id: int, payload: InvoiceIn, db: AsyncSession = Depends(get_db)
) -> InvoiceOut:
    inv = await db.get(Invoice, invoice_id)
    if inv is None:
        raise HTTPException(status_code=404, detail="Facture introuvable.")
    project_id, deliverable_id = await resolve_links(db, payload)
    apply_payload(inv, payload, project_id, deliverable_id)
    try:
        await db.commit()
    except IntegrityError:
        await db.rollback()
        raise conflict()
    return await to_out(db, inv)


@router.delete("/{invoice_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_invoice(
    invoice_id: int, db: AsyncSession = Depends(get_db)
) -> Response:
    inv = await db.get(Invoice, invoice_id)
    if inv is None:
        raise HTTPException(status_code=404, detail="Facture introuvable.")
    await db.delete(inv)
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)