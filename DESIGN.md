# JIGI · DESIGN.md — Direction B « Indigo »

Version 0.2 (après retour sur le prototype : couleurs plus profondes, nouvelles polices, animation liée au défilement). À placer à la racine du dépôt.

> **Limite connue.** Cette direction n'est pas appuyée sur des exemples de sites réels : la consultation de la bibliothèque UXKIN n'a pas été autorisée. Les contrastes ci-dessous sont calculés à la main : les revérifier avec un outil au moment de l'intégration.

## 1. Principes

1. **Nuit indigo, os de bogolan.** Fond indigo très sombre, texte blanc cassé, motifs géométriques inspirés des textiles maliens. Un seul accent, l'ocre.
2. **Cinématique mais léger.** La scène raconte, elle ne doit jamais bloquer la lecture ni ralentir un Android modeste.
3. **Éditorial, pas gabarit.** Typographie géante, rythme irrégulier, pas de grille de trois cartes identiques.
4. **Lisible au soleil.** Les espaces de travail (tableaux de bord) ont un mode clair ; la vitrine est sombre par défaut.

À éviter, hérité d'Atlas : le violet `#7c5cff` et le cyan, le texte en dégradé, les taches floues animées en continu.

## 2. Couleur

Chaque couleur a un rôle. Aucune page n'utilise de valeur brute : seulement les noms ci-dessous.

| Jeton | Sombre | Clair | Rôle |
|---|---|---|---|
| `--bg` | `#04051A` | `#F4EFE4` | Fond de page |
| `--surface` | `#0A0E36` | `#FBF8F1` | Cartes, panneaux |
| `--surface-raised` | `#131A52` | `#FFFFFF` | Survol, menus, modales |
| `--line` | `#22307A` | `#D6CEBB` | Bordures fines |
| `--text` | `#F4EFE4` | `#0A0D1F` | Texte principal |
| `--text-muted` | `#B4B8D6` | `#4A5072` | Texte secondaire |
| `--primary` | `#8E9BFF` | `#2F3DD6` | Liens et actions |
| `--primary-fill` | `#F4EFE4` | `#0A0D1F` | Fond du bouton principal (texte `--bg`) |
| `--brand` | `#4C5BFF` | `#4C5BFF` | Lueurs de scène, illustrations (jamais du texte) |
| `--focus` | `#AEB8FF` | `#2F3DD6` | Anneau de focus |
| `--accent` | `#E8A24A` | `#8A5410` | Accent unique : chiffres, badges, détails |
| `--success` | `#4CC38A` | `#166534` | Succès |
| `--warning` | `#F5C451` | `#92600A` | Alerte |
| `--danger` | `#FF6B6B` | `#C92A2A` | Erreur |

**Teintes de scène** (fonds et lueurs des transitions entre catégories, jamais du texte ni des boutons) : numérique `#2B3BDB`, outils `#E8A24A`, services du quotidien `#C4623F`, formation `#3FA796`.

Le bouton principal est clair sur fond sombre (et inversement) : c'est le contraste, pas une couleur de marque, qui le distingue.

## 3. Typographie

| Usage | Famille | Graisses |
|---|---|---|
| Titres | Gloock (serif à fort contraste) | 400 |
| Texte et interface | Hanken Grotesk | 400, 500, 700 |

Choix volontaire de polices peu utilisées par les sites générés automatiquement : pas d'Inter, de Space Grotesk, de Bricolage, de Fraunces ni d'Instrument Serif. Pas de mot en italique mis en valeur dans les titres.

Chargement avec `next/font`, sous-ensembles `latin` et `latin-ext` (prévu pour les noms africains et le bambara), `display: swap`, uniquement les graisses listées.

| Niveau | Taille | Interligne |
|---|---|---|
| `display-xl` | `clamp(3.5rem, 12vw, 11rem)` | 0.9 |
| `display-l` | `clamp(2.75rem, 7vw, 6rem)` | 0.95 |
| `h2` | `clamp(2rem, 4vw, 3.5rem)` | 1.05 |
| `h3` | 1.5rem | 1.2 |
| `body-l` | 1.25rem | 1.55 |
| `body` | 1rem | 1.6 |
| `small` | 0.875rem | 1.5 |

Corps de texte jamais sous 16 px, lignes de 60 à 75 caractères.

## 4. Espacement, forme, profondeur

- **Échelle** (base 4 px) : 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- **Sections** : `clamp(5rem, 12vw, 10rem)` de marge verticale. **Largeur** : 1200 px (contenu), 1440 px (scènes).
- **Rayons** : `4px` (champs), `10px` (cartes), `20px` (panneaux), `999px` (boutons, étiquettes).
- **Profondeur** : par bordure et changement de surface, pas par ombre. Une seule ombre, la lueur du héros.

## 5. Motifs de bogolan

Trois motifs géométriques en SVG inline (lignes, points, croix), en blanc cassé à 6–12 % d'opacité, utilisés comme couches de parallaxe et séparateurs. Ce sont des motifs *inspirés*, pas des reproductions de dessins traditionnels nommés. **À faire valider par un designer ou un artisan textile malien** avant publication.

## 6. Mouvement et performance

Animation uniquement sur `transform` et `opacity`. Durées : 150 ms (micro-interactions), 400 ms (interface), 900 ms (scènes). Courbe : `cubic-bezier(.22, 1, .36, 1)`.

Trois niveaux, choisis automatiquement :

| Niveau | Quand | Contenu |
|---|---|---|
| **Complet** | Appareil récent, bonne connexion | Scène collée à l'écran, animée par le défilement (GSAP ScrollTrigger), Lenis sur ordinateur, objet 3D éventuel |
| **Léger** | Connexion 3G ou économie de données, ou peu de mémoire | Parallaxe en CSS, pas de 3D, images réduites |
| **Statique** | `prefers-reduced-motion` | Scènes fixes, aucune animation |

Budgets à tenir : LCP sous 2,5 s sur Android milieu de gamme en 4G ; JavaScript initial de la page d'accueil sous 200 Ko compressés (hors 3D chargée après coup) ; images en AVIF ou WebP avec tailles explicites. La 3D n'est chargée qu'après l'affichage du titre.

## 7. Composants

- **Boutons** : principal (`--primary-fill`), secondaire (contour `--line`), discret (texte souligné). Hauteur minimale 44 px. États : survol (léger déplacement vertical), focus (anneau `--focus` de 2 px décalé de 2 px), désactivé (opacité 0,4, curseur interdit).
- **Liens** : `--primary`, soulignés.
- **Champs** : étiquette toujours visible (le texte indicatif ne remplace jamais l'étiquette), erreur en dessous avec `--danger` et message explicite.
- **Liste des univers** : lignes éditoriales (numéro, nom géant, description au survol) plutôt que des cartes.
- **Navigation** : logo, 4 liens, un bouton ; sur mobile, panneau plein écran.
- **Pied de page** : sobre, mentions légales de l'entité juridique réelle (inchangées tant que l'entité ne change pas).

## 8. Images et icônes

Icônes : `lucide-react` (déjà installé), trait 1,5. Photos : personnes et lieux réels, authentifiés et autorisés, pas de banque d'images générique. Pas d'emoji comme icône. L'objet 3D du héros est à trancher sur prototype (voir le plan).

## 9. Ton

Français, vouvoiement chaleureux. Phrases courtes, verbes d'action sur les boutons (« Publier une demande », « Créer mon devis »), pas de « révolutionnaire » ni de « solution innovante ». **Aucune preuve inventée** : témoignages, chiffres, logos clients et notes restent des emplacements marqués jusqu'à disposer de vrais éléments.

## 10. Marque

Proposition de logotype : « jigi » en minuscules (Gloock), les points des deux « i » en ocre. À dessiner en vectoriel et à faire valider ; le dépôt de marque (OAPI) est à envisager.
