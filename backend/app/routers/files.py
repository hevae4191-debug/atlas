import os
import secrets
from pathlib import Path

from fastapi import (
    APIRouter,
    Depends,
    File,
    Form,
    HTTPException,
    Response,
    UploadFile,
    status,
)
from fastapi.responses import FileResponse
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import get_current_user, require_admin
from app.models import Deliverable, Project, User

router = APIRouter(prefix="/api/v1", tags=["files"])

UPLOAD_DIR = Path(os.environ.get("UPLOAD_DIR", "/data/uploads"))
MAX_BYTES = 50 * 1024 * 1024
CHUNK = 1024 * 1024

# extension -> (type affiché, signature attendue au début du fichier, type MIME)
ALLOWED = {
    ".pdf": ("pdf", b"%PDF", "application/pdf"),
    ".xlsx": (
        "xlsx",
        b"PK\x03\x04",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ),
    ".zip": ("zip", b"PK\x03\x04", "application/zip"),
}
MIME_BY_KIND = {kind: mime for kind, _, mime in ALLOWED.values()}


class FileOut(BaseModel):
    id: int
    name: str
    kind: str
    size: str | None
    isInvoice: bool


def human_size(n: int) -> str:
    mb = n / (1024 * 1024)
    if mb >= 10:
        return f"{round(mb)} Mo"
    if mb >= 0.1:
        return f"{mb:.1f} Mo"
    return f"{max(1, round(n / 1024))} Ko"


def clean_name(raw: str) -> str:
    name = os.path.basename(raw.replace("\\", "/"))
    name = "".join(c for c in name if c.isprintable() and c not in '<>:"|?*')
    return name.strip()[:240]


def safe_path(stored_name: str) -> Path:
    base = UPLOAD_DIR.resolve()
    path = (base / stored_name).resolve()
    if base not in path.parents:
        raise HTTPException(status_code=404, detail="Fichier introuvable.")
    return path


@router.post(
    "/admin/projects/{slug}/files",
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_admin)],
)
async def upload_file(
    slug: str,
    file: UploadFile = File(...),
    is_invoice: bool = Form(False),
    db: AsyncSession = Depends(get_db),
) -> FileOut:
    project = await db.scalar(select(Project).where(Project.slug == slug))
    if project is None:
        raise HTTPException(status_code=404, detail="Projet introuvable.")

    display_name = clean_name(file.filename or "")
    ext = os.path.splitext(display_name)[1].lower()
    if ext not in ALLOWED:
        raise HTTPException(
            status_code=400,
            detail="Types acceptés : PDF, Excel (.xlsx) et ZIP.",
        )
    kind, signature, _ = ALLOWED[ext]

    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    stored_name = f"{secrets.token_hex(16)}{ext}"
    path = safe_path(stored_name)

    total = 0
    try:
        with open(path, "wb") as out:
            first = True
            while True:
                chunk = await file.read(CHUNK)
                if not chunk:
                    break
                if first:
                    if not chunk.startswith(signature):
                        raise HTTPException(
                            status_code=400,
                            detail="Le contenu ne correspond pas au type du fichier.",
                        )
                    first = False
                total += len(chunk)
                if total > MAX_BYTES:
                    raise HTTPException(
                        status_code=413,
                        detail="Fichier trop volumineux (50 Mo maximum).",
                    )
                out.write(chunk)
        if total == 0:
            raise HTTPException(status_code=400, detail="Le fichier est vide.")

        position = max((d.position for d in project.deliverables), default=-1) + 1
        deliverable = Deliverable(
            project_id=project.id,
            position=position,
            name=display_name,
            kind=kind,
            size=human_size(total),
            is_invoice=is_invoice,
            stored_name=stored_name,
        )
        db.add(deliverable)
        await db.commit()
        await db.refresh(deliverable)
    except BaseException:
        path.unlink(missing_ok=True)
        raise

    return FileOut(
        id=deliverable.id,
        name=deliverable.name,
        kind=deliverable.kind,
        size=deliverable.size,
        isInvoice=deliverable.is_invoice,
    )


@router.get("/files/{deliverable_id}")
async def download_file(
    deliverable_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> FileResponse:
    not_found = HTTPException(status_code=404, detail="Fichier introuvable.")

    deliverable = await db.get(Deliverable, deliverable_id)
    if deliverable is None or not deliverable.stored_name:
        raise not_found
    project = await db.get(Project, deliverable.project_id)
    if project is None:
        raise not_found
    if current_user.role != "admin" and project.user_id != current_user.id:
        raise not_found

    path = safe_path(deliverable.stored_name)
    if not path.is_file():
        raise not_found

    return FileResponse(
        path,
        filename=deliverable.name,
        media_type=MIME_BY_KIND.get(deliverable.kind, "application/octet-stream"),
    )


@router.delete(
    "/admin/files/{deliverable_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    dependencies=[Depends(require_admin)],
)
async def delete_file(
    deliverable_id: int, db: AsyncSession = Depends(get_db)
) -> Response:
    deliverable = await db.get(Deliverable, deliverable_id)
    if deliverable is None:
        raise HTTPException(status_code=404, detail="Livrable introuvable.")
    stored_name = deliverable.stored_name
    await db.delete(deliverable)
    await db.commit()
    if stored_name:
        safe_path(stored_name).unlink(missing_ok=True)
    return Response(status_code=status.HTTP_204_NO_CONTENT)