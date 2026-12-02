# AGENTS.md

This file provides guidance to coding agents (Codex and others) when working with code in this repository.

## Project Overview

Landing page for **Verset Vie**, a Christian mobile app (iOS and Android) providing a daily Bible verse with personalized encouragements. The app is **freemium**: free access (verse of the day, one encouragement per week, prayer wall, stats) plus a paid **Premium** subscription (weekly, monthly or yearly, with a 7-day free trial) sold through the App Store and Google Play. Prices are shown in the app, not on the site. Built with Astro and Tailwind CSS v4, deployed on GitHub Pages at https://versetvie.fr.

## Commands

```bash
npm run dev      # Start dev server at localhost:4321
npm run build    # Build to ./dist/
npm run preview  # Preview production build
```

## Architecture

### Internationalization (i18n)
- **3 languages**: French (default, served at the root), English (`/en/`), German (`/de/`)
- `prefixDefaultLocale: false` in `astro.config.mjs`: French pages live in `src/pages/*.astro`, others in `src/pages/en/` and `src/pages/de/`
- Old `/fr/*` URLs are kept alive with `redirects` in `astro.config.mjs`
- All UI strings live in `src/i18n/ui.ts`; every key must exist in all 3 languages
- `src/i18n/utils.ts`:
  - `useTranslations(lang)` and `getLangFromUrl(url)`
  - `routes`: the single table of page paths per language. The language switcher, header, footer, `canonical` and `hreflang` tags all read it. **Add every new page here.**
  - `storeUrls` and `storeBadges`

### Pages
| Page | FR | EN | DE |
|---|---|---|---|
| Home | `/` | `/en/` | `/de/` |
| Download | `/telecharger/` | `/en/download/` | `/de/herunterladen/` |
| Contact | `/contact/` | `/en/contact/` | `/de/kontakt/` |
| Privacy | `/confidentialite/` | `/en/privacy/` | `/de/datenschutz/` |
| Terms | `/conditions/` | `/en/terms/` | `/de/nutzungsbedingungen/` |
| Legal notice | `/mentions-legales/` | `/en/legal-notice/` | `/de/impressum/` |

Legal pages are written by hand in each language: when one changes, update the other two and the fixed "last updated" date at the top of each.

### Components (`src/components/`)
Locale-aware via the URL:
- `Header.astro`: navigation, `LanguageSwitcher.astro`, theme toggle, mobile menu
- `Hero.astro`, `Screenshots.astro` (carousel with pause button), `Features.astro`, `Testimonials.astro`, `Pricing.astro` (Free vs Premium), `FAQ.astro`, `DownloadCTA.astro`
- `DownloadPage.astro`, `Contact.astro` (FormSubmit form to contact@versetvie.fr), `Footer.astro`

### Layout and SEO (`src/layouts/Layout.astro`)
- `canonical`, `hreflang`, Open Graph and Twitter tags generated from `routes`
- Share images: `public/og/{fr,en,de}.png` (1200×630)
- `MobileApplication` JSON-LD on the home pages
- Theme is applied by an inline script in `<head>` (no flash); stored in `localStorage` only after the visitor toggles it

### Styling and assets
- Tailwind CSS v4 via `@tailwindcss/vite`; theme variables in `src/styles/global.css`
- Fonts are self-hosted with Fontsource (Manrope Variable, Cormorant Garamond). Do not add Google Fonts links (GDPR).
- App screenshots: `public/screenshots/{lang}/01-06.webp`, 720 px wide. Convert new screenshots to WebP at that size, never ship raw PNG captures.
- `@astrojs/sitemap` generates `sitemap-index.xml`; `public/robots.txt` points to it

## Development Guidelines

- **Separation of concerns**: keep CSS in `.css` files or Tailwind classes, JS in `<script>` tags or separate files
- **Translations**: add keys to all 3 language objects in `src/i18n/ui.ts`, including accessibility labels (`a11y.*`) and image alt texts
- **Store URLs**: update in `src/i18n/utils.ts` (`storeUrls` and `storeBadges`)
- **Privacy**: the site has no cookies and no analytics. Any new third-party service must be added to the three privacy policies.
- Contact email everywhere: `contact@versetvie.fr`

## Deployment

Every push to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`, Node 22). Custom domain configured in `public/CNAME`.
