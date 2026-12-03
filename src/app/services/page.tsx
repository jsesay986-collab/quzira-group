
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, ContactBand } from "@/components/ui";
import { PHOTOS } from "@/lib/photos";
import { wrap } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Quozira customer care, customer experience, business process outsourcing, workforce support, quality reporting and digital solutions.",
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
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="How we can help"
        title="Support that helps your organisation move forward."
        text="Customer communication, business operations and practical digital support—shaped around the work your organisation needs to get done."
        image={PHOTOS.team}
      />

      <section className="bg-silver-50">
        <div className={`${wrap} py-16 md:py-24`}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-silver-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(8,21,47,.09)] md:p-8"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-pale text-sm font-extrabold text-brand">0{services.indexOf(service) + 1}</span>
                <h2 className="mt-5 text-xl font-bold text-navy-950">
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

      <ContactBand
        title="Let’s discuss what your organisation needs."
        text="Tell us what you are trying to solve and we will help you explore a practical way forward."
      />
    </>
  );
}
