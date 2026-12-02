# Verset Vie, site vitrine

Site de présentation de l'application mobile **Verset Vie** (iOS et Android), en ligne sur https://versetvie.fr.

Construit avec [Astro](https://astro.build) et Tailwind CSS v4, disponible en français, anglais et allemand, déployé sur GitHub Pages à chaque push sur `main`.

## Commandes

```sh
npm install      # installer les dépendances (Node 22.12+)
npm run dev      # serveur de développement sur http://localhost:4321
npm run build    # génère le site dans ./dist/
npm run preview  # prévisualise le build
```

## Où modifier quoi

- Textes de l'interface : `src/i18n/ui.ts` (les 3 langues)
- Adresses des pages par langue et liens des stores : `src/i18n/utils.ts`
- Sections de la page d'accueil : `src/components/`
- Pages légales : `src/pages/` (FR), `src/pages/en/`, `src/pages/de/`
- Captures d'écran : `public/screenshots/{fr,en,de}/` en WebP 720 px

Plus de détails dans [CLAUDE.md](CLAUDE.md).
