import os
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app import models  # noqa: F401
from app.database import Base, engine
from app.deps import SESSION_COOKIE
from app.routers import (
    admin,
    admin_inbox,
    admin_invoices,
    auth,
    contact,
    files,
    invoices,
    projects,
    tickets,
    users,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield


app = FastAPI(title="ATLAS API", lifespan=lifespan)

origins = [
    o.strip()
    for o in os.environ.get("CORS_ORIGINS", "http://localhost:3000").split(",")
    if o.strip()
]

UNSAFE_METHODS = {"POST", "PUT", "PATCH", "DELETE"}


@app.middleware("http")
async def csrf_origin_check(request: Request, call_next):
    # Requête qui modifie des données, authentifiée par cookie seulement :
    # l'en-tête Origin doit appartenir à une origine autorisée.
    if (
        request.method in UNSAFE_METHODS
        and request.cookies.get(SESSION_COOKIE)
        and not request.headers.get("authorization")
    ):
        origin = request.headers.get("origin")
        if origin not in origins:
            return JSONResponse(
                status_code=403,
                content={"detail": "Origine non autorisée."},
            )
    return await call_next(request)


# Ajouté après le middleware CSRF : CORS s'exécute en premier.
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

app.include_router(contact.router)
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(tickets.router)
app.include_router(projects.router)
app.include_router(admin.router)
app.include_router(files.router)
app.include_router(admin_invoices.router)
app.include_router(invoices.router)
app.include_router(admin_inbox.router)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}