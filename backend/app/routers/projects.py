from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import get_current_user
from app.models import Project, User

router = APIRouter(prefix="/api/v1/projects", tags=["projects"])


class DateOut(BaseModel):
    label: str
    value: str


class StepOut(BaseModel):
    title: str
    status: str
    progress: int


class DeliverableOut(BaseModel):
    id: int
    name: str
    kind: str
    size: str | None = None
    isInvoice: bool = False
    href: str | None = None
    hasFile: bool = False


class ProjectOut(BaseModel):
    id: str
    title: str
    client: str
    service: str
    status: str
    statusLabel: str
    progress: int
    dates: list[DateOut]
    steps: list[StepOut]
    deliverables: list[DeliverableOut]


def to_out(p: Project) -> ProjectOut:
    return ProjectOut(
        id=p.slug,
        title=p.title,
        client=p.client_name,
        service=p.service,
        status=p.status,
        statusLabel=p.status_label,
        progress=p.progress,
        dates=[DateOut(**d) for d in (p.dates or [])],
        steps=[
            StepOut(title=s.title, status=s.status, progress=s.progress)
            for s in p.steps
        ],
        deliverables=[
            DeliverableOut(
                id=d.id,
                name=d.name,
                kind=d.kind,
                size=d.size,
                isInvoice=d.is_invoice,
                href=d.href,
                hasFile=bool(d.stored_name),
            )
            for d in p.deliverables
        ],
    )


@router.get("")
async def list_my_projects(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[ProjectOut]:
    result = await db.scalars(
        select(Project)
        .where(Project.user_id == current_user.id)
        .order_by(Project.id)
    )
    return [to_out(p) for p in result]