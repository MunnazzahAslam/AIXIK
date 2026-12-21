import type { Locale } from "@/i18n/routing";
import type { Service } from "@/data/services";
import type { PageDoc } from "./types";
import { softwareDe } from "./software.de";
import { softwareEn } from "./software.en";
import { aiDe } from "./ai.de";
import { aiEn } from "./ai.en";
import { dataDe } from "./data.de";
import { dataEn } from "./data.en";
import { marketingDe } from "./marketing.de";
import { marketingEn } from "./marketing.en";
import { cloudDe } from "./cloud.de";
import { cloudEn } from "./cloud.en";

/** Services whose page is written as a document (all five today). A service missing here falls back
 * to the page built from data/services.ts and data/service-sections.ts. */
const DOCS: Partial<Record<Service["id"], Record<Locale, PageDoc>>> = {
  software: { de: softwareDe, en: softwareEn },
  ai: { de: aiDe, en: aiEn },
  data: { de: dataDe, en: dataEn },
  marketing: { de: marketingDe, en: marketingEn },
  cloud: { de: cloudDe, en: cloudEn },
};

export const pageDoc = (id: Service["id"], locale: Locale): PageDoc | null => DOCS[id]?.[locale] ?? null;

export type { PageDoc, Section, Group, Item, Cta, CtaTarget } from "./types";
