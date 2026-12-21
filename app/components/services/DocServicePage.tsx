import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { SERVICES, SERVICES_BASE, servicePath, type Service } from "@/data/services";
import { SERVICE_SECTIONS } from "@/data/service-sections";
import { USE_CASES, USE_CASES_BASE, siteUrl, useCasePath } from "@/data/use-cases";
import type { Cta, Item, PageDoc, Section } from "@/data/service-pages";
import { TrackedAnchor, TrackedLink, TrackedMail } from "../TrackedLink";
import { BOOKING_URL } from "@/lib/booking";
import HeroVisual from "./HeroVisual";
import Icon from "./Icon";
import { Band, Tile, Tool, type Tone } from "./parts";
import { SITE_URL } from "@/lib/site";

const EMAIL = "info@aixik.eu";

/**
 * A service page written as a document (data/service-pages). Every word on the page comes from
 * the document, in its order; this file only decides how each section looks. The hero visual,
 * tool logos, integration diagram and sample log come from the existing page design.
 */
export default async function DocServicePage({ service: s, doc, locale }: { service: Service; doc: PageDoc; locale: Locale }) {
  const t = await getTranslations("ServicePages");
  const design = SERVICE_SECTIONS[s.id];
  // The contact form reads ?service= and preselects the matching option.
  const contactHref = s.formOption ? `/?service=${s.formOption}#contact` : "/#contact";
  const offersId = doc.sections.find((x) => x.layout === "offers")?.id;
  const casesId = doc.sections.find((x) => x.layout === "cases")?.id;

  const url = siteUrl(locale, servicePath(locale, s));
  const plainH1 = doc.h1.replace(/\u00AD/g, "");
  const offers = doc.sections.find((x) => x.layout === "offers")?.groups ?? [];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: plainH1,
      serviceType: s.title[locale],
      description: doc.meta,
      url,
      areaServed: "Europe",
      provider: { "@type": "Organization", name: "AIXIK", url: SITE_URL },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: plainH1,
        itemListElement: offers.map((g) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: g.h3 } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: doc.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") } })),
    },
  ];

  /* ---------- small pieces ---------- */

  /** A button or link for one of the document's calls to action. */
  const button = (c: Cta, className: string, location: string, href?: string) => {
    if (c.to === "book")
      return (
        <TrackedAnchor key={c.label} href={BOOKING_URL} className={className} ctaType="booking" location={location} service={s.id}>
          {c.label}
        </TrackedAnchor>
      );
    if (c.to === "email")
      return (
        <TrackedMail key={c.label} href={`mailto:${EMAIL}`} className={className} ctaType="email" location={location} service={s.id}>
          {c.label}
        </TrackedMail>
      );
    if (c.to === "offers" || (c.to === "cases" && !href))
      return (
        <a key={c.label} href={`#${c.to === "offers" ? offersId : casesId}`} className={className}>
          {c.label}
        </a>
      );
    if (c.to === "cases")
      return (
        <Link key={c.label} href={href!} className={className}>
          {c.label}
        </Link>
      );
    return (
      <TrackedLink key={c.label} href={contactHref} className={className} ctaType="quote" location={location} service={s.id}>
        {c.label}
      </TrackedLink>
    );
  };

  const textLink = (c: Cta, location: string, href?: string) => button(c, "sv-textlink", location, href);

  const itemText = (it: Item) =>
    it.term ? (
      <>
        <b>{it.term}:</b> {it.text}
      </>
    ) : (
      it.text
    );

  const paras = (list: string[] | undefined, className = "sv-p") => list?.map((p) => <p key={p} className={className}>{p}</p>);

  const bullets = (list: Item[], ordered?: boolean) =>
    ordered ? (
      <ol className="sv-olist">
        {list.map((it, i) => (
          <li key={it.text}>
            <span aria-hidden="true">{i + 1}</span>
            <p>{itemText(it)}</p>
          </li>
        ))}
      </ol>
    ) : (
      <ul className="sv-bullets">
        {list.map((it) => (
          <li key={it.text}>
            <Icon name="check" size={16} stroke={2.2} className="sv-check" />
            <span>{itemText(it)}</span>
          </li>
        ))}
      </ul>
    );

  /** Closing text and button of a section, when it has them. */
  const foot = (x: Section, location: string) =>
    (x.after?.length || x.note || x.cta) && (
      <div className="sv-secfoot">
        {x.after?.map((p) => (
          <p key={p} className="sv-after">
            {p}
          </p>
        ))}
        {x.note && (
          <p className="sv-fineprint">
            <Icon name="info" size={16} />
            {x.note}
          </p>
        )}
        {x.cta && <div className="sv-secfoot-cta">{button(x.cta, "uc-btn sv-btn-blue", location, x.cta.to === "cases" ? USE_CASES_BASE[locale] : undefined)}</div>}
      </div>
    );

  const head = (x: Section, center = false) => (
    <div className={center ? "sv-center" : undefined}>
      <h2 className="sv-h2">{x.h2}</h2>
      {x.paras?.map((p) => (
        <p key={p} className="sv-lead">
          {p}
        </p>
      ))}
    </div>
  );

  const tools = () => (
    <div className="sv-toolstack">
      {design.tools.groups.map((g) => (
        <div key={g.name.en}>
          <h3 className="sv-h4">
            <Icon name={g.icon} size={18} /> {g.name[locale]}
          </h3>
          <div className="sv-tools">
            {g.tools.map((id) => (
              <Tool key={id} id={id} />
            ))}
          </div>
        </div>
      ))}
      <p className="sv-brandnote">{t("brandsNote")}</p>
    </div>
  );

  const log = () => (
    <figure className="sv-log" aria-label={`${t("example")}: ${design.control.log.title[locale]}`}>
      <div className="sv-log-head">
        <b>{design.control.log.title[locale]}</b>
        <span>{t("example")}</span>
      </div>
      {design.control.log.rows.map((r, i) => (
        <div className="sv-log-row" key={i}>
          <time>{r.time}</time>
          <span>{r.text[locale]}</span>
          <em className={`sv-st sv-st-${r.status}`}>{r.label[locale]}</em>
        </div>
      ))}
    </figure>
  );

  const hub = () => (
    <div className="sv-hub">
      <svg className="sv-hub-lines" viewBox="0 0 600 480" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" strokeWidth="1.5" strokeDasharray="5 6">
          <path d="M300 240 C 240 240, 230 90, 170 90" />
          <path d="M300 240 C 360 240, 370 90, 430 90" />
          <path d="M300 240 C 240 240, 230 390, 170 390" />
          <path d="M300 240 C 360 240, 370 390, 430 390" />
        </g>
      </svg>
      <div className="sv-hub-core" aria-hidden="true">
        <span>
          AIXIK<i />
        </span>
      </div>
      {design.tools.groups.map((g, i) => (
        <div key={g.name.en} className={`sv-hub-sat sv-hub-s${i + 1}`}>
          <p className="sv-h4">
            <Icon name={g.icon} size={18} /> {g.name[locale]}
          </p>
          <div className="sv-tools">
            {g.tools.map((id) => (
              <Tool key={id} id={id} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  /* ---------- the section layouts ---------- */

  const render = (x: Section, tone: Tone, n: number) => {
    const location = `service_s${n + 1}`;
    const groups = x.groups ?? [];

    if (x.layout === "compare")
      return (
        <Band tone={tone} key={x.h2}>
          <div className="sv-split">
            <div>
              <h2 className="sv-h2">{x.h2}</h2>
              {paras(x.paras, "sv-lead")}
            </div>
            <div className={`sv-compare${groups.length === 1 ? " sv-compare-one" : ""}`}>
              {groups.map((g, i) => (
                <div key={g.h3}>
                  <h3 className={`sv-h4${i > 0 || groups.length === 1 ? " sv-accent" : ""}`}>
                    {g.icon && <Icon name={g.icon} size={19} />} {g.h3}
                  </h3>
                  {g.list && (
                    <ul>
                      {g.list.map((it) => (
                        <li key={it.text}>
                          <Icon name={i === 0 && groups.length > 1 ? "x" : "check"} size={16} stroke={2.2} className={i === 0 && groups.length > 1 ? "sv-x" : "sv-check"} />
                          <span>{itemText(it)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {paras(g.paras, "sv-panel-p")}
                </div>
              ))}
            </div>
          </div>
          {foot(x, location)}
        </Band>
      );

    if (x.layout === "offers")
      return (
        <Band tone={tone} key={x.h2}>
          <div id={x.id} className="sv-anchor" />
          {head(x)}
          <ul className="sv-offerlist">
            {groups.map((g) => (
              <li key={g.h3}>
                <div className="sv-offer-head">
                  {g.icon && <Tile icon={g.icon} size={24} />}
                  <h3 className="sv-h3">{g.h3}</h3>
                </div>
                <div className="sv-offer-body">
                  {paras(g.paras)}
                  {g.listIntro && <p className="sv-listintro">{g.listIntro}</p>}
                  {g.list && bullets(g.list, g.ordered)}
                  {paras(g.after)}
                  {g.cta && textLink(g.cta, location)}
                </div>
              </li>
            ))}
          </ul>
          {foot(x, location)}
        </Band>
      );

    if (x.layout === "steps")
      return (
        <Band tone={tone} key={x.h2}>
          <div className="sv-split">
            <div className="sv-sticky">
              <h2 className="sv-h2">{x.h2}</h2>
              {paras(x.paras, "sv-lead")}
            </div>
            <ol className="sv-vsteps">
              {groups.map((g, i) => (
                <li key={g.h3}>
                  <span className="sv-vnode" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="sv-h3">
                      <span className="sr-only">
                        {t("stepLabel")} {i + 1}:{" "}
                      </span>
                      {g.h3.replace(/^(Schritt|Step) \d+:\s*/, "")}
                    </h3>
                    {paras(g.paras)}
                  </div>
                </li>
              ))}
            </ol>
          </div>
          {foot(x, location)}
        </Band>
      );

    if (x.layout === "cases")
      return (
        <Band tone={tone} key={x.h2}>
          <div id={x.id} className="sv-anchor" />
          {head(x)}
          <ul className="sv-casegrid" style={{ "--n": groups.length } as React.CSSProperties}>
            {groups.map((g) => {
              const u = g.useCase ? USE_CASES.find((c) => c.id === g.useCase) : undefined;
              const href = u ? useCasePath(locale, u) : USE_CASES_BASE[locale];
              return (
                <li key={g.h3} className="sv-case">
                  {u ? (
                    <Link href={href} className="sv-case-img" tabIndex={-1} aria-hidden="true">
                      <Image src={u.video.posterWebp} alt="" fill sizes="(max-width: 900px) 100vw, 380px" />
                      <span className="sv-badge">{t("concept")}</span>
                    </Link>
                  ) : (
                    <div className="sv-case-img sv-case-icon" aria-hidden="true">
                      {g.icon && <Tile icon={g.icon} size={26} />}
                    </div>
                  )}
                  <div className="sv-case-body">
                    <h3 className="sv-h3">{g.h3}</h3>
                    {paras(g.paras)}
                    {g.cta && textLink(g.cta, location, href)}
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="sv-brandnote">{t("conceptNote")}</p>
          {foot(x, location)}
        </Band>
      );

    if (x.layout === "benefits")
      return (
        <Band tone={tone} key={x.h2}>
          {head(x)}
          <ul className="sv-benefitgrid">
            {(x.list ?? []).map((it) => (
              <li key={it.text}>
                <Tile icon="check" size={20} />
                <div>
                  <h3 className="sv-h4">{it.term}</h3>
                  <p className="sv-p">{it.text}</p>
                </div>
              </li>
            ))}
          </ul>
          {foot(x, location)}
        </Band>
      );

    if (x.layout === "prose") {
      const side =
        groups.length > 0 ? (
          <ul className="sv-rows">
            {groups.map((g) => (
              <li key={g.h3}>
                {g.icon && <Tile icon={g.icon} size={20} />}
                <div>
                  <h3 className="sv-h4">{g.h3}</h3>
                  {paras(g.paras)}
                </div>
              </li>
            ))}
          </ul>
        ) : x.visual === "tools" ? (
          tools()
        ) : x.visual === "log" ? (
          log()
        ) : (
          <div className="sv-prose">{paras(x.paras, "sv-lead")}</div>
        );
      const textInSide = groups.length === 0 && !x.visual;
      return (
        <Band tone={tone} key={x.h2}>
          <div className={`sv-split${groups.length === 0 && x.visual ? " sv-split-center" : ""}`}>
            <div>
              <h2 className="sv-h2">{x.h2}</h2>
              {!textInSide && paras(x.paras, "sv-lead")}
              {groups.length > 0 && x.visual === "log" && <div className="mt-10">{log()}</div>}
            </div>
            {side}
          </div>
          {foot(x, location)}
        </Band>
      );
    }

    // cards
    const cols = groups.length === 4 || groups.length === 2 ? 2 : 3;
    return (
      <Band tone={tone} key={x.h2}>
        {x.visual === "hub" ? (
          <div className="sv-split sv-split-center">
            {head(x)}
            {hub()}
          </div>
        ) : x.visual === "tools" ? (
          <div className="sv-split sv-split-center">
            {head(x)}
            {tools()}
          </div>
        ) : (
          head(x)
        )}
        <ul className="sv-cardgrid" style={{ "--n": cols } as React.CSSProperties}>
          {groups.map((g) => (
            <li key={g.h3}>
              {g.icon && <Tile icon={g.icon} />}
              <h3 className="sv-h3">{g.h3}</h3>
              {paras(g.paras)}
            </li>
          ))}
        </ul>
        {foot(x, location)}
      </Band>
    );
  };

  const bands = doc.sections.map((x, i) => render(x, i % 2 === 0 ? "light" : "dark", i));
  const faqTone: Tone = doc.sections.length % 2 === 0 ? "light" : "dark";
  const moreTone: Tone = faqTone === "light" ? "dark" : "light";

  return (
    <article className="sv-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* Hero */}
      <section data-theme="dark" className="sv-hero">
        <div className="max-w-6xl mx-auto px-6">
          <Link href={SERVICES_BASE[locale]} className="sv-back">
            <Icon name="arrow-left" size={16} /> {t("back")}
          </Link>
          <div className="sv-hero-grid">
            <div>
              <h1 className="sv-h1">{doc.h1}</h1>
              <p className="sv-hero-sub">{doc.hero.subtitle}</p>
              {doc.hero.paras.map((p) => (
                <p key={p} className="sv-hero-lead">
                  {p}
                </p>
              ))}
              <div className="sv-ctas">
                {button(doc.hero.primary, "uc-btn uc-btn-primary", "service_hero")}
                {doc.hero.secondary && button(doc.hero.secondary, "uc-btn uc-btn-ghost", "service_hero")}
              </div>
            </div>
            <HeroVisual id={s.id} locale={locale} />
          </div>
          {doc.hero.benefits && (
            <div className="sv-trust-wrap">
              {doc.hero.benefitsIntro && <p className="sv-trust-intro">{doc.hero.benefitsIntro}</p>}
              <ul className="sv-trust sv-trust-doc">
                {doc.hero.benefits.map((b) => (
                  <li key={b.text}>
                    <Icon name="check" size={20} stroke={2} />
                    <span>
                      <b>{b.term}</b>
                      {b.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {bands}

      {/* Questions */}
      <Band tone={faqTone}>
        <div className="sv-split">
          <div>
            <h2 className="sv-h2">{doc.faq.h2}</h2>
          </div>
          <div className="sv-faq">
            {doc.faq.items.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <Icon name="plus" size={20} />
                </summary>
                {f.a.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </details>
            ))}
          </div>
        </div>
      </Band>

      {/* Other services */}
      <Band tone={moreTone} className="sv-more">
        <nav aria-label={t("others")}>
          <h2 className="sv-h3">{t("others")}</h2>
          <ul className="sv-others">
            {SERVICES.filter((other) => other.id !== s.id).map((other) => (
              <li key={other.id}>
                <Link href={servicePath(locale, other)} className="sv-other">
                  {other.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Band>

      {/* Closing call to action */}
      <section data-theme="dark" className="sv-cta">
        <div className="max-w-6xl mx-auto px-6 sv-cta-grid">
          <div>
            <h2 className="sv-h2">{doc.closing.h2}</h2>
            <div className="sv-ctas">
              {button(doc.closing.primary, "uc-btn sv-btn-white", "service_bottom")}
              {doc.closing.secondary && button(doc.closing.secondary, "uc-btn sv-btn-outline", "service_bottom")}
            </div>
            {doc.closing.tagline && <p className="sv-tagline">{doc.closing.tagline}</p>}
          </div>
          <div className="sv-cta-text">
            {doc.closing.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
