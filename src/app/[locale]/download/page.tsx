import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DownloadLanding } from "@/components/download/Download";
import { isLocale } from "@/i18n";
import { DOWNLOAD_PATH, getDownloadMessages } from "@/i18n/download";
import { pageMetadata } from "@/lib/metadata";

const SUPPORTED = ["en", "es", "fr"] as const;
type RouteLocale = (typeof SUPPORTED)[number];

export const dynamicParams = false;

export function generateStaticParams() {
  return SUPPORTED.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getDownloadMessages(locale);
  return pageMetadata({
    locale,
    title: m.metaTitle,
    description: m.metaDescription,
    path: DOWNLOAD_PATH,
  });
}

export default async function LocalizedDownloadPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!SUPPORTED.includes(locale as RouteLocale)) notFound();
  return <DownloadLanding locale={locale as RouteLocale} />;
}
