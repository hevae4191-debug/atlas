from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import get_current_user
from app.models import User

router = APIRouter(prefix="/api/v1/users", tags=["users"])


class UserOut(BaseModel):
    id: int
    email: str
    full_name: str
    role: str


class UserUpdate(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)


def user_out(current_user: User) -> UserOut:
    return UserOut(
        id=current_user.id,
        email=current_user.email,
        full_name=current_user.full_name,
        role=current_user.role,
    )


@router.get("/me")
async def read_me(current_user: User = Depends(get_current_user)) -> UserOut:
    return user_out(current_user)


@router.patch("/me")
async def update_me(
    payload: UserUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> UserOut:
    """Allow a user to update their display name without exposing role or credentials."""
    current_user.full_name = payload.full_name.strip()
    await db.commit()
    await db.refresh(current_user)
    return user_out(current_user)
