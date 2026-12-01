import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeaturesLanding } from "@/components/features/Features";
import { FEATURES_URLS, getFeaturesMessages } from "@/i18n/features";
import { pageMetadata } from "@/lib/metadata";

/** This address is the en word for the page, so it only exists in that language. */
const LOCALE = "en";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: LOCALE }];
}

export function generateMetadata(): Metadata {
  const m = getFeaturesMessages(LOCALE);
  return pageMetadata({
    locale: LOCALE,
    title: m.metaTitle,
    description: m.metaDescription,
    paths: FEATURES_URLS,
  });
}

export default async function LocalizedFeaturesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== LOCALE) notFound();
  return <FeaturesLanding locale={LOCALE} />;
}
