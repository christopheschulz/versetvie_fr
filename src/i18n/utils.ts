import { ui, defaultLang, type Lang } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof typeof ui[typeof defaultLang]): string {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

/**
 * Returns the locale prefix for URLs.
 * French (default) has no prefix, other locales get /{lang}
 */
export function getLocalePrefix(lang: Lang): string {
  if (lang === defaultLang) return '';
  return `/${lang}`;
}

export function getLocalizedPath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  return `/${lang}${path}`;
}

export const siteUrl = 'https://versetvie.fr';

/**
 * Every page that exists in all three languages, with its path per locale.
 * Single source of truth for the language switcher, hreflang links and nav links.
 */
export const routes = {
  home: { fr: '/', en: '/en/', de: '/de/' },
  privacy: { fr: '/confidentialite/', en: '/en/privacy/', de: '/de/datenschutz/' },
  terms: { fr: '/conditions/', en: '/en/terms/', de: '/de/nutzungsbedingungen/' },
  legalNotice: { fr: '/mentions-legales/', en: '/en/legal-notice/', de: '/de/impressum/' },
  contact: { fr: '/contact/', en: '/en/contact/', de: '/de/kontakt/' },
  download: { fr: '/telecharger/', en: '/en/download/', de: '/de/herunterladen/' },
} satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

/** Find which route a pathname belongs to (trailing slash optional). */
export function getRouteKey(pathname: string): RouteKey | undefined {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return (Object.keys(routes) as RouteKey[]).find((key) =>
    Object.values(routes[key]).includes(normalized)
  );
}

export function getDownloadPath(lang: Lang): string {
  return routes.download[lang];
}

export const storeUrls = {
  appStore: 'https://apps.apple.com/app/versetvie/id6746123018',
  // The referrer lets the Play install referrer (read by Tenjin) attribute installs to the website
  googlePlay: 'https://play.google.com/store/apps/details?id=com.anonymous.versetvie&referrer=utm_source%3Dversetvie.fr%26utm_medium%3Dwebsite',
};

export const storeBadges = {
  fr: {
    appStore: '/badges/appstore-fr.svg',
    googlePlay: '/badges/googleplay-fr.png',
  },
  en: {
    appStore: '/badges/appstore-en.svg',
    googlePlay: '/badges/googleplay-en.png',
  },
  de: {
    appStore: '/badges/appstore-de.svg',
    googlePlay: '/badges/googleplay-de.png',
  },
};
