from datetime import date

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import get_current_user
from app.models import Deliverable, Invoice, Project, User

router = APIRouter(prefix="/api/v1/invoices", tags=["invoices"])


class InvoiceClientOut(BaseModel):
    id: int
    number: str
    description: str
    projectTitle: str | None
    amount: int
    currency: str
    status: str  # a_payer | payee | en_retard
    issuedOn: date
    dueOn: date | None
    paidOn: date | None
    fileId: int | None


class TotalOut(BaseModel):
    currency: str
    toPay: int
    overdue: int
    paid: int


class InvoicesResponse(BaseModel):
    invoices: list[InvoiceClientOut]
    totals: list[TotalOut]


@router.get("")
async def list_my_invoices(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> InvoicesResponse:
    result = await db.scalars(
        select(Invoice)
        .where(Invoice.user_id == current_user.id)
        .order_by(Invoice.issued_on.desc(), Invoice.id.desc())
    )
    today = date.today()
    out: list[InvoiceClientOut] = []
    totals: dict[str, TotalOut] = {}

    for inv in result:
        status = inv.status
        if status == "a_payer" and inv.due_on and inv.due_on < today:
            status = "en_retard"

        project = await db.get(Project, inv.project_id) if inv.project_id else None

        file_id: int | None = None
        if inv.deliverable_id:
            d = await db.get(Deliverable, inv.deliverable_id)
            if d and d.stored_name:
                file_id = d.id

        out.append(
            InvoiceClientOut(
                id=inv.id,
                number=inv.number,
                description=inv.description,
                projectTitle=project.title if project else None,
                amount=inv.amount,
                currency=inv.currency,
                status=status,
                issuedOn=inv.issued_on,
                dueOn=inv.due_on,
                paidOn=inv.paid_on,
                fileId=file_id,
            )
        )

        t = totals.setdefault(
            inv.currency,
            TotalOut(currency=inv.currency, toPay=0, overdue=0, paid=0),
        )
        if status == "payee":
            t.paid += inv.amount
        else:
            t.toPay += inv.amount
            if status == "en_retard":
                t.overdue += inv.amount

    return InvoicesResponse(invoices=out, totals=list(totals.values()))