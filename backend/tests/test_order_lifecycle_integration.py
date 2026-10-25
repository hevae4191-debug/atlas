from uuid import uuid4

import pytest
from fastapi import HTTPException
from fastapi.responses import Response
from httpx import ASGITransport, AsyncClient
from sqlalchemy import delete

from app.database import SessionLocal, engine
from app.main import app
from app.models import FreelancerProfile, Gig, GigOrder, User
from app.routers import freelance as freelance_router
from app.routers.freelance import order_limiter
from app.security import create_access_token


@pytest.mark.asyncio
async def test_freelance_order_payment_delivery_and_review_lifecycle(
    monkeypatch, tmp_path
) -> None:
    suffix = uuid4().hex
    emails = {
        role: f"{role}-{suffix}@example.test"
        for role in ("client", "freelancer", "admin", "other")
    }
    stored_files: dict[str, tuple[bytes, str]] = {}
    order_id: int | None = None
    gig_id: int | None = None
    profile_id: int | None = None
    user_ids: dict[str, int] = {}

    async with SessionLocal() as db:
        users = {
            role: User(
                email=email,
                full_name=f"Integration {role.title()}",
                hashed_password="test-only-hash",
                role="admin" if role == "admin" else "client",
            )
            for role, email in emails.items()
        }
        db.add_all(users.values())
        await db.flush()

        profile = FreelancerProfile(
            user_id=users["freelancer"].id,
            display_name="Lifecycle Freelancer",
            bio="",
            skills="design",
            city="Bamako",
            phone="+22370000000",
            status="approved",
        )
        db.add(profile)
        await db.flush()

        gig = Gig(
            profile_id=profile.id,
            title="Lifecycle logo design",
            description="A listing used only by integration tests",
            category="logo",
            tier="essentiel",
            price=3000,
            delivery_days=2,
            is_active=True,
        )
        db.add(gig)
        await db.commit()

        profile_id = profile.id
        gig_id = gig.id
        user_ids = {role: user.id for role, user in users.items()}

    async def fake_store_from_path(name, src, content_type="application/octet-stream"):
        stored_files[name] = (src.read_bytes(), content_type)
        src.unlink(missing_ok=True)

    async def fake_serve(
        name: str,
        *,
        media_type: str,
        filename: str | None = None,
        cache: str | None = None,
    ) -> Response:
        if name not in stored_files:
            raise HTTPException(status_code=404, detail="Fichier introuvable.")
        return Response(
            content=stored_files[name][0],
            media_type=media_type,
            headers={"X-Test-File": "isolated"},
        )

    async def fake_delete(name: str | None) -> None:
        if name:
            stored_files.pop(name, None)

    monkeypatch.setattr(
        freelance_router.storage,
        "temp_path",
        lambda: tmp_path / f"delivery-{suffix}.tmp",
    )
    monkeypatch.setattr(
        freelance_router.storage, "store_from_path", fake_store_from_path
    )
    monkeypatch.setattr(freelance_router.storage, "serve", fake_serve)
    monkeypatch.setattr(freelance_router.storage, "delete", fake_delete)
    order_limiter.reset(str(user_ids["client"]))

    async def client_for(user_id: int) -> AsyncClient:
        return AsyncClient(
            transport=ASGITransport(app=app),
            base_url="http://atlas.test",
            headers={
                "Authorization": f"Bearer {create_access_token(user_id)}",
                "Origin": "http://atlas.test",
            },
        )

    try:
        async with (
            await client_for(user_ids["client"]) as client,
            await client_for(user_ids["freelancer"]) as freelancer,
            await client_for(user_ids["admin"]) as admin,
            await client_for(user_ids["other"]) as other,
        ):
            created = await client.post(
                "/api/v1/freelance/orders",
                json={
                    "gig_id": gig_id,
                    "brief": "Please create a clean logo for a test project.",
                },
            )
            assert created.status_code == 201
            order = created.json()
            order_id = order["id"]
            assert order["status"] == "demandee"
            assert order["payment_status"] == "a_payer"
            assert order["commission"] == 150
            assert order["payout"] == 2850

            accepted = await freelancer.put(
                f"/api/v1/freelance/orders/{order_id}/respond",
                json={"accept": True},
            )
            assert accepted.status_code == 200
            assert accepted.json()["status"] == "acceptee"

            file_form = {
                "note": "The final PDF delivery is ready for review."
            }
            pdf = b"%PDF-1.7\nATLAS test delivery\n"
            early_delivery = await freelancer.post(
                f"/api/v1/freelance/orders/{order_id}/deliver",
                data=file_form,
                files={"file": ("delivery.pdf", pdf, "application/pdf")},
            )
            assert early_delivery.status_code == 400
            assert "paiement" in early_delivery.json()["detail"].lower()

            payment_received = await admin.put(
                f"/api/v1/freelance/admin/orders/{order_id}/payment",
                json={"payment_status": "recu"},
            )
            assert payment_received.status_code == 200

            delivered = await freelancer.post(
                f"/api/v1/freelance/orders/{order_id}/deliver",
                data=file_form,
                files={"file": ("delivery.pdf", pdf, "application/pdf")},
            )
            assert delivered.status_code == 200
            assert delivered.json()["status"] == "livree"
            assert delivered.json()["has_file"] is True

            downloaded = await client.get(
                f"/api/v1/freelance/orders/{order_id}/file"
            )
            assert downloaded.status_code == 200
            assert downloaded.content == pdf

            denied = await other.get(
                f"/api/v1/freelance/orders/{order_id}/file"
            )
            assert denied.status_code == 404

            validated = await client.put(
                f"/api/v1/freelance/orders/{order_id}/validate"
            )
            assert validated.status_code == 200
            assert validated.json()["status"] == "terminee"

            payout = await admin.put(
                f"/api/v1/freelance/admin/orders/{order_id}/payment",
                json={"payment_status": "verse"},
            )
            assert payout.status_code == 200

            review = await client.post(
                f"/api/v1/freelance/orders/{order_id}/review",
                json={"rating": 5, "review": "Clear communication and delivery."},
            )
            assert review.status_code == 200
            assert review.json()["rating"] == 5

            duplicate_review = await client.post(
                f"/api/v1/freelance/orders/{order_id}/review",
                json={"rating": 5, "review": "Second review should be rejected."},
            )
            assert duplicate_review.status_code == 409
    finally:
        async with SessionLocal() as db:
            if order_id is not None:
                await db.execute(delete(GigOrder).where(GigOrder.id == order_id))
            if gig_id is not None:
                await db.execute(delete(Gig).where(Gig.id == gig_id))
            if profile_id is not None:
                await db.execute(
                    delete(FreelancerProfile).where(
                        FreelancerProfile.id == profile_id
                    )
                )
            if user_ids:
                await db.execute(delete(User).where(User.id.in_(user_ids.values())))
            await db.commit()
        await engine.dispose()
        order_limiter.reset(str(user_ids.get("client", "")))
        stored_files.clear()
