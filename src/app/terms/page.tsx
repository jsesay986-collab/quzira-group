import { SITE } from "@/lib/data";
import { PageHero } from "@/components/ui";
import { wrap } from "@/lib/ui";
import { createSeoMetadata } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Terms and Conditions",
  description:
    "The terms that govern use of the Quozira website and the basis on which our services are agreed.",
  path: "/terms",
});

const sections = [
  {
    heading: "About these terms",
    text: "These terms govern your use of this website. Services provided by Quozira to clients are governed by separate written agreements that describe scope, responsibilities, pricing and service levels.",
  },
  {
    heading: "Use of this website",
    text: "You may browse this website for information about Quozira. You must not misuse the site, attempt to gain unauthorised access to any part of it, or use it to submit unlawful or misleading content.",
  },
  {
    heading: "Enquiries and proposals",
    text: "Submitting a form on this website is an enquiry only. It does not create a contract or guarantee a service. Any engagement begins when scope, terms and responsibilities have been agreed in writing.",
  },
  {
    heading: "Intellectual property",
    text: "The content of this website — including text, design, branding and imagery — belongs to Quozira or its licensors and may not be reproduced without permission, except for personal, non-commercial use.",
  },
  {
    heading: "Accuracy of information",
    text: "We work to keep the information on this website accurate and up to date, but we do not warrant that it is complete or error-free. Service descriptions illustrate typical capabilities; the exact scope of any engagement is always confirmed in writing.",
  },
  {
    heading: "Liability",
    text: "To the extent permitted by law, Quozira is not liable for indirect or consequential losses arising from use of this website. Nothing in these terms limits liability that cannot be limited by law.",
  },
  {
    heading: "Changes to these terms",
    text: "We may update these terms from time to time. The current version is always available on this page.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Terms and Conditions" }]}
        eyebrow="Legal"
        title="Terms and Conditions"
        text="The terms that apply when you use this website and engage with Quozira."
      />
      <section className={`${wrap} max-w-3xl py-16 md:py-24`}>
        <p className="text-sm text-ink-soft">Last updated: December 2026</p>
        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-serif text-2xl font-semibold text-navy-950">
                {section.heading}
              </h2>
              <p className="mt-3 leading-8 text-ink-soft">{section.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-2xl border border-silver-200 bg-silver-50 p-7">
          <h2 className="font-serif text-xl font-semibold text-navy-950">
            Questions about these terms
          </h2>
          <p className="mt-3 leading-7 text-ink-soft">
            Contact us at{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-brand hover:underline">
              {SITE.email}
            </a>{" "}
            before entering into any service agreement.
          </p>
        </div>
      </section>
    </>
  );
}
