import Link from "next/link";
import { notFound } from "next/navigation";
import { industries } from "@/lib/industries-data";
import { PageHero } from "@/components/ui";
import { wrap } from "@/lib/ui";
import StructuredData from "@/components/StructuredData";
import { createBreadcrumbSchema } from "@/lib/structured-data";
import { createSeoMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const industry = industries.find((item) => item.slug === slug);

  if (!industry) {
    notFound();
  }

  return createSeoMetadata({
    title: industry.title,
    description: industry.description,
    path: `/industries/${slug}`,
    locale,
  });
}

export default async function IndustryDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const industry = industries.find((item) => item.slug === slug);

  if (!industry) {
    notFound();
  }

  return (
    <div className="bg-white text-navy-950">
      <StructuredData
        data={createBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.title, path: `/industries/${slug}` },
        ], locale)}
      />
      <PageHero
        crumbs={[{ label: "Industries", href: "/industries" }, { label: industry.title }]}
        eyebrow="Industry-specific support"
        title={industry.title}
        text={industry.description}
        image={industry.image}
      />

      <section className={`${wrap} py-16 md:py-24`}>
        <div>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold md:text-4xl">
              Support for {industry.title.toLowerCase()}
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink-soft">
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
                  <li key={service} className="flex gap-3 leading-7 text-ink-soft">
                    <span aria-hidden="true" className="font-bold text-brand">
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
                <ul className="mt-5 space-y-3 text-ink-soft">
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
                <ul className="mt-5 space-y-3 text-ink-soft">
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

      <section className="bg-silver-50">
        <div className={`${wrap} flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center md:py-20`}>
          <div>
            <h2 className="text-3xl font-semibold">Let’s talk about your needs.</h2>
            <p className="mt-3 max-w-2xl leading-7 text-ink-soft">
              Tell us about your organisation and the support you are looking for.
            </p>
          </div>
          <Link
            href="/contact?type=client"
            className="inline-flex shrink-0 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark"
          >
            Contact Quozira
          </Link>
        </div>
      </section>
    </div>
  );
}
