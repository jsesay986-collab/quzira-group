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

      <ContactBand
        title="Have a project in mind?"
        text="Describe what you need and we will explain how we would approach it."
      />
    </>
  );
}