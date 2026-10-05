from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models import ContactMessage

router = APIRouter(prefix="/api/v1/contact", tags=["contact"])


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(min_length=1, max_length=5000)


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_contact(
    payload: ContactIn, db: AsyncSession = Depends(get_db)
) -> dict[str, str]:
    db.add(
        ContactMessage(
            name=payload.name.strip(),
            email=payload.email,
            message=payload.message.strip(),
        )
    )
    await db.commit()
    return {"status": "received"}