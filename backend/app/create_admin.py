import asyncio
import getpass
import re

from sqlalchemy import select

from app.database import SessionLocal
from app.models import User
from app.security import hash_password

FORBIDDEN = {"MotDePasse2026", "password", "motdepasse"}


def ask_password() -> str:
    while True:
        pw = getpass.getpass("Mot de passe (12 caractères minimum) : ")
        if len(pw) < 12:
            print("Trop court : 12 caractères minimum.")
            continue
        if pw in FORBIDDEN:
            print("Mot de passe de test interdit.")
            continue
        if pw != getpass.getpass("Confirmez le mot de passe : "):
            print("Les deux saisies diffèrent.")
            continue
        return pw


async def main() -> None:
    email = input("Email du compte admin : ").strip().lower()
    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        print("Email invalide.")
        return
    full_name = input("Nom complet : ").strip()[:120] or "Admin ATLAS"

    async with SessionLocal() as db:
        user = await db.scalar(select(User).where(User.email == email))
        if user is not None:
            answer = input(
                "Ce compte existe : le passer admin et changer son mot de passe ? (oui/non) "
            )
            if answer.strip().lower() != "oui":
                print("Annulé.")
                return
            user.role = "admin"
            user.hashed_password = hash_password(ask_password())
        else:
            db.add(
                User(
                    email=email,
                    full_name=full_name,
                    hashed_password=hash_password(ask_password()),
                    role="admin",
                )
            )
        await db.commit()
    print("Compte admin enregistré.")


if __name__ == "__main__":
    asyncio.run(main())