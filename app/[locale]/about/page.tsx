import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/i18n/routing";
import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import AboutContent from "@/app/components/AboutContent";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "About" });
  const path = locale === routing.defaultLocale ? "/about" : `/${locale}/about`;

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    // The English and German versions are translations of each other, so each names both.
    alternates: {
      canonical: `${SITE_URL}${path}`,
      languages: { en: `${SITE_URL}/about`, de: `${SITE_URL}/de/about`, "x-default": `${SITE_URL}/about` },
    },
    // Its own share preview, not the homepage's.
    openGraph: {
      type: "website",
      url: `${SITE_URL}${path}`,
      siteName: "AIXIK",
      title: `${t("metaTitle")} | AIXIK`,
      description: t("metaDescription"),
      locale: locale === "de" ? "de_DE" : "en_EU",
      images: ["/opengraph-image"],
    },
  };
}

export default async function About({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <Nav />
      <AboutContent />
      <Footer />
    </main>
  );
}
