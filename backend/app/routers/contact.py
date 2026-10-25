import time
from collections import deque

from fastapi import APIRouter, Depends, Request, status
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models import ContactMessage

router = APIRouter(prefix="/api/v1/contact", tags=["contact"])


class ContactRateLimiter:
    """Limiteur local borné pour éviter la croissance illimitée des clés en mémoire."""

    def __init__(
        self, max_events: int, window: int, max_tracked_keys: int = 10_000
    ) -> None:
        self.max_events = max_events
        self.window = window
        self.max_tracked_keys = max_tracked_keys
        self._events: dict[str, deque[float]] = {}

    def _events_for(self, key: str, now: float) -> deque[float] | None:
        events = self._events.get(key)
        if events is None:
            return None
        while events and now - events[0] >= self.window:
            events.popleft()
        if not events:
            self._events.pop(key, None)
            return None
        return events

    def is_blocked(self, key: str) -> bool:
        events = self._events_for(key, time.monotonic())
        return events is not None and len(events) >= self.max_events

    def record(self, key: str) -> None:
        now = time.monotonic()
        events = self._events_for(key, now)
        if events is None:
            if len(self._events) >= self.max_tracked_keys:
                # Les dictionnaires conservent l'ordre d'insertion en Python 3.7+.
                oldest_key = next(iter(self._events), None)
                if oldest_key is not None:
                    self._events.pop(oldest_key, None)
            events = deque()
            self._events[key] = events
        events.append(now)


# Protections locales : 5 soumissions/IP sur 15 minutes et 3/adresse e-mail/heure.
# Ces limites sont propres à une instance et ne remplacent pas un rate limiter distribué.
contact_ip_attempts = ContactRateLimiter(max_events=5, window=15 * 60)
contact_email_attempts = ContactRateLimiter(max_events=3, window=60 * 60)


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
    ip = request.client.host if request.client else "inconnu"
    email = str(payload.email).strip().lower()
    if contact_ip_attempts.is_blocked(ip) or contact_email_attempts.is_blocked(email):
        from fastapi import HTTPException

        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Trop de tentatives. Réessayez dans quelques minutes.",
        )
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
