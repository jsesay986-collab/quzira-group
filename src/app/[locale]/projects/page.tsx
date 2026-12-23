import { wrap } from "@/lib/ui";
import Reveal from "@/components/Reveal";
import { ContactBand, PageHero } from "@/components/ui";
import { createSeoMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createSeoMetadata({
    title: "Project Approach",
    description:
      "Learn how Quozira plans and runs customer care, business operations and service quality projects, from the first conversation to continuous improvement.",
    path: "/projects",
    locale,
  });
}

const steps = [
  {
    title: "Understand",
    text: "We learn about your products, your customers, your tone of voice and the questions you receive most often.",
  },
  {
    title: "Plan",
    text: "We agree scope, channels, hours, quality standards and escalation rules in writing, so everyone knows what to expect.",
  },
  {
    title: "Launch",
    text: "We brief and train the team, start with a focused scope and check in often during the first weeks.",
  },
  {
    title: "Improve",
    text: "We report in plain language, review real interactions and make at least one concrete improvement in every cycle.",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Projects" }]}
        title="How we approach every project."
        text="Every engagement starts with listening. This is how we plan and run customer care and operations work with you."
      />

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid gap-10 sm:grid-cols-2">
          {steps.map((s, i) => (
            <Reveal key={s.title}>
              <article className="border-t border-silver-200 pt-8">
                <p className="text-sm font-semibold text-brand">Step {i + 1}</p>
                <h2 className="mt-3 font-serif text-2xl font-semibold leading-snug md:text-3xl">
                  {s.title}
                </h2>
                <p className="mt-4 leading-7 text-ink-soft">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-silver-50">
        <div className={`${wrap} py-16 md:py-24`}>
          <div className="max-w-3xl">
            <p className="section-kicker">Representative engagement examples</p>
            <h2 className="mt-4 font-sans text-3xl font-bold tracking-tight text-navy-950 md:text-4xl">
              How the operating model may be applied
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink-soft">
              These examples describe typical scopes; they are not claims of named client results. Approved client case studies and measured outcomes should replace or supplement them once verified.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {[
              ["Multi-channel customer care", "Plan, train and operate email, chat or messaging support to agreed response standards, with escalation and quality review."],
              ["Back-office process support", "Document and run repetitive administrative tasks with checklists, access controls, reporting and exception handling."],
              ["Quality improvement programme", "Review service interactions or processes, identify recurring issues and introduce coaching and workflow improvements."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-silver-200 bg-white p-7">
                <h3 className="text-xl font-bold text-navy-950">{title}</h3>
                <p className="mt-3 leading-7 text-ink-soft">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactBand
        title="Have a project in mind?"
        text="Describe what you need and we will explain how we would approach it."
      />
    </>
  );
}