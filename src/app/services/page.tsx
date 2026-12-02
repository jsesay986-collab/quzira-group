
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Quzira customer care, customer experience, business process outsourcing, workforce support, quality reporting and digital solutions.",
};

const services = [
  {
    slug: "customer-care",
    title: "Customer Care",
    description:
      "Customer support through WhatsApp, email, social media, website chat and other communication channels.",
  },
  {
    slug: "customer-experience",
    title: "Customer Experience Management",
    description:
      "Improve customer satisfaction through communication standards, feedback, follow-up and service quality.",
  },
  {
    slug: "business-process-outsourcing",
    title: "Business Process Outsourcing",
    description:
      "Outsource selected administrative, customer service and operational tasks to a dependable support team.",
  },
  {
    slug: "workforce-operations",
    title: "Workforce and Operations Support",
    description:
      "Support workforce coordination, daily operations, scheduling, documentation and process organisation.",
  },
  {
    slug: "quality-reporting",
    title: "Quality Assurance and Reporting",
    description:
      "Review service quality, monitor performance and prepare reports that help organisations improve.",
  },
  {
    slug: "digital-solutions",
    title: "Digital Solutions",
    description:
      "Use practical digital tools, AI-assisted workflows and online communication systems to support business activities.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-light">
            Quzira
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-4xl font-semibold leading-tight md:text-6xl">
            Services that help your organisation move forward.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
            We support organisations with customer communication,
            business administration, operations and practical
            digital solutions.
          </p>
        </div>
      </section>

      <section className="bg-silver-50">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col rounded-lg border border-silver-200 bg-white p-8 transition hover:-translate-y-1 hover:border-brand hover:shadow-lg"
              >
                <h2 className="text-xl font-bold text-navy-950">
                  {service.title}
                </h2>

                <p className="mt-4 flex-1 leading-7 text-ink-soft">
                  {service.description}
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
        </div>
      </section>

      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <h2 className="font-serif text-3xl font-semibold md:text-4xl">
            Let&apos;s discuss your organisation&apos;s needs.
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
            Contact our team to discuss the services you need
            and how we can support your organisation.
          </p>

          <Link
            href="/contact?type=client"
            className="mt-8 inline-flex rounded-md bg-white px-6 py-3 font-semibold text-navy-950 hover:bg-silver-100"
          >
            Contact Quzira
          </Link>
        </div>
      </section>
    </>
  );
}
