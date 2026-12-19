import Link from "next/link";
import PricingImage from "@/components/PricingImage";
import {
  FREE_PILOT_STEPS,
  FREE_PILOT_TERMS,
  FREE_TRIAL,
  PRICE_LIST,
  PRICING_OVERVIEW,
} from "@/lib/pricing";
import { createSeoMetadata } from "@/lib/seo";
import { wrap } from "@/lib/ui";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createSeoMetadata({
    title: "Quozira Price List",
    description:
      "Quozira's clear price list for customer care and business operations support. All prices are in US dollars (USD).",
    path: "/pricing",
    locale,
  });
}

export default function PricingPage() {
  return (
    <div className="bg-white text-ink">
      <section className="relative isolate min-h-[360px] overflow-hidden bg-navy-950 md:min-h-[430px]">
        <PricingImage
          src="/images/pricing/hero.jpg"
          alt="Black professionals working together in a bright office"
          label="Quozira Price List"
          hero
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/40"
        />
        <div
          className={`${wrap} relative z-10 flex min-h-[360px] flex-col justify-center py-16 md:min-h-[430px]`}
        >
          <h1 className="max-w-3xl font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            Quozira Price List
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85 md:text-xl">
            Customer care and business operations support
          </p>
          <a
            href="/Quozira-Price-List-EN-2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="mt-7 inline-flex w-fit items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            Download the full price list (PDF)
          </a>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${wrap} py-10 md:py-14`}>
          <p className="max-w-4xl text-lg leading-8 text-ink-soft">
            {PRICING_OVERVIEW.welcome}
          </p>
        </div>
      </section>

      <section className="bg-teal">
        <div
          className={`${wrap} flex flex-col items-start justify-between gap-6 py-8 md:flex-row md:items-center md:py-10`}
        >
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-navy-950">
              Free pilot for new customers
            </p>
            <p className="mt-2 max-w-3xl text-xl font-semibold leading-8 text-navy-950 md:text-2xl">
              Try Quozira free for {FREE_TRIAL.durationDays} days: up to{" "}
              {FREE_TRIAL.freeHours} hours of {FREE_TRIAL.channels} support at
              no cost. One free pilot per company, no automatic charge
              afterwards. Details and terms are below.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-navy-950 px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-navy-900"
          >
            Start your free pilot
          </Link>
        </div>
      </section>

      <section className="bg-silver-50">
        <div className={`${wrap} py-16 md:py-20`}>
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker">Simple and transparent</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
              How our pricing works
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_OVERVIEW.approaches.map((approach) => (
              <article
                key={approach.title}
                className="rounded-2xl border border-silver-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-navy-950">
                  {approach.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  {approach.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className={`${wrap} space-y-16 py-16 md:space-y-24 md:py-24`}>
        {PRICE_LIST.map((category, index) => {
          const imageOnRight = index % 2 === 1;

          return (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-heading`}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <div className={imageOnRight ? "lg:order-2" : undefined}>
                <PricingImage
                  src={category.image}
                  alt={category.alt}
                  label={category.title}
                />
              </div>

              <div className={imageOnRight ? "lg:order-1" : undefined}>
                <p className="section-kicker">Quozira services</p>
                <h2
                  id={`${category.id}-heading`}
                  className="mt-3 font-serif text-3xl font-semibold text-navy-950 md:text-4xl"
                >
                  {category.title}
                </h2>
                <p className="mt-3 leading-7 text-ink-soft">
                  {category.description}
                </p>

                <div className="mt-7 overflow-hidden rounded-2xl border border-silver-200 bg-white shadow-sm">
                  <div className="hidden grid-cols-[1.05fr_0.8fr_1.5fr] gap-5 bg-navy-950 px-5 py-4 text-xs font-bold uppercase tracking-wide text-white md:grid">
                    <span>Service</span>
                    <span>Price</span>
                    <span>What it includes and how it is costed</span>
                  </div>
                  {category.items.map((item) => (
                    <article
                      key={item.name}
                      className="grid gap-2 border-t border-silver-200 p-5 first:border-t-0 md:grid-cols-[1.05fr_0.8fr_1.5fr] md:gap-5 sm:p-6"
                    >
                      <h3 className="font-semibold leading-6 text-navy-950">
                        {item.name}
                      </h3>
                      <p className="font-bold leading-6 text-brand">
                        {item.price}
                      </p>
                      <p className="text-sm leading-6 text-ink-soft">
                        {item.details}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="bg-navy-950 text-white">
        <div className={`${wrap} grid gap-12 py-16 md:py-20 lg:grid-cols-2`}>
          <div>
            <p className="section-kicker !text-teal">Pricing details</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
              How the price is built
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-white/75">
              {PRICING_OVERVIEW.priceFactors.map((factor) => (
                <li key={factor.title}>
                  <strong className="text-white">{factor.title}</strong>{" "}
                  {factor.text}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.06] p-6">
              <h3 className="font-semibold">Example</h3>
              <p className="mt-3 leading-7 text-white/75">
                A business that needs 100 hours of email and chat support each
                month pays $285 (Growth package); evening cover at 10% brings
                it to $313.50 per month.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-7 text-ink shadow-[0_24px_70px_rgba(0,0,0,.2)] md:p-9">
            <h2 className="font-serif text-2xl font-semibold text-navy-950">
              Good to know
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-ink-soft">
              <li>Prices are indicative and exclude taxes.</li>
              {PRICING_OVERVIEW.goodToKnow.map((item) => (
                <li key={`${item.label}${item.text}`}>
                  {item.label && (
                    <strong className="text-navy-950">
                      {item.label}{" "}
                    </strong>
                  )}
                  {item.label === "Free pilot:" ? (
                    <>
                      {item.text} (see{" "}
                      <Link
                        href="#free-pilot-terms"
                        className="font-semibold text-brand underline"
                      >
                        terms
                      </Link>
                      ).
                    </>
                  ) : (
                    item.text
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${wrap} py-14 md:py-18`}>
          <div className="max-w-3xl">
            <p className="section-kicker">A practical first step</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
              Free pilot
            </h2>
            <p className="mt-4 leading-7 text-ink-soft">
              New business customers can test our service before they commit:
              up to {FREE_TRIAL.durationDays} consecutive days and up to{" "}
              {FREE_TRIAL.freeHours} agent hours, whichever comes first, for{" "}
              {FREE_TRIAL.channels} support. There is no automatic charge
              afterwards.
            </p>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FREE_PILOT_STEPS.map((step, index) => (
              <li
                key={step}
                className="rounded-2xl border border-silver-200 bg-silver-50 p-5"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-bold text-white">
                  {index + 1}
                </span>
                <p className="mt-4 font-semibold leading-6 text-navy-950">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="free-pilot-terms" className="bg-silver-50">
        <div className={`${wrap} py-14 md:py-20`}>
          <details className="overflow-hidden rounded-2xl border border-silver-200 bg-white">
            <summary className="cursor-pointer px-6 py-5 font-semibold text-navy-950 marker:text-brand md:px-8">
              Free pilot terms and conditions
            </summary>
            <div className="space-y-4 border-t border-silver-200 bg-white px-6 py-6 text-sm leading-7 text-ink-soft md:px-8">
              {FREE_PILOT_TERMS.map((term) => (
                <p key={term}>{term}</p>
              ))}
              <p className="border-t border-silver-200 pt-4 font-medium text-navy-950">
                These terms are a summary for the free pilot. The written
                agreement we send before the pilot starts applies.
              </p>
            </div>
          </details>
        </div>
      </section>

      <section className="bg-white">
        <div
          className={`${wrap} flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center md:py-16`}
        >
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy-950 md:text-3xl">
              Request a consultation
            </h2>
            <p className="mt-2 max-w-2xl leading-7 text-ink-soft">
              Prices are indicative. We confirm a written quote after a short
              conversation about your needs.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand px-6 py-3 font-semibold text-white shadow-lg shadow-brand/20 transition hover:-translate-y-0.5 hover:bg-brand-dark"
          >
            Request a consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
