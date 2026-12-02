// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://versetvie.fr',
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'de'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false
    }
  },
  // French lives at the root: keep the old /fr/* and legacy URLs working.
  // On GitHub Pages these are emitted as HTML redirect pages.
  redirects: {
    '/fr': '/',
    '/fr/conditions': '/conditions',
    '/fr/confidentialite': '/confidentialite',
    '/fr/contact': '/contact',
    '/fr/mentions-legales': '/mentions-legales',
    '/fr/telecharger': '/telecharger',
    '/politique-confidentialite': '/confidentialite'
  },
  integrations: [sitemap()],
  prefetch: {
    defaultStrategy: 'hover',
    prefetchAll: true
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
