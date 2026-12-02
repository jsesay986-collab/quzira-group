import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug } from "@/data/articles";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#071426] px-6 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300"
        >
          ← Back to all articles
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-blue-400">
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

              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="leading-8 text-gray-300">
                  {paragraph}
                </p>
              ))}

              {section.bullets && (
                <ul className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-[#0B1D33] p-6 text-gray-200">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 leading-7">
                      <span className="mt-1 text-blue-400">✦</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-white/10 bg-[#0B1D33] p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
            Quzira Group
          </p>
          <h3 className="mt-2 text-2xl font-bold">
            Need help structuring your support or operations?
          </h3>
          <p className="mt-3 text-gray-300">
            Explore our services or reach out to discuss practical support for
            your team.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold hover:bg-blue-500"
            >
              Explore Services
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white hover:border-blue-400"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}