import type { Locale } from "./config";
import type { DownloadMessages } from "./downloadTypes";
import { downloadEn } from "./messages/download/en";
import { downloadEs } from "./messages/download/es";
import { downloadFr } from "./messages/download/fr";
import { downloadPtBR } from "./messages/download/pt-BR";

const MESSAGES: Record<Locale, DownloadMessages> = {
  "pt-BR": downloadPtBR,
  en: downloadEn,
  es: downloadEs,
  fr: downloadFr,
};

/** The same address in every language, like the rest of the site's static pages. */
export const DOWNLOAD_PATH = "/download/";

/**
 * The QR code on the page points here. A phone that arrives with this hash is
 * sent straight to its own store. Changing it means regenerating
 * `public/download/qr.svg`.
 */
export const DOWNLOAD_STORE_HASH = "#loja";

export function getDownloadMessages(locale: Locale): DownloadMessages {
  return MESSAGES[locale];
}
