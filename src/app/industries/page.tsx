
import Link from "next/link";
import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { industries } from "@/lib/industries-data";
import { PHOTOS } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Explore how Quzira supports organisations across retail, finance, telecoms, travel, technology, healthcare and more.",
};

export default function IndustriesPage() {
  return (
    <div className="bg-white text-ink">
      <section className="bg-navy-950 px-6 py-16 text-white md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-brand-light">
              Industries
            </p>

            <h1 className="max-w-4xl font-serif text-4xl font-semibold leading-tight md:text-6xl">
              Business support built around your industry.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Quzira supports businesses across different industries with
              customer care, business operations, administration, and
              digital support.
            </p>
          </div>

          <Photo
            photo={PHOTOS.team}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3] w-full rounded-lg shadow-2xl shadow-black/20"
          />
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <h2 className="font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
              Industries we support
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-ink-soft">
              Explore how Quzira can help your organisation
              deliver better service and manage its operations.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-silver-200 bg-white transition hover:-translate-y-1 hover:border-brand hover:shadow-lg"
              >
                <Photo
                  photo={industry.image}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="aspect-[16/9] w-full transition-transform duration-500 group-hover:scale-[1.02]"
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
