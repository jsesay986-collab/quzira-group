import type { Metadata } from "next";
import Link from "next/link";
import { wrap } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Management",
  description:
    "Learn how Quzira organises responsibilities, supports its teams and maintains consistent service quality.",
};

const departments = [
  {
    title: "Leadership",
    description:
      "Sets the company's direction and priorities and takes responsibility for overall performance.",
  },
  {
    title: "Customer experience",
    description:
      "Supports service delivery, client relationships and a positive customer experience.",
  },
  {
    title: "Business operations",
    description:
      "Coordinates day-to-day activities, operational processes and service delivery.",
  },
  {
    title: "People and workforce",
    description:
      "Supports recruitment, onboarding, training and the development of our team.",
  },
  {
    title: "Quality assurance",
    description:
      "Maintains service standards, reviews customer interactions and identifies improvements.",
  },
  {
    title: "Technology",
    description:
      "Selects and maintains the tools and systems that support our services.",
  },
  {
    title: "Finance and administration",
    description:
      "Coordinates budgeting, reporting, administration and responsible use of resources.",
  },
];

const principles = [
  {
    title: "Accountability",
    text: "Responsibilities and expected outcomes are clearly defined.",
  },
  {
    title: "Communication",
    text: "Teams share information openly and treat one another with respect.",
  },
  {
    title: "Quality",
    text: "Service standards are reviewed regularly and improved when needed.",
  },
  {
    title: "Efficiency",
    text: "Processes are organised and resources are used responsibly.",
  },
];

export default function ManagementPage() {
  return (
    <>
      <section className="bg-silver-50">
        <div className={`${wrap} py-16 md:py-24`}>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            How we work
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl font-semibold leading-tight text-navy-950 md:text-6xl">
            Clear responsibilities. Capable teams. Consistent quality.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-soft">
            Reliable service starts with thoughtful organisation. These are the
            responsibilities and principles that guide how Quzira works.
          </p>
        </div>
      </section>

      <section className={`${wrap} py-16 md:py-24`}>
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
            The teams behind our service
          </h2>
          <p className="mt-5 text-lg leading-8 text-ink-soft">
            Each area has a clear role in supporting our clients, our people
            and the quality of the work we deliver.
          </p>
        </div>

        <dl className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {departments.map((department) => (
            <div
              key={department.title}
              className="border-l-2 border-brand pl-5"
            >
              <dt className="text-lg font-bold text-navy-950">
                {department.title}
              </dt>
              <dd className="mt-2 max-w-md leading-7 text-ink-soft">
                {department.description}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-navy-950 text-white">
        <div className={`${wrap} py-16 md:py-24`}>
          <h2 className="max-w-xl font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Principles that guide our decisions
          </h2>
          <dl className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => (
              <div key={principle.title}>
                <dt className="text-lg font-bold">{principle.title}</dt>
                <dd className="mt-2 leading-7 text-white/75">
                  {principle.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-white">
        <div
          className={`${wrap} flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center`}
        >
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl font-semibold leading-snug text-navy-950 md:text-3xl">
              Good service comes from people, systems and processes working
              together.
            </h2>
            <Link
              href="/why-quzira"
              className="mt-5 inline-block font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
            >
              Why choose Quzira
            </Link>
          </div>
          <Link
            href="/contact"
            className="rounded-md bg-brand px-7 py-3.5 font-semibold text-white transition hover:bg-brand-dark"
          >
            Talk to our team
          </Link>
        </div>
      </section>
    </>
  );
}