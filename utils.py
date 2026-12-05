from fastapi import HTTPException, UploadFile
from fastapi.concurrency import run_in_threadpool
from .config import settings


async def read_upload(file: UploadFile, kind: str) -> tuple[bytes, str]:
    """Read an upload and check its type (kind = 'image/', 'video/' or 'audio/') and size."""
    mime = (file.content_type or "").split(";")[0]
    if not mime.startswith(kind):
        raise HTTPException(415, f"Expected a {kind.rstrip('/')} file, got '{mime or 'unknown'}'.")
    data = await file.read()
    if len(data) > settings.max_upload_mb * 1024 * 1024:
        raise HTTPException(413, f"File is larger than {settings.max_upload_mb} MB.")
    if not data:
        raise HTTPException(400, "The uploaded file is empty.")
    return data, mime


async def guard(fn, *args):
    """Run a blocking AI call off the event loop and turn failures into a clean 502."""
    try:
        return await run_in_threadpool(fn, *args)
    except HTTPException:
        raise
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(502, f"AI service error: {exc}") from exc
