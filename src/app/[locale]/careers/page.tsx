import CareersForm from "@/components/CareersForm";
import { PageHero } from "@/components/ui";
import { PHOTOS } from "@/lib/photos";
import { createSeoMetadata } from "@/lib/seo";
import { wrap } from "@/lib/ui";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createSeoMetadata({
    title: "Careers",
    description:
      "Explore work with Quozira and submit an application for customer service, operations or other agreed opportunities.",
    path: "/careers",
    locale,
  });
}

const jobCategories = [
  {
    title: "Customer Service Agents",
    description: "Handle customer enquiries across phone, email, chat and messaging channels with courtesy and accuracy.",
  },
  {
    title: "Team Leaders",
    description: "Supervise service teams, coach agents, monitor quality and ensure performance standards are met.",
  },
  {
    title: "Quality Analysts",
    description: "Review customer interactions, score service quality, identify improvement opportunities and support training.",
  },
  {
    title: "Administrative Assistants",
    description: "Support business operations with document management, scheduling, data entry and coordination tasks.",
  },
  {
    title: "Finance Support Personnel",
    description: "Assist with invoice administration, financial record organisation and bookkeeping support under supervision.",
  },
  {
    title: "Technical Support Agents",
    description: "Provide first-level technical assistance, coordinate ticketing and escalate complex issues appropriately.",
  },
];

const benefits = [
  "Professional development and training opportunities",
  "Clear career progression pathways",
  "Supportive team environment with experienced leadership",
  "Performance-based recognition",
  "Flexible working arrangements where applicable",
  "Commitment to work-life balance",
];

const culturePoints = [
  "We value clear, respectful communication",
  "Feedback is encouraged and acted upon",
  "Diversity and inclusion are important to us",
  "We take pride in doing work that matters",
  "Mistakes are learning opportunities when handled with accountability",
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Careers" }]}
        eyebrow="Careers at Quozira"
        title="Build dependable service with people who care."
        text="We welcome thoughtful candidates who value clear communication, customer care and continuous improvement."
        image={PHOTOS.careers}
      />

      <section className={`${wrap} py-16 md:py-24`}>
        <div className="max-w-3xl">
          <p className="section-kicker">Join our team</p>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
            A workplace where quality and respect matter.
          </h2>
          <p className="mt-5 text-lg leading-8 text-ink-soft">
            Quozira is growing, and we are looking for people who share our commitment to dependable service. Whether you have years of experience or are starting your career, we want to hear from candidates who are thoughtful, reliable and eager to learn.
          </p>
        </div>
      </section>

      {/* Job categories */}
      <section className="bg-silver-50">
        <div className={`${wrap} py-16 md:py-24`}>
          <div className="max-w-2xl">
            <p className="section-kicker">Opportunities</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
              Roles we typically recruit for
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink-soft">
              While we do not always have open positions, these are the types of roles we expect to fill as Quozira grows.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {jobCategories.map((category) => (
              <div key={category.title} className="rounded-2xl border border-silver-200 bg-white p-6">
                <h3 className="text-lg font-bold text-navy-950">{category.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-soft">{category.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-brand/30 bg-brand-pale p-6">
            <p className="text-sm font-semibold text-brand">
              Current vacancies will be posted here. If no specific roles are listed, you may still submit a general application to express interest.
            </p>
          </div>
        </div>
      </section>

      {/* What we look for */}
      <section className={`${wrap} py-16 md:py-24`}>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="section-kicker">What we look for</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
              Qualities that matter to us.
            </h2>
            <ul className="mt-7 space-y-4 text-ink-soft">
              {[
                "Clear and courteous communication",
                "Careful attention to information",
                "A willingness to learn and accept feedback",
                "Respect for confidentiality and approved procedures",
                "A practical, team-focused approach",
              ].map((item) => (
                <li key={item} className="flex gap-3 leading-7">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="section-kicker">Our culture</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
              How we work together.
            </h2>
            <ul className="mt-7 space-y-4 text-ink-soft">
              {culturePoints.map((point) => (
                <li key={point} className="flex gap-3 leading-7">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-navy-900 text-white">
        <div className={`${wrap} py-16 md:py-24`}>
          <div className="max-w-2xl">
            <p className="section-kicker !text-brand-light">Benefits</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold md:text-4xl">
              What we offer our team.
            </h2>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3 leading-7 text-white/80">
                <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-xs font-black text-white">✓</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Application form */}
      <section className={`${wrap} py-16 md:py-24`}>
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <aside>
            <p className="section-kicker">Apply now</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
              Submit an application
            </h2>
            <p className="mt-5 leading-7 text-ink-soft">
              Use this form for a specific role or to express general interest. It does not confirm a vacancy or guarantee an interview.
            </p>
            <div className="mt-8 rounded-2xl border border-silver-200 bg-silver-50 p-6">
              <h3 className="text-lg font-bold text-navy-950">Privacy notice</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">
                Your personal information will be used only for recruitment purposes. CVs and application details are stored securely and shared only with relevant hiring personnel. You may request deletion of your data at any time by contacting careers@quozira.com.
              </p>
            </div>
          </aside>

          <div className="rounded-2xl border border-silver-200 bg-silver-50 p-7 md:p-10">
            <h2 className="font-serif text-3xl font-semibold text-navy-950">
              Application form
            </h2>
            <div className="mt-8">
              <CareersForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
