import asyncio
import os
import secrets
import shutil
import tempfile
from pathlib import Path
from urllib.parse import quote

from fastapi import HTTPException
from fastapi.responses import FileResponse, Response, StreamingResponse
from starlette.concurrency import iterate_in_threadpool

# Mode local (par défaut) : les fichiers sont dans UPLOAD_DIR.
# Mode S3 : activé dès que S3_BUCKET est défini (Cloudflare R2, Backblaze B2,
# Supabase Storage, ...). Le seau doit être PRIVÉ : tout passe par l'API.
UPLOAD_DIR = Path(os.environ.get("UPLOAD_DIR", "/data/uploads"))
BUCKET = os.environ.get("S3_BUCKET", "").strip()
NOT_FOUND = "Fichier introuvable."

_client = None


def uses_s3() -> bool:
    return bool(BUCKET)


def _s3():
    global _client
    if _client is None:
        import boto3
        from botocore.config import Config

        _client = boto3.client(
            "s3",
            endpoint_url=os.environ.get("S3_ENDPOINT_URL") or None,
            aws_access_key_id=os.environ["S3_ACCESS_KEY_ID"],
            aws_secret_access_key=os.environ["S3_SECRET_ACCESS_KEY"],
            region_name=os.environ.get("S3_REGION") or "auto",
            config=Config(
                signature_version="s3v4",
                s3={"addressing_style": "path"},
                retries={"max_attempts": 3, "mode": "standard"},
                request_checksum_calculation="when_required",
                response_checksum_validation="when_required",
            ),
        )
    return _client


def temp_path() -> Path:
    return Path(tempfile.gettempdir()) / f"atlas-upload-{secrets.token_hex(8)}"


def _local_path(name: str) -> Path:
    base = UPLOAD_DIR.resolve()
    path = (base / name).resolve()
    if base not in path.parents:
        raise HTTPException(status_code=404, detail=NOT_FOUND)
    return path


async def store_from_path(
    name: str, src: Path, content_type: str = "application/octet-stream"
) -> None:
    """Enregistre le fichier temporaire `src` sous le nom `name`."""
    if uses_s3():
        await asyncio.to_thread(
            _s3().upload_file,
            str(src),
            BUCKET,
            name,
            ExtraArgs={"ContentType": content_type},
        )
        src.unlink(missing_ok=True)
    else:
        UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
        await asyncio.to_thread(shutil.move, str(src), str(_local_path(name)))


async def store_bytes(
    name: str, data: bytes, content_type: str = "application/octet-stream"
) -> None:
    if uses_s3():
        await asyncio.to_thread(
            _s3().put_object,
            Bucket=BUCKET,
            Key=name,
            Body=data,
            ContentType=content_type,
        )
    else:
        UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
        await asyncio.to_thread(_local_path(name).write_bytes, data)


def delete_sync(name: str | None) -> None:
    if not name:
        return
    try:
        if uses_s3():
            _s3().delete_object(Bucket=BUCKET, Key=name)
        else:
            _local_path(name).unlink(missing_ok=True)
    except Exception:
        pass


async def delete(name: str | None) -> None:
    await asyncio.to_thread(delete_sync, name)


async def serve(
    name: str,
    *,
    media_type: str,
    filename: str | None = None,
    cache: str | None = None,
) -> Response:
    headers: dict[str, str] = {}
    if cache:
        headers["Cache-Control"] = cache

    if uses_s3():
        try:
            obj = await asyncio.to_thread(
                _s3().get_object, Bucket=BUCKET, Key=name
            )
        except Exception:
            raise HTTPException(status_code=404, detail=NOT_FOUND)
        if filename:
            headers["Content-Disposition"] = (
                f"attachment; filename*=UTF-8''{quote(filename)}"
            )
        if obj.get("ContentLength") is not None:
            headers["Content-Length"] = str(obj["ContentLength"])
        return StreamingResponse(
            iterate_in_threadpool(obj["Body"].iter_chunks(65536)),
            media_type=media_type,
            headers=headers,
        )

    path = _local_path(name)
    if not path.is_file():
        raise HTTPException(status_code=404, detail=NOT_FOUND)
    return FileResponse(
        path, filename=filename, media_type=media_type, headers=headers
    )