from datetime import datetime

from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import get_current_user
from app.models import Ticket, User

router = APIRouter(prefix="/api/v1/tickets", tags=["tickets"])


class TicketIn(BaseModel):
    subject: str = Field(min_length=1, max_length=150)
    project_id: str | None = Field(default=None, max_length=60)
    message: str = Field(min_length=1, max_length=5000)


class TicketOut(BaseModel):
    id: int
    subject: str
    project_id: str | None
    message: str
    status: str
    created_at: datetime


def to_out(t: Ticket) -> TicketOut:
    return TicketOut(
        id=t.id,
        subject=t.subject,
        project_id=t.project_id,
        message=t.message,
        status=t.status,
        created_at=t.created_at,
    )


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_ticket(
    payload: TicketIn,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> TicketOut:
    ticket = Ticket(
        user_id=current_user.id,
        subject=payload.subject.strip(),
        project_id=payload.project_id or None,
        message=payload.message.strip(),
    )
    db.add(ticket)
    await db.commit()
    await db.refresh(ticket)
    return to_out(ticket)


@router.get("")
async def list_my_tickets(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[TicketOut]:
    result = await db.scalars(
        select(Ticket)
        .where(Ticket.user_id == current_user.id)
        .order_by(Ticket.created_at.desc())
    )
    return [to_out(t) for t in result]