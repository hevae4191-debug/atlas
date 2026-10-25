import os

# Imports such as app.database require a URL at module initialization.
# The tests below use mocked sessions and never connect to this address.
os.environ.setdefault(
    "DATABASE_URL",
    "postgresql+asyncpg://atlas_test:atlas_test@127.0.0.1:5432/atlas_test",
)

os.environ.setdefault("SECRET_KEY", "test-only-secret-key-never-used-outside-tests")
