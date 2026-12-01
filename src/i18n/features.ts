import type { Locale } from "./config";
import type { FeaturesMessages } from "./featuresTypes";
import { featuresEn } from "./messages/features/en";
import { featuresEs } from "./messages/features/es";
import { featuresFr } from "./messages/features/fr";
import { featuresPtBR } from "./messages/features/pt-BR";

const MESSAGES: Record<Locale, FeaturesMessages> = {
  "pt-BR": featuresPtBR,
  en: featuresEn,
  es: featuresEs,
  fr: featuresFr,
};

export { FEATURES_URLS } from "@/lib/links";

export function getFeaturesMessages(locale: Locale): FeaturesMessages {
  return MESSAGES[locale];
}
