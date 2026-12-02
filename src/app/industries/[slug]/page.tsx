import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import { industries } from "@/lib/industries-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);

  if (!industry) {
    return { title: "Industry not found" };
  }

  return {
    title: industry.title,
    description: industry.description,
  };
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);

  if (!industry) {
    notFound();
  }

  return (
    <div className="bg-white text-slate-900">
      <section className="bg-slate-950 px-6 py-16 text-white md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Link
              href="/industries"
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              ← Back to industries
            </Link>

            <p className="mb-4 mt-10 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Industries
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
              {industry.title}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              {industry.description}
            </p>

            <Link
              href="/contact?type=client"
              className="mt-8 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Discuss your business needs
            </Link>
          </div>

          <Photo
            photo={industry.image}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3] w-full rounded-lg shadow-2xl shadow-black/20"
          />
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold md:text-4xl">
              Support for {industry.title.toLowerCase()}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              {industry.introduction}
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <section aria-labelledby="services-heading">
              <h3 id="services-heading" className="text-2xl font-semibold">
                Services we can provide
              </h3>
              <ul className="mt-5 space-y-3">
                {industry.services.map((service) => (
                  <li key={service} className="flex gap-3 leading-7 text-slate-700">
                    <span aria-hidden="true" className="font-bold text-blue-700">
                      ✓
                    </span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid gap-8 sm:grid-cols-2">
              <section aria-labelledby="challenges-heading">
                <h3 id="challenges-heading" className="text-2xl font-semibold">
                  Common challenges
                </h3>
                <ul className="mt-5 space-y-3 text-slate-600">
                  {industry.challenges.map((challenge) => (
                    <li key={challenge} className="leading-7">
                      {challenge}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="solutions-heading">
                <h3 id="solutions-heading" className="text-2xl font-semibold">
                  How we help
                </h3>
                <ul className="mt-5 space-y-3 text-slate-600">
                  {industry.solutions.map((solution) => (
                    <li key={solution} className="leading-7">
                      {solution}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold">Let’s talk about your needs.</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Tell us about your organisation and the support you are looking for.
            </p>
          </div>
          <Link
            href="/contact?type=client"
            className="inline-flex shrink-0 rounded-lg bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-slate-800"
          >
            Contact Quzira
          </Link>
        </div>
      </section>
    </div>
  );
}
