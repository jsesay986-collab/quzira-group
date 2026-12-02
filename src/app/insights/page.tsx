import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug, insightArticles } from "@/lib/insights";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return insightArticles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = insightArticles.filter((item) => item.slug !== article.slug);

  return (
    <main className="min-h-screen bg-[#071426] text-white">
      <header className="border-b border-white/10 px-6 py-6">
        <nav className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="text-xl font-black tracking-wider">
            QUZIRA<span className="text-blue-400">.</span>
          </Link>
          <div className="flex items-center gap-6 text-sm text-gray-300">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <Link href="/insights" className="text-blue-400">
              Insights
            </Link>
            <Link
              href="/why-quzira"
              className="rounded-full bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500"
            >
              Contact us
            </Link>
          </div>
        </nav>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-16">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-sm text-blue-400 hover:underline"
        >
          ← Back to all insights
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-blue-400">
          <span>{article.category}</span>
          <span className="text-gray-500">•</span>
          <span className="text-gray-400">{article.date}</span>
          <span className="text-gray-500">•</span>
          <span className="text-gray-400">{article.readTime}</span>
        </div>

        <h1 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
          {article.title}
        </h1>

        <p className="mt-6 text-lg leading-8 text-gray-300">{article.summary}</p>

        <hr className="my-10 border-white/10" />

        <div className="space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-bold text-white">{section.heading}</h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="leading-8 text-gray-300">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-3 space-y-2.5 rounded-xl border border-white/10 bg-[#0B1D33] p-5 text-gray-200">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 leading-7">
                      <span className="text-blue-400">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-white/10 bg-[#0B1D33] p-8">
          <h3 className="text-xl font-bold">Need help setting this up for your team?</h3>
          <p className="mt-2 text-sm leading-7 text-gray-300">
            Reach out to Quzira to discuss customer care, service plans, or operational support tailored to your organisation.
          </p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link
              href="/why-quzira"
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-500"
            >
              Start a conversation
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-gray-200 hover:border-white/40"
            >
              View services
            </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-10">
          <h3 className="text-lg font-bold text-gray-200">More from Quzira Insights</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="rounded-xl border border-white/10 bg-[#0B1D33] p-5 transition hover:border-blue-400/60"
              >
                <p className="text-xs font-semibold text-blue-400">
                  {item.category} · {item.date}
                </p>
                <p className="mt-2 font-bold leading-snug text-white">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}