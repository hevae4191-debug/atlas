# JIGI · Plan de la phase 1

Version 0.1. Il s'appuie sur la lecture statique du dépôt Atlas (rien n'a été exécuté).

## 1. Décisions prises

| Sujet | Décision |
|---|---|
| Nom | JIGI (déclaré libre ; dépôt de marque à envisager) |
| Direction artistique | B « Indigo » (voir `DESIGN.md`) |
| Catégories de lancement | Freelances et services numériques ; outils pour indépendants |
| Architecture | Monolithe modulaire FastAPI + PostgreSQL, évolution par migrations additives |
| Agence Atlas | Devient le premier prestataire de la plateforme (« JIGI Studio », nom à valider) |
| Paiements | Prestataire agréé avec répartition automatique ; plus de détention de fonds par JIGI |

**Produit de lancement confirmé :** services et outils d'abord (JIGI). La bibliothèque de ressources et d'IA de la vision « ATLAS 2.0 » devient un module ultérieur (phase 2), au service de la formation et des outils.

**Éléments retenus d'ATLAS 2.0 :** socle commun (compte unique, abonnements, paiements), administration avec journal d'audit, discipline P0 / P1 / P2, modes jour et nuit complets partout (et non seulement dans les espaces de travail), essai gratuit de 5 jours sur l'offre payante, PWA honnête (pas de promesse de hors-ligne total), statuts clairs gratuit / freemium / payant, et règle de ne jamais simuler une vidéo. Streaming et créateurs (Studio, Drama) restent en P2.

## 2. Pourquoi ces deux catégories

- **Freelances numériques.** L'offre existe déjà (profils, prestations, commandes, avis). Le travail se fait à distance et la livraison est vérifiable, donc la confiance est plus simple à construire. On étend les catégories au-delà du graphisme : développement, rédaction, traduction, marketing digital, montage et motion design, community management.
- **Outils pour indépendants** (clients, devis, factures, suivi des missions). Ils portent l'abonnement JIGI Pro dès le départ, y compris quand la marketplace manque encore d'offre. Les factures existantes sont le point de départ.
- **Services du quotidien : pas au lancement.** Ils exigent une offre physique, une vérification renforcée et une gestion des litiges. Pilote possible à Bamako avec deux métiers, quand les deux premières catégories fonctionnent. Critères d'entrée à fixer avec toi.

## 3. Étapes

Tailles : S (petit), M (moyen), L (grand). Chaque étape se fait sur une branche dédiée, jamais sur `main`.

### 1A. Fondations techniques

| # | Tâche | Taille | Dépend de |
|---|---|---|---|
| 1 | Nettoyer le dépôt : supprimer `from`, `import`, `Navbar`, `@/components/layout/Navbar` ; trancher les 4 textes « À CONFIRMER » | S | — |
| 2 | Intégration continue (GitHub Actions) : ruff, pytest, tsc, eslint, build | S | 1 |
| 3 | Tests : authentification, droits d'accès aux fichiers et factures, machine d'états des commandes | M | 2 |
| 4 | Limiteur de débit hors mémoire (Redis ou PostgreSQL) et IP réelle uniquement via le proxy de confiance | M | 2 |
| 5 | Pagination par curseur sur toutes les listes ; revue des index (catégorie, statut, propriétaire) | M | 3 |
| 6 | Sessions révocables et e-mails transactionnels (vérification, mot de passe oublié) | M | 3 |
| 7 | Migrations additives (0005 et suivantes) : organisations et membres, catégories, demandes, devis, devise sur les commandes, plans et droits. Les anciennes tables restent | L | 3 |
| 8 | Interface d'abstraction des paiements : webhooks signés, idempotence, journal des transactions | M | choix du prestataire |
| 9 | Sauvegardes : test de restauration et copie hors serveur | S | — |
| 10 | Supervision : journaux structurés ; évaluation d'un outil d'erreurs gratuit avant tout achat | S | 2 |

Critère d'achèvement : CI verte, tests de droits passants, aucune liste sans limite, une restauration testée.

### 1B. Vitrine JIGI (peut avancer en parallèle de 1A)

| # | Tâche | Taille |
|---|---|---|
| 1 | Jetons du `DESIGN.md` dans Tailwind, polices, source unique du nom de marque (`lib/site.ts`) | S |
| 2 | Système de traduction (français au départ) et détection des niveaux Complet, Léger, Statique | M |
| 3 | Structure : navigation, pied de page, plan de la page d'accueil | S |
| 4 | **Prototype du héros** (scène, motifs, objet central) à valider avant le reste | M |
| 5 | Section univers de services (typographie géante, changement d'ambiance par catégorie) | M |
| 6 | Parcours « comment ça marche » en scène au défilement | M |
| 7 | Tarifs (prix marqués « à confirmer »), questions fréquentes, appel final | S |
| 8 | Pages publiques : prestataires, détail d'un service, pages légales | M |
| 9 | Vérification : 375, 768 et 1440 px, clavier seul, contrastes, Lighthouse en réseau lent | S |

Technique : GSAP et ScrollTrigger pour les scènes, Lenis seulement au niveau Complet, 3D chargée après coup. Les preuves (témoignages, chiffres, logos) restent des emplacements tant qu'on n'a pas de vrais éléments.

### 1C. Espaces client et prestataire

Adapter les tableaux de bord existants aux demandes, devis et missions, avec le mode clair par défaut. Dépend de 1A.7.

### 1D. Abonnements et paiements

Plans gratuit, Pro et Business, droits par plan, parcours de paiement avec le prestataire retenu. Dépend de 1A.8 et de l'accord du prestataire (la validation de l'entreprise peut prendre des semaines : à lancer tôt).

### Ensuite

Admin, module par module ; tests de charge ; phases 2 à 4 de ton brief.

## 4. Passage ATLAS vers JIGI (hors simple remplacement de texte)

- Le nom vit dans une source unique côté site ; les textes ne le répètent plus.
- Cookie `atlas_session` vers `jigi_session` avec période de lecture des deux, pour ne déconnecter personne.
- Mentions légales : l'entité juridique reste ATLAS tant qu'elle n'a pas changé ; à discuter avec un comptable ou un juriste.
- Domaine, hébergement et configuration de production : inchangés sans ton accord explicite.

## 5. Risques

| Risque | Parade |
|---|---|
| Réglementation des paiements et du séquestre (BCEAO) | Prestataire agréé, avis d'un juriste avant lancement |
| Délai d'ouverture du compte marchand | Démarrer les démarches maintenant ; garder le mode manuel derrière un interrupteur, sans le promouvoir |
| Offre insuffisante au démarrage | Agence Atlas comme premier prestataire ; recrutement ciblé de prestataires |
| Performance sur téléphones modestes | Niveaux d'animation, budgets de performance vérifiés avant livraison |
| Perte de référencement | Redirections et conservation des URL existantes |
| Deux modes de déploiement documentés | Confirmer lequel est en production avant toute migration |

## 6. À décider ensuite

1. Prestataire de paiement et pays couverts (détermine l'étape 1A.8).
2. Tarifs définitifs par pays.
3. Nom du prestataire « JIGI Studio » (agence).
4. Objet 3D du héros, après prototype.
