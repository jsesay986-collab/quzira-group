import { wrap } from "@/lib/ui";
import Reveal from "@/components/Reveal";
import { ContactBand, PageHero, TextLink } from "@/components/ui";
import { createSeoMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createSeoMetadata({
    title: "Why Choose Quozira",
    description:
      "Discover Quozira's people-first approach to customer care, customer experience and practical business operations support.",
    path: "/why-quozira",
    locale,
  });
}

const reasons = [
  { title: "We start with the customer", text: "Every good business relationship begins with understanding the customer and giving them support that actually helps." },
  { title: "Support that fits your business", text: "Our service is shaped around your needs, from customer communication to operational assistance, rather than a fixed package." },
  { title: "Skilled people, useful technology", text: "We see skilled people and practical technology as strengths that work together. People stay at the centre of every customer interaction." },
  { title: "We keep improving", text: "We learn from performance data, customer feedback and your changing needs, and we use it to improve how we deliver." },
];

const commitments = [
  { title: "Confidentiality", text: "Customer and business information is handled on a need-to-know basis and used only for your service." },
  { title: "Accountability", text: "Every account has a named manager you can contact directly when something needs attention." },
  { title: "Honest communication", text: "If something goes wrong, we tell you early, explain what happened and say how we are fixing it." },
  { title: "Continuous training", text: "Agents are coached regularly on communication, product knowledge and difficult conversations." },
];

const steps = [
  { title: "We listen first", text: "We learn about your business, your customers and what good service means to you." },
  { title: "We agree the plan", text: "Scope, hours, channels, targets and reporting are agreed in writing before we start." },
  { title: "We train and launch", text: "Agents are briefed on your products and tone of voice, then begin with close supervision." },
  { title: "We report and improve", text: "You receive regular reports, and we adjust the service as your needs change." },
];

export default function WhyQuoziraPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Why Quozira" }]}
        title="Dependable support from people who take your customers seriously."
        text="We are building Quozira around a simple idea: businesses deserve dependable support, thoughtful service and practical solutions that help them move forward."
      />

      <section className={`${wrap} py-20 md:py-28`}>
        <Reveal>
          <h2 className="font-serif text-3xl font-semibold md:text-4xl">What we believe in</h2>
        </Reveal>
        <dl className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 2) * 80} className="border-l-2 border-brand pl-5">
              <dt className="text-lg font-bold">{r.title}</dt>
              <dd className="mt-2 max-w-md leading-7 text-ink-soft">{r.text}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="bg-navy-900 text-white">
        <div className={`${wrap} py-20 md:py-28`}>
          <Reveal>
            <h2 className="max-w-xl font-serif text-3xl font-semibold leading-tight md:text-4xl">How we work with you</h2>
          </Reveal>
          <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-white/30 pt-5">
                <Reveal delay={i * 80}>
                  <span className="text-sm font-semibold text-brand-light">Step {i + 1}</span>
                  <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 leading-7 text-white/75">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">The commitments we make to every client</h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-ink-soft">
              Trust is earned through consistent behaviour, so we put our
              commitments in writing.
            </p>
            <div className="mt-6">
              <TextLink href="/about">About Quozira</TextLink>
            </div>
          </Reveal>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {commitments.map((c, i) => (
              <Reveal key={c.title} delay={(i % 2) * 80} className="border-t-2 border-brand pt-5">
                <dt className="font-bold">{c.title}</dt>
                <dd className="mt-2 leading-7 text-ink-soft">{c.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <ContactBand />
    </>
  );
}