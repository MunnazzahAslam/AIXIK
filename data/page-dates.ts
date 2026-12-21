import type { Locale } from "@/i18n/routing";
import type { Service } from "@/data/services";

/**
 * When each page's content last changed (YYYY-MM-DD), for the sitemap's lastmod.
 * Taken from the git history of the files that hold each page's text (its messages namespace,
 * its data file). Update the date when you change a page's content, not for design or code changes.
 * Blog dates come from Sanity and aren't listed here.
 */
type Dates = {
  home: string;
  about: string;
  impressum: string;
  privacy: string;
  services: string;
  service: Record<Service["id"], string>;
  useCases: string;
  /** All use cases share one data file. */
  useCase: string;
};

const dates: Dates = {
  home: "2026-11-18",
  about: "2026-11-18",
  impressum: "2026-11-18",
  privacy: "2026-11-18",
  services: "2026-11-30",
  service: { software: "2026-12-20", ai: "2026-12-20", data: "2026-12-20", marketing: "2026-12-20", cloud: "2026-12-21" },
  useCases: "2026-11-18",
  useCase: "2026-11-18",
};

/** The same dates apply to both languages today; kept per locale so they can diverge. */
export const PAGE_DATES: Record<Locale, Dates> = { en: dates, de: dates };
