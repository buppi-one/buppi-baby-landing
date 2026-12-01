import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/blog/categories";
import { getAllArticles, getArticlesByLocale } from "@/lib/blog/loader";
import { TOOLS, toolPaths } from "@/lib/tools/registry";
import { LOCALES, DEFAULT_LOCALE, localePath, type Locale } from "@/i18n";
import { FEATURES_URLS } from "@/lib/links";

const BASE_URL = "https://buppi.baby";
const STATIC_PATHS = ["/", "/about", "/privacy", "/terms", "/support", "/delete-account", "/blog", "/ferramentas", "/gestacao", "/sono", "/memorias", "/creators", "/download"];

export const dynamic = "force-static";

function urlFor(locale: Locale, path: string): string {
  // localePath already returns a single trailing slash (or "/" for the root).
  return `${BASE_URL}${localePath(locale, path)}`;
}

type Entry = MetadataRoute.Sitemap[number];

function staticEntries(): Entry[] {
  return STATIC_PATHS.flatMap((path) =>
    LOCALES.map((locale) => {
      const languages = Object.fromEntries(LOCALES.map((l) => [l, urlFor(l, path)]));
      languages["x-default"] = urlFor(DEFAULT_LOCALE, path);
      return {
        url: urlFor(locale, path),
        alternates: { languages },
      };
    }),
  );
}

/** The features page has a different address in each language. */
function featuresEntries(): Entry[] {
  const languages: Record<string, string> = Object.fromEntries(
    LOCALES.map((l) => [l, `${BASE_URL}${FEATURES_URLS[l]}`]),
  );
  languages["x-default"] = `${BASE_URL}${FEATURES_URLS[DEFAULT_LOCALE]}`;
  return LOCALES.map((locale) => ({
    url: `${BASE_URL}${FEATURES_URLS[locale]}`,
    alternates: { languages },
  }));
}

function categoryEntries(): Entry[] {
  const out: Entry[] = [];
  for (const locale of LOCALES) {
    const used = new Set(getArticlesByLocale(locale).map((a) => a.frontmatter.category));
    for (const category of used) {
      const meta = CATEGORIES[category];
      const path = `/blog/category/${meta.urlSlug[locale]}`;
      const languages: Record<string, string> = {};
      for (const l of LOCALES) {
        languages[l] = urlFor(l, `/blog/category/${meta.urlSlug[l]}`);
      }
      languages["x-default"] = urlFor(DEFAULT_LOCALE, `/blog/category/${meta.urlSlug[DEFAULT_LOCALE]}`);
      out.push({
        url: urlFor(locale, path),
        alternates: { languages },
      });
    }
  }
  return out;
}

function articleEntries(): Entry[] {
  // Group renditions by article id so each entry can list its translations.
  const byId = new Map<string, ReturnType<typeof getAllArticles>>();
  for (const article of getAllArticles()) {
    const list = byId.get(article.id) ?? [];
    list.push(article);
    byId.set(article.id, list);
  }
  const out: Entry[] = [];
  for (const renditions of byId.values()) {
    const languages: Record<string, string> = {};
    for (const r of renditions) languages[r.locale] = urlFor(r.locale, `/blog/${r.slug}`);
    if (renditions.find((r) => r.locale === DEFAULT_LOCALE)) {
      languages["x-default"] = languages[DEFAULT_LOCALE];
    }
    for (const r of renditions) {
      const lastModified = new Date(r.frontmatter.updatedAt ?? r.frontmatter.publishedAt);
      out.push({
        url: urlFor(r.locale, `/blog/${r.slug}`),
        lastModified,
        alternates: { languages },
      });
    }
  }
  return out;
}

function toolEntries(): Entry[] {
  const out: Entry[] = [];
  for (const tool of TOOLS) {
    const paths = toolPaths(tool); // per-locale, already prefixed + trailing slash
    const languages: Record<string, string> = {};
    for (const l of LOCALES) languages[l] = `${BASE_URL}${paths[l]}`;
    languages["x-default"] = `${BASE_URL}${paths[DEFAULT_LOCALE]}`;
    for (const l of LOCALES) {
      out.push({
        url: `${BASE_URL}${paths[l]}`,
        alternates: { languages },
      });
    }
  }
  return out;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Only articles carry a real edit date (frontmatter). Static, category and
  // tool pages omit lastmod: a build timestamp would change on every deploy
  // and teach crawlers to distrust the field.
  return [
    ...staticEntries(),
    ...featuresEntries(),
    ...categoryEntries(),
    ...toolEntries(),
    ...articleEntries(),
  ];
}
