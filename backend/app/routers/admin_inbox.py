from datetime import datetime
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import require_admin
from app.models import ContactMessage, Ticket, User

router = APIRouter(
    prefix="/api/v1/admin",
    tags=["admin-inbox"],
    dependencies=[Depends(require_admin)],
)

LIMIT = 200


class ContactOut(BaseModel):
    id: int
    name: str
    email: str
    message: str
    created_at: datetime


class AdminTicketOut(BaseModel):
    id: int
    subject: str
    project_id: str | None
    message: str
    status: str
    created_at: datetime
    user_id: int
    user_name: str
    user_email: str


class TicketStatusIn(BaseModel):
    status: Literal["ouvert", "en_cours", "resolu"]


def ticket_out(t: Ticket, u: User) -> AdminTicketOut:
    return AdminTicketOut(
        id=t.id,
        subject=t.subject,
        project_id=t.project_id,
        message=t.message,
        status=t.status,
        created_at=t.created_at,
        user_id=u.id,
        user_name=u.full_name,
        user_email=u.email,
    )


@router.get("/messages")
async def list_contact_messages(
    db: AsyncSession = Depends(get_db),
) -> list[ContactOut]:
    result = await db.scalars(
        select(ContactMessage).order_by(ContactMessage.id.desc()).limit(LIMIT)
    )
    return [
        ContactOut(
            id=m.id,
            name=m.name,
            email=m.email,
            message=m.message,
            created_at=m.created_at,
        )
        for m in result
    ]


@router.get("/tickets")
async def list_all_tickets(
    db: AsyncSession = Depends(get_db),
) -> list[AdminTicketOut]:
    result = await db.execute(
        select(Ticket, User)
        .join(User, Ticket.user_id == User.id)
        .order_by(Ticket.id.desc())
        .limit(LIMIT)
    )
    return [ticket_out(t, u) for t, u in result.all()]


@router.put("/tickets/{ticket_id}/status")
async def set_ticket_status(
    ticket_id: int,
    payload: TicketStatusIn,
    db: AsyncSession = Depends(get_db),
) -> AdminTicketOut:
    ticket = await db.get(Ticket, ticket_id)
    if ticket is None:
        raise HTTPException(status_code=404, detail="Ticket introuvable.")
    user = await db.get(User, ticket.user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="Client introuvable.")
    ticket.status = payload.status
    await db.commit()
    return ticket_out(ticket, user)