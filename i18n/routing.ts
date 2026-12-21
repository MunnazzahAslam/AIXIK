import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "de"],
  defaultLocale: "en",
  // Default locale (English) stays unprefixed at "/", German lives under
  // "/de" — keeps every existing English URL unchanged.
  localePrefix: "as-needed",
  // The address alone decides the language: an English URL always serves English and a
  // German URL German, whatever the browser language or an earlier choice. No redirects
  // based on Accept-Language, and no locale cookie that could override a content URL.
  localeDetection: false,
  localeCookie: false,
});

export type Locale = (typeof routing.locales)[number];
