import Link from "next/link";
import { wrap } from "@/lib/ui";
import { PageHero } from "@/components/ui";
import { PHOTOS } from "@/lib/photos";
import { createSeoMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createSeoMetadata({
    title: "Management",
    description:
      "See how Quozira organises customer service outsourcing, BPO operations, quality assurance and team responsibilities for organisations in Senegal and across Africa.",
    path: "/management",
    locale,
  });
}

const departments = [
  {
    title: "Leadership",
    description:
      "Sets service direction and priorities, and takes responsibility for overall performance.",
  },
  {
    title: "Customer experience",
    description:
      "Coordinates customer care, client relationships and agreed support channels.",
  },
  {
    title: "Business operations",
    description:
      "Runs scoped back-office and BPO processes to documented procedures and service standards.",
  },
  {
    title: "People and workforce",
    description:
      "Supports recruitment, onboarding, training and the development of our team.",
  },
  {
    title: "Quality assurance",
    description:
      "Reviews interactions and operational outcomes against agreed service standards, then identifies improvements.",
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
      <PageHero
        crumbs={[{ label: "Management" }]}
        eyebrow="How we work"
        title="Clear accountability for customer service and BPO."
        text="Reliable customer service and business process outsourcing start with defined ownership. Quozira connects leadership, service teams, back-office operations and quality review through agreed responsibilities."
        image={PHOTOS.team}
      />

      <section className={`${wrap} py-16 md:py-24`}>
        <div className="max-w-2xl">
          <h2 className="font-sans text-3xl font-bold tracking-tight text-navy-950 md:text-4xl">
            The people and functions behind service delivery
          </h2>
          <p className="mt-5 text-lg leading-8 text-ink-soft">
            Each function supports a clear part of the customer service and
            BPO lifecycle, from onboarding and day-to-day operations to quality
            review and continuous improvement.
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

      <section className={`${wrap} py-16 md:py-24`}>
        <div className="max-w-3xl">
          <p className="section-kicker">Management and delivery roles</p>
          <h2 className="mt-4 font-sans text-3xl font-bold tracking-tight text-navy-950 md:text-4xl">
            Professional ownership from mobilisation to improvement
          </h2>
          <p className="mt-5 text-lg leading-8 text-ink-soft">
            These role profiles describe how responsibilities are organised. Individual biographies should be added only when approved names, qualifications and permissions are available.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            ["Client service lead", "Acts as the coordination point for scope, service reviews, priorities and escalation."],
            ["Operations lead", "Maintains delivery plans, staffing, workflows and day-to-day adherence to agreed processes."],
            ["Quality lead", "Coordinates quality monitoring, coaching, reporting and improvement actions."],
          ].map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-silver-200 bg-white p-7 shadow-[0_12px_35px_rgba(8,21,47,.05)]">
              <h3 className="text-xl font-bold text-navy-950">{title}</h3>
              <p className="mt-3 leading-7 text-ink-soft">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div
          className={`${wrap} flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center`}
        >
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl font-semibold leading-snug text-navy-950 md:text-3xl">
              People, systems and processes keep service dependable.
            </h2>
            <Link
              href="/why-quozira"
              className="mt-5 inline-block font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
            >
              Why choose Quozira
            </Link>
          </div>
          <Link
            href="/contact"
            className="rounded-md bg-brand px-7 py-3.5 font-semibold text-white transition hover:bg-brand-dark"
          >
            Discuss BPO or customer service
          </Link>
        </div>
      </section>
    </>
  );
}