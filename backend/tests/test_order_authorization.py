import pytest
from fastapi import HTTPException

import app.routers.freelance as freelance_router
from app.models import FreelancerProfile, GigOrder, User
from app.routers.freelance import can_access_order_file, client_order, freelancer_order


class FakeOrderDatabase:
    def __init__(
        self,
        *,
        orders: dict[int, GigOrder] | None = None,
    ) -> None:
        self.orders = orders or {}

    async def get(self, model: type, object_id: int):
        if model is GigOrder:
            return self.orders.get(object_id)
        return None


def make_user(user_id: int, role: str = "client") -> User:
    return User(
        id=user_id,
        email=f"user{user_id}@example.com",
        full_name=f"User {user_id}",
        hashed_password="not-used-in-this-test",
        role=role,
    )


def make_order(order_id: int, client_id: int, profile_id: int) -> GigOrder:
    return GigOrder(id=order_id, client_id=client_id, profile_id=profile_id)


def make_profile(profile_id: int, user_id: int) -> FreelancerProfile:
    return FreelancerProfile(
        id=profile_id,
        user_id=user_id,
        display_name=f"Freelancer {user_id}",
        status="approved",
    )


@pytest.mark.asyncio
async def test_client_can_access_only_their_own_order() -> None:
    own_order = make_order(order_id=10, client_id=1, profile_id=5)
    other_order = make_order(order_id=11, client_id=2, profile_id=5)
    db = FakeOrderDatabase(orders={10: own_order, 11: other_order})

    assert await client_order(db, 10, make_user(1)) is own_order

    with pytest.raises(HTTPException) as exc:
        await client_order(db, 11, make_user(1))
    assert exc.value.status_code == 404


@pytest.mark.asyncio
async def test_freelancer_can_access_only_orders_for_their_own_profile(monkeypatch) -> None:
    owned_profile = make_profile(profile_id=5, user_id=7)
    owned_order = make_order(order_id=10, client_id=1, profile_id=5)
    foreign_order = make_order(order_id=11, client_id=2, profile_id=6)
    db = FakeOrderDatabase(orders={10: owned_order, 11: foreign_order})

    async def fake_get_profile(_db: FakeOrderDatabase, user: User):
        return owned_profile if user.id == owned_profile.user_id else None

    monkeypatch.setattr(freelance_router, "get_profile", fake_get_profile)

    order, profile = await freelancer_order(db, 10, make_user(7))
    assert order is owned_order
    assert profile is owned_profile

    with pytest.raises(HTTPException) as exc:
        await freelancer_order(db, 10, make_user(99))
    assert exc.value.status_code == 404

    with pytest.raises(HTTPException) as exc:
        await freelancer_order(db, 11, make_user(7))
    assert exc.value.status_code == 404


def test_delivery_file_access_is_limited_to_order_parties_or_admin() -> None:
    order = make_order(order_id=10, client_id=1, profile_id=5)
    profile = make_profile(profile_id=5, user_id=7)

    assert can_access_order_file(make_user(1), order, profile) is True
    assert can_access_order_file(make_user(7), order, profile) is True
    assert can_access_order_file(make_user(99, role="admin"), order, profile) is True
    assert can_access_order_file(make_user(99), order, profile) is False
    assert can_access_order_file(make_user(7), order, None) is False
