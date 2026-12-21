import type { IconName } from "@/app/components/services/Icon";

/**
 * A service page written as a document: every heading, paragraph, list, question and button text
 * on the page, in page order. The German pages are Faisal's approved copy word for word; the English
 * pages translate them. Layout only decides how each section looks, never what it says.
 */

/**
 * Where a button goes. "contact" opens the form with the service preselected, "book" the calendar,
 * "email" writes to info@aixik.eu, "cases" the use cases, "offers" the page's own services section.
 */
export type CtaTarget = "contact" | "book" | "email" | "cases" | "offers";
export type Cta = { label: string; to: CtaTarget };

/** A list item. With a term it reads "Term: text", the term in bold. */
export type Item = { term?: string; text: string };

export type Group = {
  h3: string;
  icon?: IconName;
  paras?: string[];
  listIntro?: string;
  list?: Item[];
  /** Numbered list (the example workflow on the AI page). */
  ordered?: boolean;
  after?: string[];
  cta?: Cta;
  /** A use case this card shows, by id in data/use-cases.ts; the card links to it and is labelled a concept build. */
  useCase?: "oravie" | "halverd" | "stielvoll";
  /** The card links to all use cases instead of one. */
  allCases?: boolean;
};

export type Section = {
  /** Anchor for buttons that point at this section (the hero's "Leistungen ansehen" → offers). */
  id?: string;
  /**
   * compare: heading and text beside panels of lists (challenges and benefits)
   * offers:  one row per service with icon, text, list and button
   * cards:   a grid of cards
   * steps:   a numbered process
   * prose:   heading beside paragraphs, optionally with a visual
   * benefits: a grid of "term: text" items
   * cases:   use case cards
   */
  layout: "compare" | "offers" | "cards" | "steps" | "prose" | "benefits" | "cases";
  h2: string;
  paras?: string[];
  groups?: Group[];
  list?: Item[];
  after?: string[];
  /** Small print under the section. */
  note?: string;
  cta?: Cta;
  /** Design elements from the current pages, shown beside the copy. */
  visual?: "hub" | "tools" | "log";
};

export type PageDoc = {
  /** The browser title, " | AIXIK" included. */
  title: string;
  meta: string;
  h1: string;
  hero: {
    subtitle: string;
    paras: string[];
    benefitsIntro?: string;
    benefits?: Item[];
    primary: Cta;
    secondary?: Cta;
  };
  sections: Section[];
  faq: { h2: string; items: { q: string; a: string[] }[] };
  closing: { h2: string; paras: string[]; primary: Cta; secondary?: Cta; tagline?: string };
};
