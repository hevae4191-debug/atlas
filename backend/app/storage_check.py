import asyncio
import sys

from app import storage


async def main() -> int:
    if not storage.uses_s3():
        print("S3_BUCKET n'est pas défini : mode local, rien à tester.")
        return 1
    name = "diagnostic-atlas.txt"
    try:
        await storage.store_bytes(name, b"ok", "text/plain")
        response = await storage.serve(name, media_type="text/plain")
        data = b"".join([c async for c in response.body_iterator])
        await storage.delete(name)
    except Exception as exc:
        print("ECHEC :", type(exc).__name__, str(exc)[:300])
        return 1
    if data != b"ok":
        print("ECHEC : le contenu relu est différent.")
        return 1
    print("OK : écriture, lecture et suppression réussies.")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))