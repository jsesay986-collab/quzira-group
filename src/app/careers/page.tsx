import CareersForm from "@/components/CareersForm";
import { PageHero } from "@/components/ui";
import { PHOTOS } from "@/lib/photos";
import { createSeoMetadata } from "@/lib/seo";
import { wrap } from "@/lib/ui";

export const metadata = createSeoMetadata({
  title: "Careers",
  description:
    "Explore work with Quozira and submit an application for customer service, operations or other agreed opportunities.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Careers" }]}
        eyebrow="Careers at Quozira"
        title="Build dependable service with people who care."
        text="We welcome thoughtful candidates who value clear communication, customer care and continuous improvement."
        image={PHOTOS.team}
      />

      <section className={`${wrap} py-16 md:py-24`}>
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <aside>
            <p className="section-kicker">Working with us</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
              What we look for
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
          </aside>

          <div className="rounded-2xl border border-silver-200 bg-silver-50 p-7 md:p-10">
            <h2 className="font-serif text-3xl font-semibold text-navy-950">
              Submit an application
            </h2>
            <p className="mt-3 leading-7 text-ink-soft">
              Use this form for a specific role or to express general interest. It does not confirm a vacancy or guarantee an interview.
            </p>
            <div className="mt-8">
              <CareersForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
