import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request, status


class RateLimiter:
    """Limiteur en mémoire : max_events événements par fenêtre de window secondes."""

    def __init__(self, max_events: int, window: int) -> None:
        self.max_events = max_events
        self.window = window
        self._events: dict[str, deque[float]] = defaultdict(deque)

    def _purge(self, key: str, now: float) -> deque[float]:
        events = self._events[key]
        while events and now - events[0] > self.window:
            events.popleft()
        if not events:
            self._events.pop(key, None)
            return self._events[key]
        return events

    def is_blocked(self, key: str) -> bool:
        return len(self._purge(key, time.monotonic())) >= self.max_events

    def record(self, key: str) -> None:
        now = time.monotonic()
        self._purge(key, now).append(now)

    def reset(self, key: str) -> None:
        self._events.pop(key, None)


def client_ip(request: Request) -> str:
    return request.client.host if request.client else "inconnu"


def too_many() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_429_TOO_MANY_REQUESTS,
        detail="Trop de tentatives. Réessayez dans quelques minutes.",
    )


# 5 échecs de connexion / 15 minutes pour un couple IP + email
login_failures = RateLimiter(max_events=5, window=15 * 60)

# 10 inscriptions / heure pour une même IP
register_attempts = RateLimiter(max_events=10, window=60 * 60)