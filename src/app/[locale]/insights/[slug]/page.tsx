import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug } from "@/data/articles";
import { ContactBand, PageHero } from "@/components/ui";
import { PHOTOS } from "@/lib/photos";
import { wrap } from "@/lib/ui";
import StructuredData from "@/components/StructuredData";
import { createBreadcrumbSchema } from "@/lib/structured-data";
import { createSeoMetadata } from "@/lib/seo";

interface ArticlePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return createSeoMetadata({
    title: article.title,
    description: article.summary,
    path: `/insights/${slug}`,
    locale,
    type: "article",
  });
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  return (
    <>
      <StructuredData
        data={createBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${slug}` },
        ], locale)}
      />
      <PageHero
        crumbs={[{ label: "Insights", href: "/insights" }, { label: article.category }]}
        eyebrow={`${article.category} · ${article.date} · ${article.readTime}`}
        title={article.title}
        text={article.summary}
        image={PHOTOS.editorial[articles.indexOf(article) % PHOTOS.editorial.length]}
      />
      <article className={`${wrap} max-w-4xl py-14 md:py-20`}>
        <Link href="/insights" className="group inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark">
          <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span> All insights
        </Link>
        <div className="mt-10 space-y-12">
          {article.sections.map((section, index) => (
            <section key={section.heading} className="grid gap-5 md:grid-cols-[3.5rem_1fr] md:gap-8">
              <span className="hidden pt-1 text-sm font-bold tracking-[0.16em] text-brand md:block">0{index + 1}</span>
              <div>
                <h2 className="font-sans text-2xl font-bold leading-tight tracking-tight text-navy-950 md:text-3xl">{section.heading}</h2>
                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex} className="text-base leading-8 text-ink-soft md:text-lg">{paragraph}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-6 space-y-3 rounded-2xl border border-silver-200 bg-silver-50 p-6 md:p-7">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 leading-7 text-navy-900">
                        <span aria-hidden="true" className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-pale text-xs font-black text-brand">✓</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </article>
      <ContactBand
        title="Put good service into practice."
        text="Talk with Quozira about a thoughtful, practical plan for your customers and your team."
      />
    </>
  );
}