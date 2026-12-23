import Link from "next/link";
import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { articles } from "@/data/articles";
import { capabilities, services, SITE } from "@/lib/data";
import { industries } from "@/lib/industries-data";
import { CAPABILITY_IMAGES, PHOTOS, SERVICE_IMAGES } from "@/lib/photos";
import { btnLight, btnPrimary, wrap } from "@/lib/ui";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { Arrow, TextLink } from "@/components/ui";
import { createSeoMetadata, localizedSitePath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createSeoMetadata({
    title: "Customer Service Outsourcing and BPO in Africa",
    description:
      "QUOZIRA provides customer service outsourcing, call centre services and back-office BPO for organisations in Senegal and across Africa.",
    path: "/",
    locale,
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const route = (path: string) => localizedSitePath(locale, path);
  const [tHero, tHome, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: "hero" }),
    getTranslations({ locale, namespace: "home" }),
    getTranslations({ locale, namespace: "common" }),
  ]);

  const steps = [
    { number: tHome("step1"), title: tHome("step1Title"), text: tHome("step1Text") },
    { number: tHome("step2"), title: tHome("step2Title"), text: tHome("step2Text") },
    { number: tHome("step3"), title: tHome("step3Title"), text: tHome("step3Text") },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden="true" className="absolute inset-0">
          <Photo
            photo={PHOTOS.hero}
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="h-full w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/45"
        />
        <div aria-hidden="true" className="editorial-grid absolute inset-0 opacity-40" />
        <div className={`${wrap} relative flex min-h-[620px] flex-col justify-center py-20 md:min-h-[720px] md:py-28`}>
          <div className="max-w-3xl">
            <p className="section-kicker text-brand-light animate-rise">{tHero("kicker")}</p>
            <h1 className="mt-7 font-sans text-[2.6rem] font-bold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[4.4rem] animate-rise" style={{ "--d": "90ms" } as CSSProperties}>
              {tHero("title")}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80 md:text-xl md:leading-9 animate-rise" style={{ "--d": "180ms" } as CSSProperties}>
              {tHero("subtitle")}
            </p>
            <div className="mt-9 flex flex-wrap gap-3 animate-rise" style={{ "--d": "270ms" } as CSSProperties}>
              <Link href={route("/services/business-process-outsourcing")} className={`${btnLight} rounded-full px-7 py-3.5 shadow-lg`}>
                {tHero("exploreServices")} <Arrow />
              </Link>
              <Link href={route("/contact?type=client")} className={`${btnPrimary} rounded-full px-7 py-3.5 shadow-lg shadow-brand/25`}>
                {tHero("requestConsultation")}
              </Link>
            </div>
            <p className="mt-5 text-sm text-white/75">
              {tCommon("contact")}:{" "}
              <a
                href={`mailto:${SITE.businessEmail}`}
                className="font-semibold text-white underline underline-offset-4 transition hover:text-brand-light"
              >
                {SITE.businessEmail}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Introduction strip */}
      <section aria-label="Quozira service principles" className="border-b border-silver-200 bg-white">
        <div className={`${wrap} grid gap-5 py-7 sm:grid-cols-3 sm:gap-8 md:py-9`}>
          {[
            [tHome("principle1"), tHome("principle1Text")],
            [tHome("principle2"), tHome("principle2Text")],
            [tHome("principle3"), tHome("principle3Text")],
          ].map(([title, text]) => (
            <div key={title} className="border-l-2 border-brand pl-4 sm:pl-5">
              <h2 className="font-bold text-navy-950">{title}</h2>
              <p className="mt-1.5 text-sm leading-6 text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {locale === "en" && (
        <section className="border-b border-silver-200 bg-navy-950 text-white">
          <div className={`${wrap} py-16 md:py-20`}>
            <Reveal className="max-w-3xl">
              <p className="section-kicker text-brand-light">Built for international service delivery</p>
              <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                {tHome("internationalTitle")}
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
                {tHome("internationalText")}
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                [tHome("internationalPoint1Title"), tHome("internationalPoint1Text")],
                [tHome("internationalPoint2Title"), tHome("internationalPoint2Text")],
                [tHome("internationalPoint3Title"), tHome("internationalPoint3Text")],
                [tHome("internationalPoint4Title"), tHome("internationalPoint4Text")],
              ].map(([title, text], index) => (
                <Reveal key={title} delay={index * 70} className="rounded-2xl border border-white/15 bg-white/[0.05] p-6 backdrop-blur-sm">
                  <span className="text-xs font-bold tracking-[0.16em] text-brand-light">0{index + 1}</span>
                  <h3 className="mt-4 text-lg font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/70">{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Core capabilities */}
      <section className={`${wrap} py-20 md:py-28`}>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-kicker">{tHome("whatWeDo")}</p>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-5xl">{tHome("capabilitiesTitle")}</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">{tHome("capabilitiesText")}</p>
          </div>
          <TextLink href={route("/services")}>{tCommon("viewAllServices")}</TextLink>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability, index) => {
            const capabilityServices = services.filter((service) => service.capability === capability.id);
            return (
              <Reveal key={capability.id} delay={index * 70} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(8,21,47,.09)]">
                <Photo photo={CAPABILITY_IMAGES[capability.id] ?? PHOTOS.band} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 100vw" className="aspect-[16/10] w-full" />
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-pale text-sm font-extrabold tracking-wide text-brand">0{index + 1}</span>
                  <h3 className="mt-6 text-xl font-bold leading-snug text-navy-950">{capability.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-ink-soft">{capability.text}</p>
                  <ul className="mt-5 space-y-2 border-t border-silver-200 pt-4">
                    {capabilityServices.slice(0, 3).map((service) => (
                      <li key={service.slug}><Link className="group/link inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark" href={route(`/services/${service.slug}`)}>{service.title}<Arrow className="h-3.5 w-3.5" /></Link></li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Services overview */}
      <section className="bg-silver-50">
        <div className={`${wrap} py-16 md:py-24`}>
          <Reveal className="max-w-2xl">
            <p className="section-kicker">{tHome("servicesOverview")}</p>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-4xl">{tHome("servicesOverviewTitle")}</h2>
            <p className="mt-4 text-lg leading-8 text-ink-soft">{tHome("servicesOverviewText")}</p>
            {locale === "en" && (
              <p className="mt-3 text-sm font-semibold text-brand">
                Choose a service to review scope, channels, delivery considerations and next steps.
              </p>
            )}
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Reveal key={service.slug}>
                <Link href={route(`/services/${service.slug}`)} className="group flex items-start gap-4">
                  <Photo photo={SERVICE_IMAGES[service.slug] ?? PHOTOS.band} sizes="96px" className="h-16 w-16 shrink-0 rounded-xl" />
                  <span>
                    <span className="flex items-center gap-2 font-bold text-navy-950 transition-colors group-hover:text-brand">
                      {service.title}
                      <Arrow className="h-4 w-4 text-brand" />
                    </span>
                    <span className="mt-1.5 block text-sm leading-6 text-ink-soft">{service.summary}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why organisations choose Quozira */}
      <section className="overflow-hidden bg-white">
        <div className={`${wrap} grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
          <Reveal className="relative order-2 lg:order-1">
            <div aria-hidden="true" className="absolute -bottom-5 -left-5 h-2/3 w-2/3 rounded-[2rem] bg-brand-pale" />
            <Photo photo={PHOTOS.team} sizes="(min-width: 1024px) 45vw, 100vw" className="relative aspect-[5/4] w-full rounded-[1.5rem] shadow-xl" />
            <div className="absolute -bottom-5 right-4 rounded-xl bg-white px-5 py-4 shadow-xl sm:right-8">
              <p className="text-sm font-bold text-navy-950">People first</p>
              <p className="mt-1 text-xs text-ink-soft">Tools that help people do their best work</p>
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <p className="section-kicker">{tHome("whyQuozira")}</p>
            <h2 className="mt-4 max-w-xl font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-5xl">{tHome("whyQuoziraTitle")}</h2>
            <p className="mt-5 text-lg leading-8 text-ink-soft">{tHome("whyQuoziraText")}</p>
            <ul className="mt-7 space-y-4">
              {[
                tHome("benefit1"),
                tHome("benefit2"),
                tHome("benefit3"),
              ].map((item) => <li key={item} className="flex gap-3 leading-7 text-navy-900"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-pale text-xs font-black text-brand">✓</span>{item}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <TextLink href={route("/why-quozira")}>{tHome("whyQuozira")}</TextLink>
              <TextLink href={route("/about")}>{tCommon("about")}</TextLink>
              <TextLink href={route("/management")}>{tCommon("management")}</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-silver-50">
        <div className={`${wrap} py-20 md:py-28`}>
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="section-kicker">{tHome("industryTitle")}</p>
              <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-5xl">{tHome("industrySubtitle")}</h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">{tHome("industryText")}</p>
              {locale === "en" && (
                <p className="mt-3 max-w-xl text-sm font-semibold text-brand">
                  Explore sector context, operating considerations and where Quozira may support your team.
                </p>
              )}
            </div>
            <TextLink href={route("/industries")}>{tCommon("viewAllIndustries")}</TextLink>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.slice(0, 4).map((industry, index) => (
              <li key={industry.slug}>
                <Reveal delay={index * 60}>
                  <Link href={route(`/industries/${industry.slug}`)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver-200 bg-white transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(8,21,47,.1)]">
                    <Photo photo={industry.image} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 100vw" className="aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-[1.03]" />
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-xs font-bold tracking-[0.16em] text-brand">0{index + 1}</span>
                      <span className="mt-3 flex items-center justify-between gap-3 text-lg font-bold leading-snug text-navy-950">{industry.title}<Arrow className="shrink-0 text-brand" /></span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our approach */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden="true" className="editorial-grid absolute inset-0 opacity-50" />
        <div className={`${wrap} relative py-20 md:py-24`}>
          <Reveal>
            <p className="section-kicker text-brand-light">{tHome("approachTitle")}</p>
            <h2 className="mt-4 max-w-2xl font-sans text-3xl font-bold leading-tight tracking-tight md:text-5xl">{tHome("approachSubtitle")}</h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 80} className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm md:p-8">
                <span className="text-sm font-bold tracking-[0.16em] text-brand-light">{step.number}</span>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-7 text-white/70">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Technology and innovation */}
      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="section-kicker">{tHome("techTitle")}</p>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-4xl">{tHome("techSubtitle")}</h2>
            <p className="mt-5 text-lg leading-8 text-ink-soft">{tHome("techText")}</p>
            <ul className="mt-6 space-y-3">
              {[
                tHome("techBenefit1"),
                tHome("techBenefit2"),
                tHome("techBenefit3"),
              ].map((item) => (
                <li key={item} className="flex gap-3 leading-7 text-navy-900">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-pale text-xs font-black text-brand">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-6">
              <TextLink href={route("/services/digital-solutions")}>Digital solutions</TextLink>
              <TextLink href={route("/services/ai-assisted-customer-service")}>AI-assisted customer service</TextLink>
            </div>
          </Reveal>
          <Reveal className="grid gap-4 sm:grid-cols-2">
            <Photo photo={SERVICE_IMAGES["digital-solutions"]} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/5] w-full rounded-2xl shadow-lg" />
            <Photo photo={SERVICE_IMAGES["ai-assisted-customer-service"]} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/5] w-full rounded-2xl shadow-lg sm:mt-10" />
          </Reveal>
        </div>
      </section>

      {/* Latest insights */}
      <section className="bg-silver-50">
        <div className={`${wrap} py-20 md:py-28`}>
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-kicker">{tHome("insightsTitle")}</p>
              <h2 className="mt-4 font-sans text-3xl font-bold tracking-tight text-navy-950 md:text-5xl">{tHome("insightsSubtitle")}</h2>
            </div>
            <TextLink href={route("/insights")}>{tHome("visitInsights")}</TextLink>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {articles.slice(0, 3).map((article, index) => (
              <Reveal key={article.slug} delay={index * 70}>
                <Link href={route(`/insights/${article.slug}`)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver-200 bg-white transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(8,21,47,.1)]">
                  <Photo photo={PHOTOS.editorial[index]} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[16/9] w-full transition duration-500 group-hover:scale-[1.02]" />
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">{article.category}<span className="mx-2 text-silver-500">·</span><span className="text-ink-soft">{article.date}</span></p>
                    <h3 className="mt-3 flex-1 text-xl font-bold leading-snug text-navy-950">{article.title}</h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-ink-soft">{article.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">Read article <Arrow /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy-900 via-brand to-brand-dark text-white">
        <div aria-hidden="true" className="editorial-grid absolute inset-0 opacity-30" />
        <div className={`${wrap} relative flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20`}>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">{tHome("ctaTitle")}</p>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight md:text-4xl">{tHome("ctaSubtitle")}</h2>
            <p className="mt-4 max-w-xl leading-7 text-white/80">{tHome("ctaText")}</p>
          </div>
          <div className="shrink-0">
            <Link href={route("/contact?type=client")} className={`${btnLight} rounded-full px-7 py-3.5 shadow-xl`}>{tHero("requestConsultation")} <Arrow /></Link>
            <p className="mt-3 text-center text-xs text-white/75">Typically responds within one business day</p>
          </div>
        </div>
      </section>
    </>
  );
}
