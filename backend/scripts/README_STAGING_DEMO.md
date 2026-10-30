# Comptes de démonstration ATLAS — STAGING uniquement

Ce seed crée deux comptes isolés et des données fictives pour tester les parcours client/freelance sur une base de préproduction. Il ne crée aucun compte administrateur et ne modifie jamais le statut d'un profil en production.

## Protections

- Refus d'exécution sans `ATLAS_ENV=staging`.
- Refus d'exécution sans `DEMO_SEED_CONFIRMATION=ONLY_STAGING`.
- Utilisation exclusive de `STAGING_DATABASE_URL`, jamais d'une URL de base de données par défaut.
- Vérification stricte de l'hôte via `STAGING_DATABASE_HOST`.
- Aucun schéma n'est créé : les migrations doivent déjà être appliquées.
- Aucun mot de passe n'est codé dans le dépôt ou affiché dans les logs.
- Ne jamais connecter ce script à la base de données de production.

## Exécution avec la stack Docker locale

Depuis le dossier du projet :

```powershell
docker compose -f docker-compose.staging.yml up --build -d
```

Puis exécuter dans le conteneur backend de préproduction, en remplaçant les deux valeurs de mot de passe par des secrets locaux forts et distincts :

```powershell
docker compose -f docker-compose.staging.yml exec backend-staging sh -lc 'cd /app && ATLAS_ENV=staging DEMO_SEED_CONFIRMATION=ONLY_STAGING STAGING_DATABASE_URL="$DATABASE_URL" STAGING_DATABASE_HOST=db-staging DEMO_CLIENT_EMAIL=demo.client@example.com DEMO_FREELANCER_EMAIL=demo.freelance@example.com DEMO_CLIENT_PASSWORD="REPLACE_WITH_A_LONG_UNIQUE_SECRET" DEMO_FREELANCER_PASSWORD="REPLACE_WITH_ANOTHER_LONG_UNIQUE_SECRET" python -m scripts.seed_staging_demo'
```

Le site local utilise le port 3001. Les comptes et données n'existent que dans le volume PostgreSQL `atlas_staging_pgdata`. Supprimer ce volume détruit les données de démonstration.

## Test fonctionnel conseillé

1. Se connecter à l'espace freelance avec le compte démo freelance.
2. Modifier la réalisation préchargée et publier / modifier une prestation.
3. Se déconnecter puis ouvrir l'espace client avec le compte démo client.
4. Rechercher la prestation, consulter le portfolio, envoyer un brief et écrire un message.
5. Revenir sur le compte freelance pour accepter/refuser la demande et répondre.
6. Tester la livraison avec un fichier fictif non confidentiel.
7. Ne jamais exécuter un vrai paiement ni insérer des données clients réelles dans cet environnement.

## Prévisualisation Vercel

Le déploiement Vercel Preview actuel utilise la variable `BACKEND_URL`. Le fichier `frontend/next.config.ts` dispose encore d'une URL Render de secours. Avant d'utiliser des comptes de démonstration sur un Preview Vercel, créer un service API STAGING et une base STAGING séparés, appliquer les migrations, exécuter ce seed sur cette base, puis configurer `BACKEND_URL` dans l'environnement Preview pour pointer exclusivement vers cette API STAGING. Ne jamais seed la base utilisée par le site de production.
