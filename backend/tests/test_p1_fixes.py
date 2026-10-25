import os
import sys
from pathlib import Path
from types import SimpleNamespace

import pytest
from fastapi import HTTPException
from starlette.requests import Request

# Allow pytest to run from the repository root or from backend/.
BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

# Importing the application's database module requires configuration, but these
# unit tests use fake sessions and do not open a database connection.
os.environ.setdefault(
    "DATABASE_URL",
    "postgresql+asyncpg://atlas:atlas@127.0.0.1:5432/atlas_test",
)
os.environ.setdefault("SECRET_KEY", "unit-test-only-not-a-production-secret")

from app import routers.contact as contact_router  # noqa: E402
from app.models import User  # noqa: E402
from app.routers.admin import DeliverableIn, ProjectIn, update_project  # noqa: E402


class FakeContactSession:
    def __init__(self) -> None:
        self.added: list[object] = []
        self.commits = 0

    def add(self, value: object) -> None:
        self.added.append(value)

    async def commit(self) -> None:
        self.commits += 1


def make_request(ip: str) -> Request:
    return Request(
        {
            "type": "http",
            "asgi": {"version": "3.0"},
            "http_version": "1.1",
            "method": "POST",
            "scheme": "http",
            "path": "/api/v1/contact",
            "raw_path": b"/api/v1/contact",
            "query_string": b"",
            "headers": [],
            "client": (ip, 12345),
            "server": ("testserver", 80),
        }
    )


@pytest.fixture(autouse=True)
def reset_contact_limits():
    contact_router.contact_ip_attempts._events.clear()
    contact_router.contact_email_attempts._events.clear()
    yield
    contact_router.contact_ip_attempts._events.clear()
    contact_router.contact_email_attempts._events.clear()


def test_contact_rate_limiter_expires_events(monkeypatch: pytest.MonkeyPatch) -> None:
    clock = [100.0]
    monkeypatch.setattr(contact_router.time, "monotonic", lambda: clock[0])
    limiter = contact_router.ContactRateLimiter(max_events=2, window=10)

    limiter.record("client")
    limiter.record("client")
    assert limiter.is_blocked("client")

    clock[0] = 111.0
    assert not limiter.is_blocked("client")
    assert "client" not in limiter._events


def test_contact_rate_limiter_bounds_tracked_keys() -> None:
    limiter = contact_router.ContactRateLimiter(
        max_events=1, window=60, max_tracked_keys=2
    )
    limiter.record("client-a")
    limiter.record("client-b")
    limiter.record("client-c")

    assert len(limiter._events) <= 2
    assert "client-c" in limiter._events


@pytest.mark.asyncio
async def test_contact_endpoint_limits_submissions_by_ip() -> None:
    for index in range(5):
        payload = contact_router.ContactIn(
            name="Client",
            email=f"client{index}@example.com",
            message="Demande de renseignement",
        )
        session = FakeContactSession()
        result = await contact_router.create_contact(
            payload, make_request("203.0.113.10"), db=session
        )
        assert result == {"status": "received"}
        assert session.commits == 1

    payload = contact_router.ContactIn(
        name="Client",
        email="sixth@example.com",
        message="Demande de renseignement",
    )
    session = FakeContactSession()
    with pytest.raises(HTTPException) as error:
        await contact_router.create_contact(
            payload, make_request("203.0.113.10"), db=session
        )

    assert error.value.status_code == 429
    assert session.commits == 0


@pytest.mark.asyncio
async def test_contact_endpoint_limits_submissions_by_email() -> None:
    email = "same@example.com"
    for index in range(3):
        payload = contact_router.ContactIn(
            name="Client",
            email=email,
            message="Demande de renseignement",
        )
        session = FakeContactSession()
        await contact_router.create_contact(
            payload, make_request(f"203.0.113.{index + 20}"), db=session
        )

    payload = contact_router.ContactIn(
        name="Client",
        email=email,
        message="Nouvelle demande de renseignement",
    )
    session = FakeContactSession()
    with pytest.raises(HTTPException) as error:
        await contact_router.create_contact(
            payload, make_request("203.0.113.99"), db=session
        )

    assert error.value.status_code == 429
    assert session.commits == 0


@pytest.mark.asyncio
async def test_project_update_persists_invoice_flag() -> None:
    existing_deliverable = SimpleNamespace(
        id=15,
        position=0,
        name="Facture",
        kind="pdf",
        size="1 Mo",
        is_invoice=False,
        href=None,
        stored_name=None,
    )
    project = SimpleNamespace(
        id=3,
        slug="projet-test",
        user_id=7,
        title="Ancien titre",
        client_name="Client",
        service="Design",
        status="en_cours",
        status_label="En cours",
        progress=10,
        dates=[],
        steps=[],
        deliverables=[existing_deliverable],
    )
    user = SimpleNamespace(id=7, role="client")

    class FakeAdminSession:
        async def scalar(self, _query):
            return project

        async def get(self, model, user_id):
            return user if model is User and user_id == 7 else None

        async def commit(self) -> None:
            return None

    payload = ProjectIn(
        user_id=7,
        title="Nouveau titre",
        client="Client",
        service="Design",
        status="en_cours",
        statusLabel="En cours",
        progress=50,
        dates=[],
        steps=[],
        deliverables=[
            DeliverableIn(
                id=15,
                name="Facture",
                kind="pdf",
                isInvoice=True,
            )
        ],
    )

    result = await update_project(
        "projet-test", payload, db=FakeAdminSession()
    )

    assert existing_deliverable.is_invoice is True
    assert result.deliverables[0].isInvoice is True
