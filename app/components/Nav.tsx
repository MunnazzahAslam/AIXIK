"use client";
import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import NextLink from "next/link";
import { routing, type Locale } from "@/i18n/routing";
import { USE_CASES_BASE } from "@/data/use-cases";
import { SERVICES_BASE, pathInLocale } from "@/data/service-paths";
import AIXIKLogo from "./AIXIKLogo";
import { track } from "@/lib/track";

type NavTheme = "hero-dark" | "dark" | "light";

export default function Nav() {
  const t = useTranslations("Nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const otherLocale: Locale = locale === "en" ? "de" : "en";
  // Use-case and service pages have different addresses per language, so the switch maps
  // the path rather than reusing it.
  const otherLocalePath = pathInLocale(pathname, locale, otherLocale);
  // The switch links straight to the other language's final address (no /en/… prefix that
  // only redirects), so it never passes through a redirect or sets a language preference.
  const otherLocaleHref =
    otherLocale === routing.defaultLocale ? otherLocalePath : `/${otherLocale}${otherLocalePath === "/" ? "" : otherLocalePath}`;

  const links = [
    [t("services"), SERVICES_BASE[locale]],
    [t("useCases"), USE_CASES_BASE[locale]],
    [t("blog"), "/blog"],
    [t("process"), "/#process"],
    [t("about"), "/about"],
    [t("contact"), "/#contact"],
  ] as const;

  const [open, setOpen] = useState(false);
  const [navTheme, setNavTheme] = useState<NavTheme>("hero-dark");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-theme]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Hero section always forces hero-dark regardless of intersection ratio
          if (entry.target.id === "hero" && entry.isIntersecting) {
            setNavTheme("hero-dark");
            return;
          }

          if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
            const theme = (entry.target as HTMLElement).dataset.theme;
            setNavTheme(theme === "light" ? "light" : "dark");
          }
        });
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const isLight = navTheme === "light";

  // hero-dark: black bg, white text, invisible border (same as bg)
  // dark:      black bg, white text, dark border
  // light:     white bg, black text, light border
  const bgColor = isLight ? "var(--nav-bg-on-light)" : "var(--nav-bg-on-dark)";
  const textColor = isLight ? "var(--nav-text-on-light)" : "var(--nav-text-on-dark)";
  const mutedColor = isLight ? "var(--section-light-muted)" : "var(--section-dark-muted)";
  const borderColor =
    navTheme === "hero-dark"
      ? "var(--nav-bg-on-dark)"
      : navTheme === "dark"
      ? "var(--nav-border-on-dark)"
      : "var(--nav-border-on-light)";

  const scrollToContact = () => {
    track("cta_click", { cta_type: "quote", cta_location: "nav" });
    const contact = document.getElementById("contact");
    // Only the home page has the contact form; from any other page, go there.
    if (contact) contact.scrollIntoView({ behavior: "smooth" });
    else router.push("/#contact");
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center px-8 md:px-14"
        style={{
          backgroundColor: bgColor,
          borderBottom: `1px solid ${borderColor}`,
          transition: "background-color 300ms ease, border-color 300ms ease",
        }}
        aria-label={t("mainNav")}
      >
          {/* Logo — far left */}
          <Link href="/" className="flex items-center shrink-0">
            <AIXIKLogo size="md" variant={isLight ? "light" : "dark"} />
          </Link>

          {/* Desktop nav links — centered within the space between the logo
              and the right-side group (not the full nav width). Using
              flex-1 + justify-center here instead of absolute positioning
              means this block actually participates in the nav's layout,
              so it can never overlap its siblings even as the right-side
              group's width changes (e.g. the language switch link). */}
          <div
            className="hidden lg:flex items-center justify-center gap-8 xl:gap-10 flex-1 min-w-0"
            role="list"
          >
            {links.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                role="listitem"
                className="font-body font-medium text-[15px] transition-opacity duration-200"
                style={{ color: textColor, opacity: 0.5 }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.5"; }}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA + language switch — far right */}
          <div className="hidden lg:flex items-center gap-5 ml-auto shrink-0">
            <LanguageSwitch
              locale={locale}
              otherHref={otherLocaleHref}
              label={t("language")}
              color={textColor}
              className="text-[13px]"
            />
            <button
              onClick={scrollToContact}
              className="font-body font-bold text-[13px] px-6 py-[10px] transition-colors duration-200"
              style={{
                backgroundColor: isLight ? "var(--nav-bg-on-dark)" : "var(--nav-bg-on-light)",
                color: isLight ? "var(--nav-text-on-dark)" : "var(--nav-text-on-light)",
                letterSpacing: "0.02em",
              }}
            >
              {t("getQuote")}
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-[5px] cursor-pointer p-2 ml-auto"
            onClick={() => setOpen(!open)}
            aria-label={open ? t("closeMenu") : t("openMenu")}
            aria-expanded={open}
          >
            <span
              className="block w-6 h-0.5 transition-transform duration-200 origin-center"
              style={{ backgroundColor: textColor, transform: open ? "rotate(45deg) translateY(7px)" : "none" }}
            />
            <span
              className="block w-6 h-0.5 transition-opacity duration-200"
              style={{ backgroundColor: textColor, opacity: open ? 0 : 1 }}
            />
            <span
              className="block w-6 h-0.5 transition-transform duration-200 origin-center"
              style={{ backgroundColor: textColor, transform: open ? "rotate(-45deg) translateY(-7px)" : "none" }}
            />
          </button>
      </nav>

      {/* Mobile full-screen overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10"
          style={{ backgroundColor: "var(--section-dark)" }}
          role="dialog"
          aria-label={t("mobileNav")}
        >
          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="font-heading text-4xl font-bold transition-colors duration-200"
              style={{ color: "var(--section-dark-text)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--section-dark-muted)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--section-dark-text)";
              }}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <LanguageSwitch
            locale={locale}
            otherHref={otherLocaleHref}
            label={t("language")}
            color="var(--section-dark-text)"
            className="text-sm"
            onNavigate={() => setOpen(false)}
          />
          <button
            className="mt-4 font-body text-sm font-semibold px-8 py-4"
            style={{
              backgroundColor: "var(--section-light)",
              color: "var(--section-light-text)",
            }}
            onClick={() => {
              setOpen(false);
              scrollToContact();
            }}
          >
            {t("getQuote")}
          </button>
        </div>
      )}
    </>
  );
}

/**
 * Both languages, always in the same order (EN | DE). The current one is highlighted and is
 * not a link; the other links straight to the same page in that language.
 */
function LanguageSwitch({
  locale,
  otherHref,
  label,
  color,
  className = "",
  onNavigate,
}: {
  locale: Locale;
  otherHref: string;
  label: string;
  color: string;
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <div role="group" aria-label={label} className={`flex items-center gap-2 font-body ${className}`} style={{ color }}>
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && (
            <span aria-hidden="true" style={{ opacity: 0.35 }}>
              |
            </span>
          )}
          {l === locale ? (
            <span
              aria-current="true"
              lang={l}
              className="font-bold underline underline-offset-[6px] decoration-2"
              style={{ textDecorationColor: "#2563EB" }}
            >
              {l.toUpperCase()}
            </span>
          ) : (
            <NextLink
              href={otherHref}
              hrefLang={l}
              lang={l}
              onClick={onNavigate}
              className="font-medium opacity-60 hover:opacity-100 transition-opacity duration-200"
            >
              {l.toUpperCase()}
            </NextLink>
          )}
        </span>
      ))}
    </div>
  );
}
