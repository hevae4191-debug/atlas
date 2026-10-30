"""Seed isolated staging/demo accounts for ATLAS.

This command MUST NOT be run against production. It only connects through
STAGING_DATABASE_URL and requires several explicit staging confirmations.
It never creates tables, never creates an admin, and never prints passwords.

Run from the backend directory after migrations have been applied:
    python -m scripts.seed_staging_demo
"""
from __future__ import annotations

import asyncio
import os
import sys
from urllib.parse import urlsplit

from argon2 import PasswordHasher
from sqlalchemy import inspect, select
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine

# Fail closed before importing the app (which reads DATABASE_URL at import).
if os.getenv("ATLAS_ENV") != "staging":
    raise SystemExit("Refus : ATLAS_ENV doit être exactement 'staging'.")
if os.getenv("DEMO_SEED_CONFIRMATION") != "ONLY_STAGING":
    raise SystemExit("Refus : définir DEMO_SEED_CONFIRMATION=ONLY_STAGING.")
staging_url = os.getenv("STAGING_DATABASE_URL", "").strip()
expected_host = os.getenv("STAGING_DATABASE_HOST", "").strip().lower()
if not staging_url or not expected_host:
    raise SystemExit("Refus : STAGING_DATABASE_URL et STAGING_DATABASE_HOST sont obligatoires.")
actual_host = (urlsplit(staging_url).hostname or "").lower()
if not actual_host or actual_host != expected_host:
    raise SystemExit(
        f"Refus : l'hôte STAGING_DATABASE_URL ({actual_host or 'invalide'}) "
        f"ne correspond pas à STAGING_DATABASE_HOST."
    )

client_email = os.getenv("DEMO_CLIENT_EMAIL", "demo.client@example.com").strip().lower()
freelancer_email = os.getenv("DEMO_FREELANCER_EMAIL", "demo.freelance@example.com").strip().lower()
client_password = os.getenv("DEMO_CLIENT_PASSWORD", "")
freelancer_password = os.getenv("DEMO_FREELANCER_PASSWORD", "")
if not client_password or not freelancer_password:
    raise SystemExit("Refus : les deux mots de passe de démonstration doivent être fournis par variables d'environnement.")
if len(client_password) < 16 or len(freelancer_password) < 16:
    raise SystemExit("Refus : chaque mot de passe de démonstration doit contenir au moins 16 caractères.")
if client_password == freelancer_password:
    raise SystemExit("Refus : les mots de passe client et freelance doivent être différents.")
if client_email == freelancer_email:
    raise SystemExit("Refus : utiliser deux adresses e-mail distinctes.")

# The application models import app.database, which reads DATABASE_URL.
# Override it in this process with the explicit staging URL only.
os.environ["DATABASE_URL"] = staging_url

from app.database import prepare_database_url  # noqa: E402
from app.models import FreelancerProfile, Gig, GigOrder, OrderMessage, PortfolioItem, User  # noqa: E402


REQUIRED_TABLES = {
    "users",
    "freelancer_profiles",
    "gigs",
    "portfolio_items",
    "gig_orders",
    "order_messages",
}


async def main() -> None:
    database_url, connect_args = prepare_database_url(staging_url)
    engine = create_async_engine(database_url, connect_args=connect_args, pool_pre_ping=True)
    Session = async_sessionmaker(engine, expire_on_commit=False)
    try:
        async with engine.connect() as connection:
            tables = await connection.run_sync(
                lambda sync_connection: set(inspect(sync_connection).get_table_names())
            )
        missing = sorted(REQUIRED_TABLES - tables)
        if missing:
            raise SystemExit(
                "Schéma incomplet. Appliquer les migrations Alembic avant le seed. "
                f"Tables manquantes : {', '.join(missing)}"
            )

        hasher = PasswordHasher()
        async with Session() as db:
            async with db.begin():
                client = await db.scalar(select(User).where(User.email == client_email))
                if client is None:
                    client = User(email=client_email, full_name="Client Démo ATLAS", role="client")
                    db.add(client)
                elif client.role == "admin":
                    raise SystemExit("Refus : l'adresse du compte client de démo appartient à un administrateur.")
                client.full_name = "Client Démo ATLAS"
                client.role = "client"
                client.hashed_password = hasher.hash(client_password)

                freelancer = await db.scalar(
                    select(User).where(User.email == freelancer_email)
                )
                if freelancer is None:
                    freelancer = User(
                        email=freelancer_email,
                        full_name="Studio Démo ATLAS",
                        role="client",
                    )
                    db.add(freelancer)
                elif freelancer.role == "admin":
                    raise SystemExit("Refus : l'adresse du compte freelance de démo appartient à un administrateur.")
                freelancer.full_name = "Studio Démo ATLAS"
                freelancer.role = "client"
                freelancer.hashed_password = hasher.hash(freelancer_password)

                await db.flush()

                profile = await db.scalar(
                    select(FreelancerProfile).where(
                        FreelancerProfile.user_id == freelancer.id
                    )
                )
                if profile is None:
                    profile = FreelancerProfile(user_id=freelancer.id)
                    db.add(profile)
                profile.display_name = "Studio Démo ATLAS"
                profile.bio = (
                    "Profil fictif réservé aux démonstrations de préproduction ATLAS. "
                    "Aucun client réel ni aucune commande payante."
                )
                profile.skills = "Identité visuelle, logo, supports digitaux"
                profile.city = "Bamako"
                profile.phone = "DEMO-NO-CONTACT"
                profile.status = "approved"

                await db.flush()

                gig_title = "Création d'un logo professionnel — Démo"
                gig = await db.scalar(
                    select(Gig).where(
                        Gig.profile_id == profile.id,
                        Gig.title == gig_title,
                    )
                )
                if gig is None:
                    gig = Gig(profile_id=profile.id, title=gig_title)
                    db.add(gig)
                gig.description = (
                    "Prestation fictive pour tester le catalogue, le brief, les commandes "
                    "et les échanges dans l'environnement de démonstration."
                )
                gig.category = "logo"
                gig.tier = "standard"
                gig.price = 15000
                gig.delivery_days = 5
                gig.is_active = True

                portfolio_title = "Identité visuelle — Projet fictif"
                portfolio = await db.scalar(
                    select(PortfolioItem).where(
                        PortfolioItem.profile_id == profile.id,
                        PortfolioItem.title == portfolio_title,
                    )
                )
                if portfolio is None:
                    portfolio = PortfolioItem(
                        profile_id=profile.id,
                        title=portfolio_title,
                    )
                    db.add(portfolio)
                portfolio.description = (
                    "Exemple non commercial créé uniquement pour la démonstration."
                )
                portfolio.category = "Identité visuelle"
                portfolio.project_url = None
                portfolio.is_featured = True

                await db.flush()

                demo_brief = (
                    "Commande fictive ATLAS pour tester le parcours client-freelance. "
                    "Aucun paiement réel ne doit être effectué."
                )
                order = await db.scalar(
                    select(GigOrder).where(
                        GigOrder.gig_id == gig.id,
                        GigOrder.client_id == client.id,
                        GigOrder.profile_id == profile.id,
                        GigOrder.brief == demo_brief,
                    )
                )
                if order is None:
                    order = GigOrder(
                        gig_id=gig.id,
                        client_id=client.id,
                        profile_id=profile.id,
                        gig_title=gig.title,
                        price=gig.price,
                        commission=750,
                        brief=demo_brief,
                        status="demandee",
                        payment_status="a_payer",
                    )
                    db.add(order)
                    await db.flush()
                    db.add(
                        OrderMessage(
                            order_id=order.id,
                            sender_id=client.id,
                            body="Bonjour, ceci est un message de démonstration. Pouvez-vous confirmer le brief ?",
                        )
                    )

            print("Comptes de démonstration créés / actualisés dans la base STAGING :")
            print(f"  Client    : {client_email}")
            print(f"  Freelance : {freelancer_email} (profil pré-approuvé uniquement en STAGING)")
            print("Données fictives : 1 prestation, 1 réalisation portfolio, 1 commande sans paiement.")
            print("Les mots de passe ne sont jamais affichés. Aucune donnée de production n'a été modifiée.")
    finally:
        await engine.dispose()


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        sys.exit(130)
