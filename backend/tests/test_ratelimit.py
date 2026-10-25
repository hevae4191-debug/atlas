import app.ratelimit as ratelimit_module
from app.ratelimit import RateLimiter


def test_limiter_blocks_after_maximum_events(monkeypatch) -> None:
    now = [100.0]
    monkeypatch.setattr(ratelimit_module.time, "monotonic", lambda: now[0])
    limiter = RateLimiter(max_events=2, window=10)

    assert limiter.is_blocked("client-a") is False
    limiter.record("client-a")
    limiter.record("client-a")
    assert limiter.is_blocked("client-a") is True


def test_limiter_expires_events_outside_window(monkeypatch) -> None:
    now = [100.0]
    monkeypatch.setattr(ratelimit_module.time, "monotonic", lambda: now[0])
    limiter = RateLimiter(max_events=1, window=10)

    limiter.record("client-a")
    assert limiter.is_blocked("client-a") is True

    now[0] = 111.0
    assert limiter.is_blocked("client-a") is False


def test_limiter_tracks_clients_independently_and_can_reset(monkeypatch) -> None:
    now = [100.0]
    monkeypatch.setattr(ratelimit_module.time, "monotonic", lambda: now[0])
    limiter = RateLimiter(max_events=1, window=10)

    limiter.record("client-a")
    assert limiter.is_blocked("client-a") is True
    assert limiter.is_blocked("client-b") is False

    limiter.reset("client-a")
    assert limiter.is_blocked("client-a") is False
