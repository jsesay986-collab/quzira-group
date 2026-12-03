
import Link from "next/link";
import { PageHero, ContactBand } from "@/components/ui";
import { PHOTOS } from "@/lib/photos";
import { wrap } from "@/lib/ui";
import { capabilities, services } from "@/lib/data";
import { createSeoMetadata } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Customer Care and Digital Business Support",
  description:
    "Explore Quozira's customer care, customer experience, business operations, quality reporting, workflow support and human-supervised AI-assisted service.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="How we can help"
        title="Support that helps your organisation move forward."
        text="Customer communication, dependable operations and practical digital business support—shaped around the work your organisation needs to get done."
        image={PHOTOS.team}
      />

      <section className="bg-silver-50">
        <div className={`${wrap} py-16 md:py-24`}>
          <div className="space-y-14">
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
                  <div className="mb-6 max-w-2xl">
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

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {capabilityServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group flex h-full flex-col rounded-2xl border border-silver-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(8,21,47,.09)] md:p-8"
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-pale text-sm font-extrabold text-brand">
                          {String(services.indexOf(service) + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-5 text-xl font-bold text-navy-950">
                          {service.title}
                        </h3>

                        <p className="mt-4 flex-1 leading-7 text-ink-soft">
                          {service.summary}
                        </p>

                        <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand">
                          Explore service
                          <span className="transition-transform group-hover:translate-x-1">
                            →
                          </span>
                        </span>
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
