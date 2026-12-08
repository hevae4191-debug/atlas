"""PostgreSQL-backed API integration tests.

Run after `alembic upgrade head` against a dedicated disposable test database.
These tests never use production API or database credentials.
"""
from datetime import date
from uuid import uuid4

import pytest
from fastapi.responses import Response
from httpx import ASGITransport, AsyncClient
from sqlalchemy import delete

from app.database import SessionLocal, engine
from app.main import app
from app.models import (
    Deliverable,
    FreelancerProfile,
    Gig,
    GigOrder,
    Invoice,
    Project,
    User,
)
from app.routers import files as files_router
from app.security import create_access_token


@pytest.mark.asyncio
async def test_client_data_and_private_file_access_are_isolated(monkeypatch) -> None:
    suffix = uuid4().hex
    owner_email = f"owner-{suffix}@example.test"
    other_email = f"other-{suffix}@example.test"
    freelancer_email = f"freelancer-{suffix}@example.test"
    admin_email = f"admin-{suffix}@example.test"
    project_slug = f"integration-{suffix[:20]}"
    invoice_number = f"INT-{suffix[:30]}"

    async with SessionLocal() as db:
        owner = User(
            email=owner_email,
            full_name="Integration Owner",
            hashed_password="test-only-hash",
            role="client",
        )
        other = User(
            email=other_email,
            full_name="Integration Other",
            hashed_password="test-only-hash",
            role="client",
        )
        freelancer_user = User(
            email=freelancer_email,
            full_name="Integration Freelancer",
            hashed_password="test-only-hash",
            role="client",
        )
        admin_user = User(
            email=admin_email,
            full_name="Integration Admin",
            hashed_password="test-only-hash",
            role="admin",
        )
        db.add_all([owner, other, freelancer_user, admin_user])
        await db.flush()

        project = Project(
            slug=project_slug,
            user_id=owner.id,
            title="Integration Project",
            client_name=owner.full_name,
            service="Website",
            status="en_cours",
            status_label="En cours",
            progress=25,
            dates=[],
        )
        profile = FreelancerProfile(
            user_id=freelancer_user.id,
            display_name="Integration Freelancer",
            bio="",
            skills="design",
            city="Bamako",
            phone="+22370000000",
            status="approved",
        )
        db.add_all([project, profile])
        await db.flush()

        deliverable = Deliverable(
            project_id=project.id,
            position=0,
            name="integration.pdf",
            kind="pdf",
            size="10 Ko",
            is_invoice=True,
            href=None,
            stored_name=f"integration-{suffix}.pdf",
        )
        gig = Gig(
            profile_id=profile.id,
            title="Integration logo design",
            description="Integration test prestation",
            category="logo",
            tier="essentiel",
            price=3000,
            delivery_days=2,
            is_active=True,
        )
        db.add_all([deliverable, gig])
        await db.flush()

        invoice = Invoice(
            number=invoice_number,
            user_id=owner.id,
            project_id=project.id,
            deliverable_id=deliverable.id,
            description="Integration invoice",
            amount=3000,
            currency="XOF",
            status="a_payer",
            issued_on=date.today(),
            due_on=None,
            paid_on=None,
        )
        other_invoice = Invoice(
            number=f"OTHER-{suffix[:28]}",
            user_id=other.id,
            project_id=None,
            deliverable_id=None,
            description="Other user invoice",
            amount=4500,
            currency="XOF",
            status="a_payer",
            issued_on=date.today(),
            due_on=None,
            paid_on=None,
        )
        db.add_all([invoice, other_invoice])
        await db.flush()

        order = GigOrder(
            gig_id=gig.id,
            client_id=owner.id,
            profile_id=profile.id,
            gig_title=gig.title,
            price=gig.price,
            commission=150,
            brief="Integration test brief for private file access",
            status="livree",
            payment_status="recu",
            delivery_note="Test delivery",
            delivery_file=f"delivery-{suffix}.pdf",
            delivery_name="delivery.pdf",
        )
        db.add(order)
        await db.commit()

        owner_id = owner.id
        other_id = other.id
        freelancer_id = freelancer_user.id
        admin_id = admin_user.id
        deliverable_id = deliverable.id
        order_id = order.id
        own_invoice_id = invoice.id
        other_invoice_id = other_invoice.id

    async def fake_serve(
        name: str,
        *,
        media_type: str,
        filename: str | None = None,
        cache: str | None = None,
    ) -> Response:
        return Response(content=f"test-file:{name}", media_type=media_type)

    monkeypatch.setattr(files_router.storage, "serve", fake_serve)

    async def get_client(user_id: int) -> AsyncClient:
        token = create_access_token(user_id)
        client = AsyncClient(
            transport=ASGITransport(app=app),
            base_url="http://atlas.test",
            headers={"Authorization": f"Bearer {token}"},
        )
        return client

    try:
        async with await get_client(owner_id) as owner_client:
            projects_response = await owner_client.get("/api/v1/projects")
            invoices_response = await owner_client.get("/api/v1/invoices")
            project_file_response = await owner_client.get(
                f"/api/v1/files/{deliverable_id}"
            )
            order_file_response = await owner_client.get(
                f"/api/v1/freelance/orders/{order_id}/file"
            )

        async with await get_client(other_id) as other_client:
            hidden_projects = await other_client.get("/api/v1/projects")
            invoices_for_other = await other_client.get("/api/v1/invoices")
            denied_project_file = await other_client.get(
                f"/api/v1/files/{deliverable_id}"
            )
            denied_order_file = await other_client.get(
                f"/api/v1/freelance/orders/{order_id}/file"
            )

        async with await get_client(freelancer_id) as freelancer_client:
            denied_project_file_for_freelancer = await freelancer_client.get(
                f"/api/v1/files/{deliverable_id}"
            )
            allowed_order_file_for_freelancer = await freelancer_client.get(
                f"/api/v1/freelance/orders/{order_id}/file"
            )

        async with await get_client(admin_id) as admin_client:
            allowed_project_file_for_admin = await admin_client.get(
                f"/api/v1/files/{deliverable_id}"
            )
            allowed_order_file_for_admin = await admin_client.get(
                f"/api/v1/freelance/orders/{order_id}/file"
            )

        assert projects_response.status_code == 200
        assert [item["id"] for item in projects_response.json()] == [project_slug]
        assert hidden_projects.status_code == 200
        assert all(item["id"] != project_slug for item in hidden_projects.json())

        assert invoices_response.status_code == 200
        invoice_ids = {item["id"] for item in invoices_response.json()["invoices"]}
        assert own_invoice_id in invoice_ids
        assert other_invoice_id not in invoice_ids

        other_invoice_ids = {
            item["id"] for item in invoices_for_other.json()["invoices"]
        }
        assert invoices_for_other.status_code == 200
        assert other_invoice_id in other_invoice_ids
        assert own_invoice_id not in other_invoice_ids

        assert project_file_response.status_code == 200
        assert denied_project_file.status_code == 404
        assert denied_project_file_for_freelancer.status_code == 404
        assert allowed_project_file_for_admin.status_code == 200

        assert order_file_response.status_code == 200
        assert denied_order_file.status_code == 404
        assert allowed_order_file_for_freelancer.status_code == 200
        assert allowed_order_file_for_admin.status_code == 200
    finally:
        async with SessionLocal() as db:
            await db.execute(delete(GigOrder).where(GigOrder.id == order_id))
            await db.execute(
                delete(Invoice).where(Invoice.number.in_([invoice_number, f"OTHER-{suffix[:28]}"]))
            )
            await db.execute(delete(Gig).where(Gig.profile_id == profile.id))
            await db.execute(
                delete(Deliverable).where(Deliverable.id == deliverable_id)
            )
            await db.execute(delete(Project).where(Project.slug == project_slug))
            await db.execute(
                delete(FreelancerProfile).where(
                    FreelancerProfile.user_id == freelancer_id
                )
            )
            await db.execute(
                delete(User).where(User.id.in_([owner_id, other_id, freelancer_id, admin_id]))
            )
            await db.commit()
        await engine.dispose()
