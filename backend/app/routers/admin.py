import re
import secrets
import unicodedata
from pathlib import Path
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Response, status
from pydantic import BaseModel, Field, field_validator
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import require_admin
from app.models import Deliverable, Project, Step, User
from app.storage import delete_sync
from app.routers.projects import ProjectOut, to_out

router = APIRouter(
    prefix="/api/v1/admin",
    tags=["admin"],
    dependencies=[Depends(require_admin)],
)


class ClientOut(BaseModel):
    id: int
    email: str
    full_name: str


class AdminProjectOut(ProjectOut):
    user_id: int


class DateIn(BaseModel):
    label: str = Field(min_length=1, max_length=60)
    value: str = Field(min_length=1, max_length=60)


class StepIn(BaseModel):
    title: str = Field(min_length=1, max_length=250)
    status: Literal["termine", "en_cours", "a_venir"]
    progress: int = Field(ge=0, le=100)


class DeliverableIn(BaseModel):
    id: int | None = None
    name: str = Field(min_length=1, max_length=250)
    kind: Literal["pdf", "xlsx", "zip", "link"]
    size: str | None = Field(default=None, max_length=20)
    isInvoice: bool = False
    href: str | None = Field(default=None, max_length=500)

    @field_validator("href")
    @classmethod
    def href_must_be_http(cls, v: str | None) -> str | None:
        if v and not (v.startswith("https://") or v.startswith("http://")):
            raise ValueError("Le lien doit commencer par http:// ou https://")
        return v or None


class ProjectIn(BaseModel):
    user_id: int
    title: str = Field(min_length=1, max_length=200)
    client: str = Field(min_length=1, max_length=150)
    service: str = Field(min_length=1, max_length=150)
    status: Literal["en_cours", "termine", "en_attente"]
    statusLabel: str = Field(min_length=1, max_length=80)
    progress: int = Field(ge=0, le=100)
    dates: list[DateIn] = Field(default_factory=list, max_length=10)
    steps: list[StepIn] = Field(default_factory=list, max_length=30)
    deliverables: list[DeliverableIn] = Field(default_factory=list, max_length=50)


def make_slug(title: str) -> str:
    base = unicodedata.normalize("NFKD", title).encode("ascii", "ignore").decode()
    base = re.sub(r"[^a-z0-9]+", "-", base.lower()).strip("-")[:40] or "projet"
    return f"{base}-{secrets.token_hex(3)}"


def build_steps(items: list[StepIn]) -> list[Step]:
    return [
        Step(position=i, title=s.title, status=s.status, progress=s.progress)
        for i, s in enumerate(items)
    ]


def build_new_deliverable(position: int, d: DeliverableIn) -> Deliverable:
    return Deliverable(
        position=position,
        name=d.name,
        kind=d.kind,
        size=d.size,
        is_invoice=d.isInvoice,
        href=d.href,
    )


def update_existing_deliverable(
    current: Deliverable, position: int, item: DeliverableIn
) -> None:
    """Apply editable fields without overwriting metadata for uploaded files."""
    current.position = position
    current.name = item.name
    current.is_invoice = item.isInvoice
    if not current.stored_name:
        current.kind = item.kind
        current.size = item.size
        current.href = item.href


def to_admin_out(p: Project) -> AdminProjectOut:
    return AdminProjectOut(**to_out(p).model_dump(), user_id=p.user_id)


async def get_project_or_404(db: AsyncSession, slug: str) -> Project:
    project = await db.scalar(select(Project).where(Project.slug == slug))
    if project is None:
        raise HTTPException(status_code=404, detail="Projet introuvable.")
    return project


async def ensure_user_exists(db: AsyncSession, user_id: int) -> None:
    if await db.get(User, user_id) is None:
        raise HTTPException(status_code=404, detail="Client introuvable.")


def remove_files(stored_names: list[str]) -> None:
    for name in stored_names:
        try:
            delete_sync(name)
        except HTTPException:
            pass


@router.get("/clients")
async def list_clients(db: AsyncSession = Depends(get_db)) -> list[ClientOut]:
    result = await db.scalars(
        select(User).where(User.role == "client").order_by(User.full_name)
    )
    return [ClientOut(id=u.id, email=u.email, full_name=u.full_name) for u in result]


@router.get("/projects")
async def list_all_projects(
    db: AsyncSession = Depends(get_db),
) -> list[AdminProjectOut]:
    result = await db.scalars(select(Project).order_by(Project.id))
    return [to_admin_out(p) for p in result]


@router.post("/projects", status_code=status.HTTP_201_CREATED)
async def create_project(
    payload: ProjectIn, db: AsyncSession = Depends(get_db)
) -> AdminProjectOut:
    await ensure_user_exists(db, payload.user_id)
    project = Project(
        slug=make_slug(payload.title),
        user_id=payload.user_id,
        title=payload.title.strip(),
        client_name=payload.client.strip(),
        service=payload.service.strip(),
        status=payload.status,
        status_label=payload.statusLabel.strip(),
        progress=payload.progress,
        dates=[d.model_dump() for d in payload.dates],
        steps=build_steps(payload.steps),
        deliverables=[
            build_new_deliverable(i, d) for i, d in enumerate(payload.deliverables)
        ],
    )
    db.add(project)
    await db.commit()
    return to_admin_out(project)


@router.put("/projects/{slug}")
async def update_project(
    slug: str, payload: ProjectIn, db: AsyncSession = Depends(get_db)
) -> AdminProjectOut:
    project = await get_project_or_404(db, slug)
    await ensure_user_exists(db, payload.user_id)

    project.user_id = payload.user_id
    project.title = payload.title.strip()
    project.client_name = payload.client.strip()
    project.service = payload.service.strip()
    project.status = payload.status
    project.status_label = payload.statusLabel.strip()
    project.progress = payload.progress
    project.dates = [d.model_dump() for d in payload.dates]
    project.steps = build_steps(payload.steps)

    existing = {d.id: d for d in project.deliverables}
    kept_ids = {d.id for d in payload.deliverables if d.id in existing}
    removed_files = [
        d.stored_name
        for id_, d in existing.items()
        if id_ not in kept_ids and d.stored_name
    ]

    new_list: list[Deliverable] = []
    for position, item in enumerate(payload.deliverables):
        current = existing.get(item.id) if item.id is not None else None
        if current is None:
            new_list.append(build_new_deliverable(position, item))
            continue
        update_existing_deliverable(current, position, item)
        new_list.append(current)

    project.deliverables = new_list
    await db.commit()
    remove_files(removed_files)
    return to_admin_out(project)


@router.delete("/projects/{slug}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_project(slug: str, db: AsyncSession = Depends(get_db)) -> Response:
    project = await get_project_or_404(db, slug)
    stored = [d.stored_name for d in project.deliverables if d.stored_name]
    await db.delete(project)
    await db.commit()
    remove_files(stored)
    return Response(status_code=status.HTTP_204_NO_CONTENT)