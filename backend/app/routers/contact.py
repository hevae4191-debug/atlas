from typing import Annotated

from fastapi import APIRouter, Depends, Request, status
from pydantic import BaseModel, EmailStr, Field, field_validator
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models import ContactMessage
from app.ratelimit import RateLimiter, client_ip, too_many

router = APIRouter(prefix="/api/v1/contact", tags=["contact"])

# Limite anti-spam : cinq demandes par heure et par adresse IP.
contact_submissions = RateLimiter(max_events=5, window=60 * 60)

DatabaseSession = Annotated[AsyncSession, Depends(get_db)]


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(min_length=1, max_length=5000)

    @field_validator("name", "message", mode="before")
    @classmethod
    def normalize_required_text(cls, value: object) -> object:
        if isinstance(value, str):
            value = value.strip()
            if not value:
                raise ValueError("Ce champ ne peut pas être vide.")
        return value


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_contact(
    payload: ContactIn,
    request: Request,
    db: DatabaseSession,
) -> dict[str, str]:
    ip = client_ip(request)
    if contact_submissions.is_blocked(ip):
        raise too_many()

    # Count valid submissions only; Pydantic rejects malformed payloads first.
    contact_submissions.record(ip)
    db.add(
        ContactMessage(
            name=payload.name.strip(),
            email=payload.email,
            message=payload.message.strip(),
        )
    )
    await db.commit()
    return {"status": "received"}
