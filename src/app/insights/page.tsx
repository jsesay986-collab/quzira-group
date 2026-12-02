import type { Metadata } from "next";
import Link from "next/link";
import { articles, formatDate } from "@/lib/data";
import { wrap } from "@/lib/ui";
import Reveal from "@/components/Reveal";
import { Arrow, ContactBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical articles on customer care, service quality and business operations.",
};

export default function InsightsPage() {
  const [featured, ...rest] = articles;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Insights" }]}
        title="Practical ideas for better service."
        text="Short articles on customer care, quality and operations, written for the people who run them."
      />

      <section className={`${wrap} py-20 md:py-28`}>
        <Reveal>
          <Link
            href={`/insights/${featured.slug}`}
            className="group block rounded-lg bg-navy-900 p-8 text-white transition hover:bg-navy-800 md:p-12"
          >
            <span className="text-sm text-white/70">
              {featured.category} · {formatDate(featured.date)} · {featured.readTime}
            </span>
            <h2 className="mt-4 max-w-3xl font-serif text-3xl font-semibold leading-tight md:text-4xl">{featured.title}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/80">{featured.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold">
              Read article <Arrow />
            </span>
          </Link>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 80}>
              <Link
                href={`/insights/${a.slug}`}
                className="group flex h-full flex-col rounded-lg border border-silver-200 p-8 transition hover:border-brand hover:shadow-md"
              >
                <span className="text-sm text-ink-soft">
                  {a.category} · {formatDate(a.date)}
                </span>
                <h2 className="mt-3 text-xl font-bold leading-snug">{a.title}</h2>
                <p className="mt-3 flex-1 leading-7 text-ink-soft">{a.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                  Read article <Arrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactBand />
    </>
  );
}