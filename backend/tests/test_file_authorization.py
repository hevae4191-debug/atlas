from app.models import Project, User
from app.routers.files import can_access_project_file


def make_user(user_id: int, role: str = "client") -> User:
    return User(
        id=user_id,
        email=f"user{user_id}@example.com",
        full_name=f"User {user_id}",
        hashed_password="not-used-in-this-test",
        role=role,
    )


def test_project_file_access_is_limited_to_owner_or_admin() -> None:
    project = Project(id=3, slug="client-project", user_id=1)

    assert can_access_project_file(make_user(1), project) is True
    assert can_access_project_file(make_user(2), project) is False
    assert can_access_project_file(make_user(99, role="admin"), project) is True
