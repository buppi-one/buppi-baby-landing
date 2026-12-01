import type { Metadata } from "next";
import { DownloadLanding } from "@/components/download/Download";
import { DEFAULT_LOCALE } from "@/i18n";
import { DOWNLOAD_PATH, getDownloadMessages } from "@/i18n/download";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const m = getDownloadMessages(DEFAULT_LOCALE);
  return pageMetadata({
    locale: DEFAULT_LOCALE,
    title: m.metaTitle,
    description: m.metaDescription,
    path: DOWNLOAD_PATH,
  });
}

export default function DownloadPage() {
  return <DownloadLanding locale={DEFAULT_LOCALE} />;
}
