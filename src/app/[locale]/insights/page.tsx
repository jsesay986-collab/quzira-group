import Link from "next/link";
import { articles } from "@/data/articles";
import Photo from "@/components/Photo";
import { PageHero } from "@/components/ui";
import { PHOTOS } from "@/lib/photos";
import { wrap } from "@/lib/ui";
import { createSeoMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createSeoMetadata({
    title: "Customer Service and Operations Insights",
    description:
      "Practical guidance from Quozira on customer care, service quality, customer experience and dependable business operations.",
    path: "/insights",
    locale,
  });
}

export default function InsightsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Insights" }]}
        eyebrow="Ideas for better service"
        title="Practical thinking for better customer experiences."
        text="Notes on customer care, service quality and the everyday decisions that make support more dependable."
        image={PHOTOS.editorial[1]}
      />
      <section className={`${wrap} py-16 md:py-24`}>
        <div className="mb-10 max-w-2xl">
          <p className="section-kicker">The latest</p>
          <h2 className="mt-4 font-sans text-3xl font-bold tracking-tight text-navy-950 md:text-4xl">Useful ideas, clearly explained.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-silver-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(8,21,47,.1)]"
            >
              <Photo photo={PHOTOS.editorial[articles.indexOf(article) % PHOTOS.editorial.length]} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[16/9] w-full transition-transform duration-700 group-hover:scale-[1.03]" />
              <div className="flex flex-1 flex-col p-6 md:p-7">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                  {article.category} <span className="mx-1.5 text-silver-500">·</span><span className="text-ink-soft">{article.date}</span>
                </div>
                <h2 className="mt-4 text-xl font-bold leading-snug text-navy-950">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  {article.summary}
                </p>
              </div>

              <Link
                href={`/insights/${article.slug}`}
                className="group/link mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark"
              >
                Read article <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-1">→</span>
              </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}