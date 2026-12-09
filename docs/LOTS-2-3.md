# Lots 2 et 3 : héros finalisé et section « Univers de services »

## Fichiers touchés

Ajoutés : `frontend/src/components/hero/JigiHero.tsx`, `jigi-hero.module.css`,
`frontend/src/components/sections/UniversServices.tsx`, `univers.module.css`.
Modifiés (petits changements) : `frontend/src/app/layout.tsx` (polices Gloock et Hanken Grotesk),
`globals.css` (variables `--jigi-*` ajoutées, rien de supprimé), `page.tsx` (héros remplacé,
nouvelle section insérée après le héros).
Non touchés : espaces client, prestataire, administration, API, autres sections.
L'ancien `sections/Hero.tsx` reste dans le dépôt, inutilisé.

## Héros : causes de saccades corrigées

1. Mesures en `vh` / `innerHeight` pendant le défilement : sur iPhone elles changent quand la barre
   d'adresse se replie. Désormais mesures en pixels prises une fois ; on ne remesure que si la
   largeur change.
2. Variables CSS réécrites à chaque image sur le parent (recalcul de style sur tous les enfants) :
   remplacé par des `transform` / `opacity` écrits directement sur une douzaine d'éléments.
3. Lissage JavaScript sur écran tactile : il créait un décalage avec la scène collée, gérée par le
   système. Sur tactile, plus de lissage ; il ne reste que sur ordinateur.
4. Couches de motifs trop grandes (mémoire graphique) : réduites ; `filter: brightness` retiré ;
   ombres allégées ; grain retiré au niveau léger.

## Recouvrement

La scène reste collée à l'écran (`position: sticky`) ; la section suivante la chevauche (marge
négative) et monte dessus. Pendant le recouvrement, le héros s'assombrit et recule légèrement.
Niveau complet : 240 écrans-hauteur d'animation puis 100 de recouvrement. Niveau léger :
recouvrement seul, sans animation. Niveau statique (animations réduites) : aucun effet, flux normal.

## Univers de services

Placée juste après le héros, avant les packs de l'agence (Services), qui sont conservés.
Univers 1 : les cinq catégories sont lues depuis `CATEGORIES` (`lib/freelance-api.ts`) ;
TypeScript impose d'écrire la description de toute nouvelle catégorie.
Univers 2 : deux listes distinctes, « Disponible aujourd'hui » (prestations et commandes, livraison
de fichiers, avis, suivi de projet / livrables / factures côté client) et « En préparation »
(gestion des clients, devis, factures émises, suivi des missions), sans aucune date.

Recouvrements de contenu à traiter plus tard : « Espace client » (ClientArea) et « Devenir
freelance » (FreelanceCta) recoupent en partie l'univers 1 et la liste « Disponible ».

## Points non résolus / à vérifier

- Non exécutés ici (pas de réseau, dépendances non installables) : `npm run typecheck`, `lint`,
  `build`. Un contrôle de types strict des deux composants a été fait avec des déclarations
  minimales de React et Next : aucune erreur. Lancer la CI avant de fusionner.
- Rendu, fluidité et lisibilité jamais vus sur un vrai appareil : à tester sur iPhone.
- Les animations au défilement de la section Univers utilisent `animation-timeline: view()`.
  Sur un navigateur qui ne la prend pas en charge, le contenu s'affiche simplement sans animation.
- Le titre « Facturez. » et la phrase « être payé » devancent le produit actuel.
- Le reste de la page parle encore d'ATLAS et d'agence (marque non migrée).
- Deux modes de déploiement sont documentés (Vercel/Render/Neon et Docker) : à clarifier.
