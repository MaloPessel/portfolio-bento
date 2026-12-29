# Design

Système visuel du portfolio de Malo Pessel : une page éditoriale qui défile. Stack : React + Vite + Tailwind CSS v4. Source de vérité des tokens : `src/index.css`.

## Principe

Un magazine bien composé plutôt qu'un CV en tuiles : très grande typo, filets fins, beaucoup de blanc, un seul accent. La hiérarchie vient de la taille et de la graisse, pas de la couleur ni des cadres. Pas de cartes, pas d'ombres, pas de dégradés, pas d'emoji.

## Couleurs

Deux encres et un accent, mêmes rôles dans les deux thèmes :

| Token | Clair | Sombre | Rôle |
|---|---|---|---|
| `--bg` | `#ffffff` | `#0e0e0e` | Fond de page |
| `--fg` | `#111111` | `#f2f2f2` | Titres, texte fort, filets principaux, boutons pleins |
| `--body` | `#333333` | `#c9c9c9` | Texte courant (≥ 12:1) |
| `--muted` | `#555555` | `#9a9a9a` | Dates, technos, légendes (≥ 7:1) |
| `--line` | `#dddddd` | `#2a2a2a` | Filets secondaires entre les lignes |
| `--accent` | `#d7361b` | `#ff5a3c` | Vermillon : un mot du titre, numéros, survols, focus. ≥ 4.5:1 sur le fond |

En sombre, l'accent est éclairci pour garder le contraste. Classes Tailwind : `bg-bg`, `text-fg`, `text-body`, `text-muted`, `border-line`, `text-accent`. Aucune couleur en dur dans les composants.

Thème : classe `.dark` sur `<html>`, posée avant le premier rendu par le script inline de `index.html`. Par défaut on suit `prefers-color-scheme` ; le bouton de l'en-tête (`ThemeToggle`, hook `useTheme` dans `src/lib/theme.ts`) mémorise le choix dans `localStorage["theme"]`.

## Typographie

- **Inter Tight Variable** (`font-sans`) : tout le texte. Titres en 800, interlettrage serré (`-0.04em` à `-0.05em`), interligne 0.9 à 0.95.
- **IBM Plex Mono** (`font-mono`) 400/500 : métadonnées uniquement (dates, technos, numéros, légendes). C'est le clin d'œil « data ».

| Rôle | Taille |
|---|---|
| Titre d'accueil | `clamp(3.2rem, 8.6vw, 8.4rem)` |
| Titre de contact | `clamp(3.5rem, 11vw, 10rem)` |
| Titre de section | `text-6xl` (60 px), 48 px sur mobile ; « Compétences » se réduit sous 350 px pour tenir à 320 px |
| Nom de projet | 32 à 36 px, 600 |
| Intro | `text-xl` (20 px) |
| Texte courant | 16 à 17 px |
| Métadonnées mono | 12 à 14 px |

## Mise en page

Conteneur `max-w-[1200px]`, marges 20 px (mobile) à 40 px. Une seule colonne de sections séparées par un filet `--fg` : Accueil, Projets, Parcours (Expérience | Formation), Compétences (4 colonnes par degré de pratique : en entreprise, dans les projets, en cours, outils), Contact. Tout passe en une colonne sur mobile, sauf les listes de compétences, sur deux colonnes sous 480 px. Liens et boutons ≥ 44 px de haut.

Section Projets : titre collant à gauche ; à droite, quatre groupes dans cet ordre, chacun sous une étiquette mono :

1. **En entreprise** : le travail chez Polynom (`companyWork` dans `projects-data.ts`), sans numéro ni capture, avec un lien vers le parcours. Seulement des faits déjà publics sur le site : ni chiffre, ni client, ni détail interne.
2. **Projets personnels** : ceux qui ont une capture d'écran (champ `image`), en grand et numérotés.
3. **Autres projets personnels** : liste compacte.
4. **Projets d'école** : liste compacte des projets ETNA et universitaires (champ `school`), avec leur mention, jamais mêlés aux projets personnels.

Captures de projets : `public/projects/*.webp`, 1120×700 (16:10), filet `--line` autour, coins 4 px, sans ombre.

En-tête : collant ; sur mobile, le nom et les boutons sur une ligne, la navigation sur une seconde ligne toujours visible (jamais masquée au défilement).

## Mouvement

Défini dans `src/index.css` et `src/lib/reveal.ts`. Courbe commune `cubic-bezier(0.2, 0.7, 0.2, 1)`.

- **Accueil** : les mots du titre montent un par un (`.word`, délai `--i × 70 ms`), les blocs autour apparaissent en fondu (`.fade`), la photo se dévoile de bas en haut (`.unveil`).
- **Au scroll** : tout élément `[data-reveal]` monte et apparaît une fois visible ; `data-reveal="line"` trace un filet de gauche à droite ; `data-reveal="grow"` agrandit le titre de contact. Détection par IntersectionObserver : marche dans tous les navigateurs.
- **Survol** : une ligne de projet se décale de 8 px, les flèches glissent en diagonale.

Règles : `prefers-reduced-motion: reduce` coupe toutes les animations. Les éléments ne sont masqués qu'une fois le JS prêt (classe `.motion` sur `<html>`), donc aucun contenu ne peut rester invisible.

## Anti-références

- Le template CV glassmorphism (cartes translucides, flou, dégradé pastel).
- Le portfolio « hacker » tout en mono et néons : la mono reste réservée aux métadonnées.
- Le CV Canva : barres de progression de compétences, icônes rondes, tags arc-en-ciel.
