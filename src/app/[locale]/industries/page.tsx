
import Link from "next/link";
import Photo from "@/components/Photo";
import { industries } from "@/lib/industries-data";
import { PHOTOS } from "@/lib/photos";
import { PageHero } from "@/components/ui";
import { wrap } from "@/lib/ui";
import { createSeoMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createSeoMetadata({
    title: "Industries We Support",
    description:
      "Explore customer care and business operations support for retail, finance, telecoms, travel, technology, healthcare and other sectors.",
    path: "/industries",
    locale,
  });
}

export default function IndustriesPage() {
  return (
    <div className="bg-white text-ink">
      <PageHero
        crumbs={[{ label: "Industries" }]}
        eyebrow="Industry-aware support"
        title="Business support built around your industry."
        text="We learn the customers, operating rhythms and busy periods that shape your sector—then tailor our support to fit."
        image={PHOTOS.collab}
      />

      <section className={`${wrap} py-16 md:py-24`}>
        <div>
          <div className="mb-10">
            <h2 className="font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
              Industries we support
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-ink-soft">
              Explore how Quozira can help your organisation
              deliver better service and manage its operations.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(8,21,47,.1)]"
              >
                <Photo
                  photo={industry.image}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="aspect-[16/9] w-full transition-transform duration-700 group-hover:scale-[1.04]"
                />

                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-bold text-navy-950">
                    {industry.title}
                  </h3>

                  <p className="mt-4 flex-1 leading-7 text-ink-soft">
                    {industry.description}
                  </p>

                  <span className="mt-6 inline-block font-semibold text-brand">
                    Explore industry →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
