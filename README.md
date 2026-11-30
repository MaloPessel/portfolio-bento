# Portfolio — Malo Pessel

Portfolio-CV en une page éditoriale qui défile, thème clair et sombre, animations au scroll. React + TypeScript + Vite + Tailwind CSS v4.

Le cadrage produit est dans [PRODUCT.md](PRODUCT.md), le système visuel dans [DESIGN.md](DESIGN.md).

## Développement

```bash
npm install
npm run dev        # serveur de dev (http://localhost:5173)
npm run build      # build de production dans dist/
npm run preview    # sert le build (http://localhost:4173)
npm run lint       # ESLint
```

## Structure

- `src/App.tsx` — ordre des sections et révélation au scroll (`useReveal`)
- `src/components/` — une section par fichier : `site-header`, `hero`, `marquee`, `projects`, `journey`, `skills`, `contact`, plus `theme-toggle` et `icons`
- `src/lib/*-data.ts` — contenu structuré (projets, parcours, compétences, liens de contact)
- `src/lib/theme.ts` — thème clair/sombre ; `src/lib/reveal.ts` — animations au scroll
- `src/index.css` — couleurs, polices et animations
- `public/` — `photo.webp`/`photo.png`, `cv.pdf`, favicons

## Déploiement

Hébergé sur Netlify. `netlify.toml` définit le build (`npm run build` → `dist/`) : chaque push sur le repo connecté déclenche un déploiement automatique.

## Contenu à maintenir

Le texte de l'accueil et du contact vit dans `src/components/hero.tsx` et `contact.tsx`. Les projets, le parcours, les compétences et les liens de contact sont dans `src/lib/*-data.ts`. Penser à mettre à jour le poids du PDF indiqué dans `site-header.tsx` si le CV change.
