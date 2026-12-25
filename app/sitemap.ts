import { MetadataRoute } from "next";
import { USE_CASES, USE_CASES_BASE, siteUrl, useCasePath } from "@/data/use-cases";
import { SERVICES, SERVICES_BASE, servicePath } from "@/data/services";
import { PAGE_DATES } from "@/data/page-dates";
import { routing, type Locale } from "@/i18n/routing";
import { BLOG_BASE, blogPath, getPosts } from "@/lib/blog";

// Served from cache and rebuilt at most once an hour, so crawlers always get an instant
// answer. Publishing an article refreshes it straight away (the blog data carries the
// blog cache tag the Sanity webhook revalidates). Rebuilt on each request before, which
// made every fetch depend on Sanity answering in time.
export const revalidate = 3600;

type Page = {
  /** The page's path in each language, without the /de prefix. */
  paths: Record<Locale, string>;
  /** When its content last changed, per language. */
  modified: (locale: Locale) => string | Date;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

/**
 * Every indexable page, once per language: each English and each German URL is its own entry
 * (the final https://www address that returns 200 and is its own canonical), with both
 * languages and x-default listed as alternates. Redirecting addresses never appear here.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const same = (path: string) => ({ en: path, de: path });
  const pages: Page[] = [
    { paths: same(""), modified: (l) => PAGE_DATES[l].home, changeFrequency: "monthly", priority: 1 },
    { paths: same("/about"), modified: (l) => PAGE_DATES[l].about, changeFrequency: "yearly", priority: 0.5 },
    { paths: same("/impressum"), modified: (l) => PAGE_DATES[l].impressum, changeFrequency: "yearly", priority: 0.2 },
    { paths: same("/privacy"), modified: (l) => PAGE_DATES[l].privacy, changeFrequency: "yearly", priority: 0.2 },
    { paths: SERVICES_BASE, modified: (l) => PAGE_DATES[l].services, changeFrequency: "monthly", priority: 0.8 },
    ...SERVICES.map((s) => ({
      paths: { en: servicePath("en", s), de: servicePath("de", s) },
      modified: (l: Locale) => PAGE_DATES[l].service[s.id],
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { paths: USE_CASES_BASE, modified: (l) => PAGE_DATES[l].useCases, changeFrequency: "monthly", priority: 0.7 },
    ...USE_CASES.map((u) => ({
      paths: { en: useCasePath("en", u), de: useCasePath("de", u) },
      modified: (l: Locale) => PAGE_DATES[l].useCase,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];

  // Blog: articles per language from Sanity; the index changes when its newest article does.
  // If Sanity can't be reached, the sitemap still lists every other page instead of failing.
  let listed: Awaited<ReturnType<typeof getPosts>>[] = [];
  try {
    listed = await Promise.all(routing.locales.map((locale) => getPosts(locale)));
  } catch (error) {
    console.error("[sitemap] blog articles unavailable, listing the other pages only:", error);
  }
  const posts = listed.flat().filter((post) => !post.noindex);
  const newest = (locale: Locale) => {
    const inLocale = posts.filter((p) => p.locale === locale).map((p) => new Date(p.updated ?? p.date).getTime());
    return inLocale.length ? new Date(Math.max(...inLocale)) : PAGE_DATES[locale].home;
  };
  pages.push({ paths: same(BLOG_BASE), modified: newest, changeFrequency: "weekly", priority: 0.6 });

  const entries: MetadataRoute.Sitemap = pages.flatMap((page) => {
    const languages = {
      en: siteUrl("en", page.paths.en),
      de: siteUrl("de", page.paths.de),
      "x-default": siteUrl("en", page.paths.en),
    };
    return routing.locales.map((locale) => ({
      url: siteUrl(locale, page.paths[locale]),
      lastModified: page.modified(locale),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages },
    }));
  });

  const articles: MetadataRoute.Sitemap = posts.map((post) => {
    const languages: Record<string, string> = Object.fromEntries(post.locales.map((l) => [l, siteUrl(l, blogPath(post.slug))]));
    languages["x-default"] = languages[routing.defaultLocale] ?? languages[post.locale];
    return {
      url: siteUrl(post.locale, blogPath(post.slug)),
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
      alternates: { languages },
    };
  });

  return [...entries, ...articles];
}
