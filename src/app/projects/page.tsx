import { scenarios } from "@/lib/data";
import { wrap } from "@/lib/ui";
import Reveal from "@/components/Reveal";
import { ContactBand, PageHero } from "@/components/ui";
import { createSeoMetadata } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Project Approaches",
  description:
    "See illustrative examples of how Quozira plans customer care, business operations and service quality projects. These are not client case studies.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Projects" }]}
        title="How we approach typical projects."
        text="As a young company we do not yet publish client results. These scenarios show how we would plan and run common engagements."
      />

      <section className={`${wrap} py-20 md:py-28`}>
        <p className="max-w-3xl rounded-md border border-silver-300 bg-silver-50 p-5 leading-7 text-ink-soft">
          <strong className="text-navy-900">Please note:</strong> these are
          illustrative scenarios, not descriptions of real clients or results.
          We will publish real case studies, with our clients&apos; permission, as
          projects are completed.
        </p>

        <div className="mt-14 space-y-16">
          {scenarios.map((s) => (
            <Reveal key={s.title}>
              <article className="grid gap-10 border-t border-silver-200 pt-10 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <p className="text-sm font-semibold text-brand">{s.sector}</p>
                  <h2 className="mt-3 font-serif text-2xl font-semibold leading-snug md:text-3xl">{s.title}</h2>
                  <h3 className="mt-6 font-bold">The situation</h3>
                  <p className="mt-2 leading-7 text-ink-soft">{s.challenge}</p>
                </div>
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="font-bold">Our approach</h3>
                    <ul className="mt-3 space-y-3">
                      {s.approach.map((a) => (
                        <li key={a} className="border-l-2 border-brand pl-4 leading-7 text-ink-soft">{a}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-bold">What the client can expect</h3>
                    <ul className="mt-3 space-y-3">
                      {s.expect.map((e) => (
                        <li key={e} className="border-l-2 border-silver-300 pl-4 leading-7 text-ink-soft">{e}</li>
                      ))}
                    </ul>
                  </div>
                </div>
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