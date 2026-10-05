import asyncio

from sqlalchemy import select

from app.database import SessionLocal
from app.models import Deliverable, Project, Step, User

OWNER_EMAIL = "client@example.com"

PROJECTS = [
    {
        "slug": "lumina-horizon",
        "title": "Refonte Plateforme Web High-Tech & Espace Client",
        "client_name": "Lumina Retail / Groupe Horizon",
        "service": "Développement Sur-Mesure & Architecture Web",
        "status": "en_cours",
        "status_label": "En cours",
        "progress": 75,
        "dates": [
            {"label": "Début", "value": "10 Février"},
            {"label": "Livraison estimée", "value": "25 Mars"},
        ],
        "steps": [
            ("Audit technique & Maquette UX/UI Figma", "termine", 100),
            (
                "Développement Frontend Next.js & Animations Framer Motion",
                "termine",
                100,
            ),
            (
                "Déploiement Backend Python FastAPI & Base PostgreSQL",
                "en_cours",
                60,
            ),
            (
                "Recette, Tests de charge & Déploiement Docker sur Serveur Ubuntu",
                "a_venir",
                0,
            ),
        ],
        "deliverables": [
            ("Audit_Architecture_et_UX.pdf", "pdf", "4.2 Mo", False),
            ("Charte_Graphique_ATLAS_Design.pdf", "pdf", "8.1 Mo", False),
            ("Lien_Maquettes_Figma_Interactives", "link", None, False),
            ("Facture_Acompte_40%_AC-2024-08.pdf", "pdf", "1.1 Mo", True),
        ],
    },
    {
        "slug": "innogestion-ia",
        "title": "Automatisation des Procédures & Agent IA (Synergie HEVAE ML)",
        "client_name": "InnoGestion / Cabinet Consult",
        "service": "Solution IA & Workflows Automatisés",
        "status": "termine",
        "status_label": "Livré & Validé",
        "progress": 100,
        "dates": [
            {"label": "Début", "value": "15 Janvier"},
            {"label": "Clôture", "value": "28 Février"},
        ],
        "steps": [
            ("Cartographie des processus métiers & spécifications", "termine", 100),
            ("Entraînement des modèles NLP & API Python", "termine", 100),
            (
                "Intégration WhatsApp Business API & Dashboard Admin",
                "termine",
                100,
            ),
            ("Formation des équipes client & Recette finale", "termine", 100),
        ],
        "deliverables": [
            ("Documentation_Technique_API_FastAPI.pdf", "pdf", "2.8 Mo", False),
            ("Manuel_Utilisation_Agent_IA.pdf", "pdf", "5.5 Mo", False),
            (
                "Rapport_de_Conformite_Procedures_HEVAE_ML.pdf",
                "pdf",
                "3.0 Mo",
                False,
            ),
            ("Facture_Solde_100%_AC-2024-02.pdf", "pdf", "1.0 Mo", True),
        ],
    },
    {
        "slug": "boutique-prestige",
        "title": "Pack Digital Pro & Catalogue Interactif",
        "client_name": "Boutique Prestige",
        "service": "Stratégie de Visibilité & Gestion",
        "status": "en_cours",
        "status_label": "En cours · Formule Mensuelle",
        "progress": 40,
        "dates": [{"label": "Mois en cours", "value": "Mars"}],
        "steps": [
            (
                "Structuration WhatsApp Business & Catalogue Produits",
                "termine",
                100,
            ),
            (
                "Production du Pack Visuels & Réseaux Sociaux du mois",
                "termine",
                100,
            ),
            (
                "Lancement des Campagnes & Automatisation des réponses",
                "en_cours",
                50,
            ),
            ("Rapport d'Analyse des Performances Mensuelles", "a_venir", 0),
        ],
        "deliverables": [
            ("Calendrier_Editorial_Mars.xlsx", "xlsx", "1.5 Mo", False),
            ("Pack_Visuels_HD_Reseaux_Sociaux.zip", "zip", "45 Mo", False),
            ("Configuration_Catalogue_WhatsApp.pdf", "pdf", "2.0 Mo", False),
        ],
    },
]


async def main() -> None:
    async with SessionLocal() as db:
        owner = await db.scalar(select(User).where(User.email == OWNER_EMAIL))
        if owner is None:
            print(f"Compte {OWNER_EMAIL} introuvable : créez-le d'abord.")
            return

        created = 0
        for data in PROJECTS:
            exists = await db.scalar(
                select(Project).where(Project.slug == data["slug"])
            )
            if exists:
                print(f"Déjà présent : {data['slug']}")
                continue

            project = Project(
                slug=data["slug"],
                user_id=owner.id,
                title=data["title"],
                client_name=data["client_name"],
                service=data["service"],
                status=data["status"],
                status_label=data["status_label"],
                progress=data["progress"],
                dates=data["dates"],
                steps=[
                    Step(position=i, title=t, status=s, progress=p)
                    for i, (t, s, p) in enumerate(data["steps"])
                ],
                deliverables=[
                    Deliverable(
                        position=i, name=n, kind=k, size=sz, is_invoice=inv
                    )
                    for i, (n, k, sz, inv) in enumerate(data["deliverables"])
                ],
            )
            db.add(project)
            created += 1
            print(f"Ajouté : {data['slug']}")

        await db.commit()
        print(f"Terminé : {created} projet(s) ajouté(s).")


if __name__ == "__main__":
    asyncio.run(main())