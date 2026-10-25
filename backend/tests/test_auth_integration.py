from uuid import uuid4

import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy import delete

from app.database import SessionLocal, engine
from app.main import app
from app.models import User
from app.routers.auth import login_failures, register_attempts


@pytest.mark.asyncio
async def test_register_login_logout_and_duplicate_registration() -> None:
    email = f"auth-{uuid4().hex}@example.com"
    password = "test-password-strong-123"
    ip_key = "127.0.0.1"
    register_attempts.reset(ip_key)
    login_failures.reset(f"{ip_key}|{email}")

    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://atlas.test",
        headers={"Origin": "http://atlas.test"},
    ) as client:
        try:
            registered = await client.post(
                "/api/v1/auth/register",
                json={
                    "email": email,
                    "full_name": "Integration Account",
                    "password": password,
                },
            )
            assert registered.status_code == 201
            assert registered.json() == {"status": "ok"}
            cookie = registered.headers.get("set-cookie", "")
            assert "atlas_session=" in cookie
            assert "httponly" in cookie.lower()
            assert "samesite=lax" in cookie.lower()

            # The session cookie authenticates a real protected API request.
            projects = await client.get("/api/v1/projects")
            assert projects.status_code == 200
            assert projects.json() == []

            duplicate = await client.post(
                "/api/v1/auth/register",
                json={
                    "email": email,
                    "full_name": "Duplicate Account",
                    "password": password,
                },
            )
            assert duplicate.status_code == 409

            logged_out = await client.post("/api/v1/auth/logout")
            assert logged_out.status_code == 204

            unauthenticated = await client.get("/api/v1/projects")
            assert unauthenticated.status_code == 401

            logged_in = await client.post(
                "/api/v1/auth/login",
                json={"email": email, "password": password},
            )
            assert logged_in.status_code == 200
            assert "atlas_session=" in logged_in.headers.get("set-cookie", "")

            authenticated_again = await client.get("/api/v1/projects")
            assert authenticated_again.status_code == 200
            assert authenticated_again.json() == []

            bad_login = await client.post(
                "/api/v1/auth/login",
                json={"email": email, "password": "wrong-password"},
            )
            assert bad_login.status_code == 401
        finally:
            # The database is a disposable CI database. Clean up only this test user.
            async with SessionLocal() as db:
                await db.execute(delete(User).where(User.email == email))
                await db.commit()
            await engine.dispose()
            register_attempts.reset(ip_key)
            login_failures.reset(f"{ip_key}|{email}")
