from fastapi import FastAPI
from fastapi.testclient import TestClient

from app.database import get_db
from app.routers.contact import contact_submissions, router


class FakeSession:
    def __init__(self) -> None:
        self.added: list[object] = []
        self.commits = 0

    def add(self, item: object) -> None:
        self.added.append(item)

    async def commit(self) -> None:
        self.commits += 1


def build_client(session: FakeSession) -> TestClient:
    app = FastAPI()
    app.include_router(router)

    async def override_get_db():
        yield session

    app.dependency_overrides[get_db] = override_get_db
    return TestClient(app)


def test_contact_form_is_limited_to_five_valid_submissions() -> None:
    session = FakeSession()
    contact_submissions.reset("testclient")
    client = build_client(session)
    payload = {
        "name": "Test User",
        "email": "test@example.com",
        "message": "Bonjour ATLAS, je souhaite un devis.",
    }

    try:
        # Invalid payloads are rejected before consuming a valid submission.
        invalid = client.post("/api/v1/contact", json={**payload, "email": "invalid"})
        assert invalid.status_code == 422
        blank_message = client.post(
            "/api/v1/contact", json={**payload, "message": "   "}
        )
        assert blank_message.status_code == 422
        blank_name = client.post(
            "/api/v1/contact", json={**payload, "name": "   "}
        )
        assert blank_name.status_code == 422

        for _ in range(5):
            response = client.post("/api/v1/contact", json=payload)
            assert response.status_code == 201
            assert response.json() == {"status": "received"}

        blocked = client.post("/api/v1/contact", json=payload)
        assert blocked.status_code == 429
        assert blocked.json()["detail"] == "Trop de tentatives. Réessayez dans quelques minutes."
        assert session.commits == 5
        assert len(session.added) == 5
    finally:
        contact_submissions.reset("testclient")
        client.close()
