export const STORE_LINKS = {
  appStore: "https://apps.apple.com/app/buppi-baby/id6759115928",
  playStore: "https://play.google.com/store/apps/details?id=baby.buppi.app",
} as const;

/** Receives the application form of the creators page and emails it to the team. */
export const CREATOR_APPLICATION_URL =
  "https://hpoaewjbxpizjkjudgkm.supabase.co/functions/v1/creator-application";

/**
 * Address of the page that lists every feature, with the word each language
 * uses for it. It lives here, not with the page's texts, so the header can
 * link to it without loading them.
 */
export const FEATURES_URLS = {
  "pt-BR": "/funcionalidades/",
  en: "/en/features/",
  es: "/es/funciones/",
  fr: "/fr/fonctionnalites/",
} as const;
