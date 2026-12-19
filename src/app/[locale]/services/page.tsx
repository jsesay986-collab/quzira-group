import Link from "next/link";
import { PageHero, ContactBand } from "@/components/ui";
import Photo from "@/components/Photo";
import { CAPABILITY_IMAGES, PHOTOS, SERVICE_IMAGES } from "@/lib/photos";
import { wrap } from "@/lib/ui";
import { capabilities, services } from "@/lib/data";
import { createSeoMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createSeoMetadata({
    title: "Customer Experience and Business Operations Services",
    description:
      "Explore Quozira service areas across customer support, business operations, quality reporting, administration and practical digital solutions.",
    path: "/services",
    locale,
  });
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="How we can help"
        title="Support that helps your organisation move forward."
        text="Customer communication, dependable operations and practical digital business support—shaped around the work your organisation needs to get done."
        image={PHOTOS.band}
      />

      <section className="bg-silver-50">
        <div className={`${wrap} py-16 md:py-24`}>
          <div className="space-y-16 md:space-y-20">
            {capabilities.map((capability) => {
              const capabilityServices = services.filter(
                (service) => service.capability === capability.id,
              );

              return (
                <section
                  key={capability.id}
                  id={capability.id}
                  aria-labelledby={`${capability.id}-heading`}
                  className="scroll-mt-28"
                >
                  <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div className="max-w-2xl">
                      <Photo
                        photo={CAPABILITY_IMAGES[capability.id] ?? PHOTOS.band}
                        sizes="128px"
                        className="mb-5 h-16 w-16 rounded-xl"
                      />
                      <h2
                        id={`${capability.id}-heading`}
                        className="font-serif text-3xl font-semibold text-navy-950 md:text-4xl"
                      >
                        {capability.title}
                      </h2>
                      <p className="mt-3 leading-7 text-ink-soft">
                        {capability.text}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {capabilityServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(8,21,47,.09)]"
                      >
                        <Photo
                          photo={SERVICE_IMAGES[service.slug] ?? PHOTOS.band}
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                          className="aspect-[16/9] w-full transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="flex flex-1 flex-col p-6 md:p-7">
                          <h3 className="text-xl font-bold text-navy-950">
                            {service.title}
                          </h3>

                          <p className="mt-3 flex-1 text-sm leading-6 text-ink-soft">
                            {service.summary}
                          </p>

                          <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">
                            Explore service
                            <span className="transition-transform group-hover:translate-x-1">
                              →
                            </span>
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <ContactBand
        title="Let’s discuss what your organisation needs."
        text="Tell us what you are trying to solve and we will help you explore a practical way forward."
      />
    </>
  );
}
