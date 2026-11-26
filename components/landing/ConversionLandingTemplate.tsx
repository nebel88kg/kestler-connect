import Link from "next/link";
import type { LandingPage, LandingPageProofReference, LandingPageTextSection } from "@/content/types";
import { Accordion } from "@/components/ui/Accordion";
import { BenefitIcon } from "@/components/ui/BenefitIcon";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LeadMiniForm } from "@/components/ui/LeadMiniForm";
import { MoreDetails } from "@/components/ui/MoreDetails";
import { ReviewBadge } from "@/components/ui/ReviewBadge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";
import { FounderPhoto } from "@/components/landing/FounderPhoto";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { createBreadcrumbsFromPath, createFaqSchema } from "@/lib/seo";
import { renderInline } from "@/lib/inlineMarkdown";
import { siteConfig } from "@/lib/navigation";
import { cityServiceLabel, getSiblingCityServiceLinks } from "@/content/locations";
import { googleBusiness } from "@/lib/googleBusiness";
import { raffelbergLogo } from "@/lib/clientLogos";
import { getTestimonialAttribution, raffelbergTestimonial } from "@/content/testimonials";

/** Einheitlicher Budget-Hinweis – bewusst ohne Zahlen, Preise oder Laufzeiten. */
/** Feste Tailwind-Klassen für die Ablauf-Spalten (dynamische Klassennamen würden nicht generiert). */
const PROCESS_COLS: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

const BUDGET_NOTE =
  "Budget und Betreuung richten sich nach Ziel, Branche und Umfang – im kostenlosen Strategiegespräch bekommen Sie eine ehrliche Budgetorientierung.";

const conversionLinks = [
  { title: "Google Ads", href: "/leistungen/google-ads" },
  { title: "Meta Ads", href: "/leistungen/meta-ads" },
  { title: "Social Media", href: "/leistungen/social-media" },
  { title: "SEO / Local SEO", href: "/leistungen/seo" },
  { title: "Webseiten", href: "/leistungen/webseiten" },
];

function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-0.5 text-accent-dark" aria-hidden="true">
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ContentBlock({ section }: { section: LandingPageTextSection }) {
  const points = section.points ?? [];
  return (
    <MoreDetails summary={section.title}>
      <div className="space-y-3">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="leading-relaxed">
            {renderInline(paragraph)}
          </p>
        ))}
      </div>
      {points.length > 0 && <CheckList items={points} className="mt-4 grid gap-2 sm:grid-cols-2" />}
    </MoreDetails>
  );
}

function ProblemList({ points }: { points: string[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {points.map((point) => (
        <li key={point} className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
          <span className="mt-0.5 text-red-600" aria-hidden="true">
            ✕
          </span>
          <span className="text-gray-700">{point}</span>
        </li>
      ))}
    </ul>
  );
}

/** Offene Frage-Antwort-Liste (kein Accordion); steht vollständig im HTML und entspricht dem FAQ-Schema. */
function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <dl className="space-y-6">
      {items.map((item) => (
        <div key={item.question}>
          <dt className="font-bold text-anthracite">{item.question}</dt>
          <dd className="mt-1 leading-relaxed text-gray-700">{renderInline(item.answer)}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Schlanke Conversion-Landingpage für bezahlten Suchverkehr.
 *
 * heroLayout "form" (Standard, Google Ads / Meta Ads): Hero mit CTA + Mini-Formular, Angebot, Proof,
 *   Budget-Hinweis, FAQ, Abschluss-Formular.
 * heroLayout "proof" (Social Media, SEO): Hero mit CTA + Jascha-Foto + Kundenzitat (kein Formular),
 *   direkt danach der Angebots-Block MIT dem einzigen Formular, danach kurze Inhalte.
 * openSections: kurze sichtbare Textabschnitte und offene FAQ statt Aufklapper.
 *
 * In allen Varianten: nur reale Inhalte, keine Preise/Laufzeiten, weiterführende Links nur ganz unten.
 */
export function ConversionLandingTemplate({ page }: { page: LandingPage }) {
  const c = page.conversion;
  if (!c) return null;

  const proofLayout = c.heroLayout === "proof";
  const openSections = Boolean(c.openSections);
  const tel = siteConfig.phone.replace(/\s/g, "");
  const waHref = `https://wa.me/${siteConfig.whatsapp}`;
  const faqSchema = createFaqSchema(page.faq);
  const siblingCities = c.hideCityCluster ? [] : getSiblingCityServiceLinks(page.category, page.slug);
  const reviews = googleBusiness.reviewPreviews.filter((review) => c.proof.reviewAuthors.includes(review.author));
  const attribution = getTestimonialAttribution(raffelbergTestimonial);
  const attributionText = `${attribution.primary}${attribution.secondary ? `, ${attribution.secondary}` : ""}`;
  // Proof-Referenz: pro Seite wählbar (proof.reference). Ohne Angabe bleibt – wie bisher –
  // Golfclub Raffelberg mit referenceFacts/referenceQuote (bestehende Orts- und Hub-Seiten).
  const reference: LandingPageProofReference | null =
    c.proof.reference ??
    (c.proof.referenceQuote
      ? {
          name: "Golfclub Raffelberg",
          label: "Referenz",
          logo: raffelbergLogo,
          facts: c.proof.referenceFacts ?? [],
          quote: c.proof.referenceQuote,
          quoteAttribution: attributionText,
          href: "/referenzen/golfclub-raffelberg",
          hrefLabel: "Referenz Golfclub Raffelberg",
        }
      : null);
  const extraSections = page.extraSections ?? [];
  const contentBlocks = (proofLayout
    ? [page.intro, page.audience, page.serviceArea, ...extraSections]
    : [page.intro, page.audience, page.serviceArea, ...extraSections, page.results]
  ).filter((section): section is LandingPageTextSection => Boolean(section));
  const otherLinks = conversionLinks.filter((link) => link.href !== page.path);
  const linkClass = "font-semibold text-white underline underline-offset-2";

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* 1. Above the fold: H1, Subline, CTA + (Mini-Formular ODER Foto/Zitat) */}
      <section className="page-hero bg-navy">
        <div className="container-custom">
          {page.path.split("/").filter(Boolean).length >= 3 && (
            <Breadcrumbs items={createBreadcrumbsFromPath(page.path)} variant="dark" />
          )}
          <div
            className={`grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 ${proofLayout ? "items-center" : "items-start"}`}
          >
            <div>
              <h1 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-5xl">
                {page.hero.headline}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-gray-200 sm:mt-6 sm:text-lg lg:text-xl">
                {page.hero.subheadline}
              </p>
              {!proofLayout && (
                <ul className="mt-6 hidden space-y-2 text-base text-gray-100 sm:block">
                  {c.heroPoints.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 text-accent" aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-6 sm:mt-8">
                <Button href={proofLayout ? "#kontakt" : "#anfrage"} size="lg" className="text-center">
                  {c.ctaLabel}
                </Button>
              </div>
              <p className="mt-4 text-sm text-gray-200">
                Kostenlos &amp; unverbindlich ·{" "}
                <TrackedContactLink kind="phone" href={`tel:${tel}`} placement="landing_hero" className={linkClass}>
                  {siteConfig.phone}
                </TrackedContactLink>{" "}
                ·{" "}
                <TrackedContactLink kind="whatsapp" href={waHref} placement="landing_hero" className={linkClass}>
                  WhatsApp
                </TrackedContactLink>
              </p>
              <div className="mt-4 hidden sm:block">
                <ReviewBadge tone="dark" />
              </div>
            </div>

            {proofLayout ? (
              <div className="rounded-2xl bg-white p-5 shadow-xl sm:p-6">
                <div className="flex items-center gap-4 lg:block">
                  <FounderPhoto variant="hero" priority />
                  <div className="lg:mt-4">
                    <p className="font-bold text-anthracite">Jascha Kestler</p>
                    <p className="text-sm text-gray-600">Gründer, Kestler Connect – Ihr fester Ansprechpartner</p>
                  </div>
                </div>
                {reference?.quote && (
                  <figure className="mt-4 border-t border-gray-100 pt-4">
                    <blockquote className="text-sm leading-relaxed text-gray-800 sm:text-base">
                      „{reference.quote}“
                    </blockquote>
                    {reference.quoteAttribution && (
                      <figcaption className="mt-2 text-xs text-gray-600">
                        Auszug aus der Kundenstimme – {reference.quoteAttribution}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            ) : (
              <div id="anfrage" className="scroll-mt-24 rounded-2xl bg-white p-5 shadow-xl sm:p-6">
                <h2 className="text-xl font-bold text-anthracite">{c.formTitle}</h2>
                <p className="mb-4 mt-1 text-sm text-gray-600">Nur drei Angaben – wir melden uns zeitnah.</p>
                <LeadMiniForm
                  source={`${page.slug}-hero`}
                  submitLabel={c.ctaLabel}
                  offer={c.offer.title}
                  topicPlaceholder={c.formTopicPlaceholder}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. (proof) Angebots-Block mit dem einzigen Formular, direkt nach dem Hero */}
      {proofLayout && (
        <section id="kontakt" className="section-padding scroll-mt-16">
          <div className="container-custom">
            <ScrollReveal>
              <div className="rounded-3xl border border-accent/30 bg-accent-light/40 p-5 sm:p-8 lg:p-10">
                <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.15em] text-accent-dark">
                      Ihr nächster Schritt
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-anthracite lg:text-3xl">{c.offer.title}</h2>
                    <p className="mt-3 text-gray-700">{c.offer.intro}</p>
                    <CheckList items={c.offer.items} className="mt-5 space-y-2 text-gray-800" />
                    <p className="mt-5 font-semibold text-anthracite">{c.offer.closing}</p>
                    <p className="mt-3 text-sm text-gray-700">{BUDGET_NOTE}</p>
                    <p className="mt-4 text-sm text-gray-700">
                      Lieber direkt?{" "}
                      <TrackedContactLink
                        kind="phone"
                        href={`tel:${tel}`}
                        placement="landing_offer"
                        className="font-semibold text-anthracite underline underline-offset-2"
                      >
                        {siteConfig.phone}
                      </TrackedContactLink>{" "}
                      oder{" "}
                      <TrackedContactLink
                        kind="whatsapp"
                        href={waHref}
                        placement="landing_offer"
                        className="font-semibold text-anthracite underline underline-offset-2"
                      >
                        WhatsApp
                      </TrackedContactLink>
                      .
                    </p>
                  </div>
                  {/* Einziges Formular der Seite. */}
                  <div id="anfrage" className="scroll-mt-20 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
                    <h3 className="text-xl font-bold text-anthracite">{c.formTitle}</h3>
                    <p className="mb-4 mt-1 text-sm text-gray-600">Nur drei Angaben – wir melden uns zeitnah.</p>
                    <LeadMiniForm
                      source={`${page.slug}-kontakt`}
                      submitLabel={c.ctaLabel}
                      offer={c.offer.title}
                      topicPlaceholder={c.formTopicPlaceholder}
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* 5./6. Angebot (Variante "form") */}
      {!proofLayout && (
        <section className="section-padding">
          <div className="container-custom">
            <ScrollReveal>
              <div className="rounded-3xl border border-accent/30 bg-accent-light/40 p-6 sm:p-10 lg:p-12">
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-accent-dark">Ihr nächster Schritt</p>
                <h2 className="mt-2 text-2xl font-bold text-anthracite lg:text-4xl">{c.offer.title}</h2>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-700">{c.offer.intro}</p>
                <CheckList items={c.offer.items} className="mt-6 grid gap-3 text-gray-800 md:grid-cols-2" />
                <p className="mt-6 text-lg font-semibold text-anthracite">{c.offer.closing}</p>
                <div className="mt-6">
                  <Button href="#kontakt" size="lg" className="text-center">
                    {c.ctaLabel}
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {c.showProblemsInline && (
        <section className={`section-padding ${proofLayout ? "" : "bg-gray-50"}`}>
          <div className="container-custom">
            <ScrollReveal>
              <h2 className="mb-8 text-2xl font-bold text-anthracite lg:text-4xl">{page.problem.title}</h2>
              <ProblemList points={page.problem.points} />
            </ScrollReveal>
          </div>
        </section>
      )}

      {c.scope && (
        <section className={`section-padding ${proofLayout ? "bg-gray-50" : c.showProblemsInline ? "" : "bg-gray-50"}`}>
          <div className="container-custom">
            <ScrollReveal>
              <h2 className="text-2xl font-bold text-anthracite lg:text-4xl">{c.scope.title}</h2>
              {c.scope.intro && (
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-700">{c.scope.intro}</p>
              )}
              <CheckList items={c.scope.items} className="mt-8 grid gap-4 text-gray-800 md:grid-cols-2" />
              <div className="mt-8">
                <Button href="#kontakt" size="lg" className="text-center">
                  {c.ctaLabel}
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Kurze, offene Textabschnitte (kein Aufklapper) */}
      {openSections && (
        <section className={`section-padding ${c.scope || !proofLayout ? "" : "bg-gray-50"}`}>
          <div className="container-custom max-w-4xl">
            <ScrollReveal>
              {page.intro && (
                <div>
                  <h2 className="text-2xl font-bold text-anthracite lg:text-3xl">{page.intro.title}</h2>
                  <div className="mt-4 space-y-3 text-lg leading-relaxed text-gray-700">
                    {page.intro.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 48)}>{renderInline(paragraph)}</p>
                    ))}
                  </div>
                </div>
              )}
              {page.audience && (
                <div className="mt-10">
                  <h2 className="text-2xl font-bold text-anthracite lg:text-3xl">{page.audience.title}</h2>
                  {page.audience.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)} className="mt-4 text-lg leading-relaxed text-gray-700">
                      {renderInline(paragraph)}
                    </p>
                  ))}
                  {page.audience.points && page.audience.points.length > 0 && (
                    <CheckList items={page.audience.points} className="mt-4 grid gap-2 text-gray-800 sm:grid-cols-2" />
                  )}
                </div>
              )}
              {page.serviceArea && (
                <div className="mt-10">
                  <h2 className="text-xl font-bold text-anthracite lg:text-2xl">{page.serviceArea.title}</h2>
                  {page.serviceArea.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)} className="mt-3 leading-relaxed text-gray-700">
                      {renderInline(paragraph)}
                    </p>
                  ))}
                </div>
              )}
              {extraSections.map((section) => (
                <div key={section.title} className="mt-10">
                  <h2 className="text-2xl font-bold text-anthracite lg:text-3xl">{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)} className="mt-4 text-lg leading-relaxed text-gray-700">
                      {renderInline(paragraph)}
                    </p>
                  ))}
                  {section.points && section.points.length > 0 && (
                    <CheckList items={section.points} className="mt-4 grid gap-2 text-gray-800 sm:grid-cols-2" />
                  )}
                </div>
              ))}
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Vorteile + Proof-Block (nur Variante "form"; bei "proof" steht der Proof im Hero) */}
      {!proofLayout && (
        <>
          <section className={`section-padding ${openSections ? "bg-gray-50" : ""}`}>
            <div className="container-custom">
              <ScrollReveal>
                <h2 className="mb-10 text-center text-2xl font-bold text-anthracite lg:text-4xl">Ihre Vorteile</h2>
              </ScrollReveal>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {page.benefits.map((benefit, i) => (
                  <ScrollReveal key={benefit.title} delay={i * 0.05}>
                    <Card hover={false} className="h-full">
                      <BenefitIcon icon={benefit.icon} />
                      <h3 className="mt-4 text-lg font-bold text-anthracite">{benefit.title}</h3>
                      <p className="mt-2 text-gray-600">{benefit.description}</p>
                    </Card>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Proof: echte Referenz (pro Seite wählbar), echte Google-Bewertungen, Jascha-Foto */}
          <section className={`section-padding ${openSections ? "" : "bg-gray-50"}`}>
            <div className="container-custom">
              <ScrollReveal>
                <h2 className="text-center text-2xl font-bold text-anthracite lg:text-4xl">{c.proof.title}</h2>
              </ScrollReveal>
              <div className={`mt-10 grid gap-6 ${reference ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
                {reference && (
                  <Card hover={false} className="lg:col-span-2">
                    <div className="flex items-center gap-4">
                      {reference.logo && (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white p-1">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={reference.logo.src}
                            alt={reference.logo.alt}
                            width={56}
                            height={56}
                            className="max-h-full w-auto max-w-full object-contain"
                          />
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-accent-dark">
                          {reference.label ?? "Referenz"}
                        </p>
                        <h3 className="text-xl font-bold text-anthracite">{reference.name}</h3>
                      </div>
                    </div>
                    {reference.facts.length > 0 && (
                      <CheckList items={reference.facts} className="mt-5 space-y-2 text-gray-700" />
                    )}
                    {reference.quote && (
                      <figure className="mt-6 rounded-xl bg-gray-50 p-5">
                        <blockquote className="leading-relaxed text-gray-800">„{reference.quote}“</blockquote>
                        {reference.quoteAttribution && (
                          <figcaption className="mt-3 text-sm text-gray-600">
                            Auszug aus der Kundenstimme – {reference.quoteAttribution}
                          </figcaption>
                        )}
                      </figure>
                    )}
                  </Card>
                )}

                <div className={reference ? "space-y-6" : "contents"}>
                  <Card hover={false}>
                    <div className="flex items-center gap-4">
                      <FounderPhoto variant="circle" />
                      <div>
                        <p className="font-bold text-anthracite">Jascha Kestler</p>
                        <p className="text-sm text-gray-600">Gründer, Kestler Connect</p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-gray-700">
                      Ihr fester Ansprechpartner: Im Strategiegespräch sprechen Sie direkt mit mir – ohne Umweg über anonyme
                      Agenturprozesse.
                    </p>
                  </Card>

                  <Card hover={false}>
                    <ReviewBadge />
                    {reviews.map((review) => (
                      <figure key={review.author} className="mt-4">
                        <blockquote className="text-sm leading-relaxed text-gray-800">„{review.text}“</blockquote>
                        <figcaption className="mt-2 text-xs text-gray-600">
                          {review.author} · {review.rating} von 5 Sternen · Google-Bewertung, laut Kundenaussage
                        </figcaption>
                      </figure>
                    ))}
                  </Card>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Ablauf */}
      <section className={`section-padding ${proofLayout && openSections && c.scope ? "" : ""}`}>
        <div className="container-custom">
          <ScrollReveal>
            <h2 className="mb-10 text-center text-2xl font-bold text-anthracite lg:text-4xl">
              Ablauf der Zusammenarbeit
            </h2>
          </ScrollReveal>
          <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${PROCESS_COLS[page.process.length] ?? "lg:grid-cols-5"}`}>
            {page.process.map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 0.08}>
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-xl font-bold text-navy">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-anthracite">{step.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Budget-Hinweis – keine Preise, keine Laufzeiten (bei "proof" im Angebots-Block) */}
      {!proofLayout && (
        <section className="pb-12 sm:pb-16 lg:pb-20">
          <div className="container-custom">
            <ScrollReveal>
              <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <h2 className="text-xl font-bold text-anthracite lg:text-2xl">Budget &amp; Betreuung</h2>
                <p className="mt-3 max-w-3xl text-lg leading-relaxed text-gray-700">{BUDGET_NOTE}</p>
                <div className="mt-5">
                  <Button href="#kontakt" size="md" className="text-center">
                    {c.ctaLabel}
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* FAQ (und – nur ohne openSections – Aufklapper mit Langtexten) */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl">
          {!openSections && (
            <ScrollReveal>
              <h2 className="mb-8 text-2xl font-bold text-anthracite lg:text-4xl">Mehr erfahren</h2>
              <div className="space-y-3">
                {contentBlocks.map((section) => (
                  <ContentBlock key={section.title} section={section} />
                ))}
                {!c.showProblemsInline && (
                  <MoreDetails summary={page.problem.title}>
                    <ProblemList points={page.problem.points} />
                  </MoreDetails>
                )}
              </div>
            </ScrollReveal>
          )}

          <ScrollReveal className={openSections ? "" : "mt-16"}>
            <h2 className="mb-8 text-2xl font-bold text-anthracite lg:text-4xl">Häufige Fragen</h2>
            {openSections ? <FaqList items={page.faq} /> : <Accordion items={page.faq} />}
          </ScrollReveal>
        </div>
      </section>

      {/* Abschluss-Formular (nur Variante "form"; bei "proof" gibt es nur das eine Formular oben) */}
      {!proofLayout && (
        <section id="kontakt" className="section-padding scroll-mt-16 bg-navy">
          <div className="container-custom">
            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
              <ScrollReveal>
                <h2 className="text-2xl font-extrabold text-white lg:text-4xl">{c.offer.title}</h2>
                <p className="mt-4 text-gray-200">{c.offer.closing}</p>
                <p className="mt-4 text-gray-200">
                  Lieber direkt?{" "}
                  <TrackedContactLink kind="phone" href={`tel:${tel}`} placement="landing_footer" className={linkClass}>
                    {siteConfig.phone}
                  </TrackedContactLink>{" "}
                  oder{" "}
                  <TrackedContactLink kind="whatsapp" href={waHref} placement="landing_footer" className={linkClass}>
                    WhatsApp
                  </TrackedContactLink>
                  .
                </p>
                <div className="mt-6">
                  <ReviewBadge tone="dark" />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.15}>
                <div className="rounded-2xl bg-white p-5 sm:p-8">
                  <LeadMiniForm
                    source={`${page.slug}-kontakt`}
                    submitLabel={c.ctaLabel}
                    offer={c.offer.title}
                    topicPlaceholder={c.formTopicPlaceholder}
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      )}

      {/* Weiterführende Links – sichtbar für Indexierung (Hubs, Orte, Blog) */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl">
          <h2 className="text-xl font-bold text-anthracite sm:text-2xl">Weiterführende Informationen</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {reference?.href && (
              <li>
                <Link
                  href={reference.href}
                  className="inline-flex rounded-full border border-accent/30 bg-accent-light/40 px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-accent"
                >
                  {reference.hrefLabel ?? `Referenz ${reference.name}`}
                </Link>
              </li>
            )}
            {otherLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex rounded-full border border-accent/30 bg-accent-light/40 px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-accent"
                >
                  {link.title}
                </Link>
              </li>
            ))}
            {(page.relatedHubs ?? []).map((hub) => (
              <li key={hub.href}>
                <Link
                  href={hub.href}
                  className="inline-flex rounded-full border border-accent/30 bg-accent-light/40 px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-accent"
                >
                  {hub.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/marketing-agentur-krefeld"
                className="inline-flex rounded-full border border-accent/30 bg-accent-light/40 px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-accent"
              >
                Marketing-Agentur Krefeld
              </Link>
            </li>
            <li>
              <Link
                href="/marketing-agentur-moers"
                className="inline-flex rounded-full border border-accent/30 bg-accent-light/40 px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-accent"
              >
                Marketing-Agentur Moers
              </Link>
            </li>
            <li>
              <Link
                href="/einzugsgebiet"
                className="inline-flex rounded-full border border-accent/30 bg-accent-light/40 px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-accent"
              >
                Einzugsgebiet
              </Link>
            </li>
          </ul>
          {siblingCities.length > 0 && (
            <p className="mt-6 text-sm leading-relaxed text-gray-700">
              {cityServiceLabel(page.category)} auch in:{" "}
              {siblingCities.map((city, index) => (
                <span key={city.href}>
                  {index > 0 && ", "}
                  <Link
                    href={city.href}
                    className="font-semibold text-accent-dark underline-offset-2 hover:underline"
                  >
                    {city.name}
                  </Link>
                </span>
              ))}
              .
            </p>
          )}
          {c.clusterLinks && c.clusterLinks.links.length > 0 && (
            <p className="mt-4 text-sm leading-relaxed text-gray-700">
              {c.clusterLinks.label}{" "}
              {c.clusterLinks.links.map((link, index) => (
                <span key={link.href}>
                  {index > 0 && ", "}
                  <Link
                    href={link.href}
                    className="font-semibold text-accent-dark underline-offset-2 hover:underline"
                  >
                    {link.name}
                  </Link>
                </span>
              ))}
              .
            </p>
          )}
        </div>
      </section>
    </>
  );
}
