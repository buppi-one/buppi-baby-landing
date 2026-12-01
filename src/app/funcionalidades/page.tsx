import type { Metadata } from "next";
import { FeaturesLanding } from "@/components/features/Features";
import { DEFAULT_LOCALE } from "@/i18n";
import { FEATURES_URLS, getFeaturesMessages } from "@/i18n/features";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const m = getFeaturesMessages(DEFAULT_LOCALE);
  return pageMetadata({
    locale: DEFAULT_LOCALE,
    title: m.metaTitle,
    description: m.metaDescription,
    paths: FEATURES_URLS,
  });
}

export default function FeaturesPage() {
  return <FeaturesLanding locale={DEFAULT_LOCALE} />;
}
