from fastapi import APIRouter, Depends, Request, status
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models import ContactMessage
from app.ratelimit import RateLimiter, client_ip, too_many

router = APIRouter(prefix="/api/v1/contact", tags=["contact"])

# Protection anti-spam : limites locales, à compléter par une protection distribuée
# lorsque plusieurs instances du backend seront utilisées.
contact_ip_attempts = RateLimiter(max_events=5, window=15 * 60)
contact_email_attempts = RateLimiter(max_events=3, window=60 * 60)


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(min_length=1, max_length=5000)


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_contact(
    payload: ContactIn,
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> dict[str, str]:
    ip = client_ip(request)
    email = str(payload.email).strip().lower()
    if contact_ip_attempts.is_blocked(ip) or contact_email_attempts.is_blocked(email):
        raise too_many()
    contact_ip_attempts.record(ip)
    contact_email_attempts.record(email)

    db.add(
        ContactMessage(
            name=payload.name.strip(),
            email=payload.email,
            message=payload.message.strip(),
        )
    )
    await db.commit()
    return {"status": "received"}