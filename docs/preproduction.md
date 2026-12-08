# Environnement local de préproduction ATLAS

## But et garde-fous

`docker-compose.staging.yml` démarre un frontend, une API FastAPI, un PostgreSQL 16 et un volume de fichiers **réservés au test local**. Il possède un réseau et des volumes distincts du `docker-compose.yml` de développement. La base est créée par les migrations Alembic avant le démarrage de l’API.

- Aucun secret Vercel ou de production n’est importé.
- La base n'est accessible depuis la machine locale que sur `127.0.0.1:55432`.
- Le frontend est sur `http://localhost:3001` et l’API sur `http://localhost:8001`.
- Les identifiants contenus dans ce fichier sont fixes et destinés uniquement à la préproduction locale. Ne jamais les copier dans Vercel, Render ou un autre environnement public.
- Les données et fichiers créés ici ne sont pas les données réelles des clients.

Docker Desktop (ou Docker Engine avec le plugin Compose) doit être lancé.

## Démarrer (PowerShell ou terminal)

Depuis la racine du dépôt :

```powershell
docker compose -f docker-compose.staging.yml config --quiet
docker compose -f docker-compose.staging.yml up --build -d
docker compose -f docker-compose.staging.yml ps
```

Vérifier la santé de l’API :

```powershell
Invoke-RestMethod http://localhost:8001/health
```

Puis ouvrir le site : http://localhost:3001

Si un service ne démarre pas, lire ses logs :

```powershell
docker compose -f docker-compose.staging.yml logs --tail 100 db-staging migrate-staging backend-staging frontend-staging
```

## Parcours de recette recommandé

1. Créer un compte de test depuis l’interface d’inscription.
2. Vérifier qu’une session est créée, que la page espace client s’ouvre, puis tester la déconnexion/reconnexion.
3. Pour un profil administrateur local, exécuter `docker compose -f docker-compose.staging.yml exec backend-staging python -m app.create_admin` et utiliser un compte de test, jamais un compte réel.
4. Vérifier le chargement de la liste des projets, l’accès/refus aux fichiers et aux factures.
5. Tester une commande freelance de bout en bout : commande, acceptation, paiement de test côté admin, livraison de fichier, validation, puis avis.
6. Tester le contact et vérifier que les erreurs de validation/limitation sont correctement affichées.
7. Inspecter les logs et vérifier qu’aucun secret ou contenu sensible n’y apparaît.

L’API utilise le mode développement dans cet environnement : le cookie de session n’a pas l’attribut `Secure`, pour fonctionner sur HTTP local. Ne pas déployer cette configuration telle quelle sur Internet.

## Arrêter et réinitialiser

Arrêter l’environnement en conservant les données de test :

```powershell
docker compose -f docker-compose.staging.yml down
```

Réinitialiser entièrement **la base et les fichiers de test locaux** si nécessaire :

```powershell
docker compose -f docker-compose.staging.yml down --volumes --remove-orphans
```

La seconde commande supprime les volumes `atlas_staging_pgdata` et `atlas_staging_uploads`. Ne l’utiliser qu’après avoir confirmé que l’on travaille bien sur ce fichier Compose de préproduction locale.

## Vercel Preview / staging hébergé

La preview Vercel n’est pas automatiquement connectée à cette base locale — elle ne peut pas joindre `localhost` de ton ordinateur. Pour les tests depuis une URL Vercel, il faudra provisionner une **API de staging hébergée** et une base dédiées, puis définir les variables `BACKEND_URL` et `NEXT_PUBLIC_API_URL` uniquement pour l’environnement Preview et pour la branche `design/homepage-hero-premium`. Ne pas réutiliser l’API ni la base de production.

Avant de renseigner ces variables, vérifier que l’API et la base de staging existent, que les migrations ont été appliquées et que la configuration CORS autorise exactement le domaine de la preview. Aucun endpoint hébergé n’est présumé par ce guide.
