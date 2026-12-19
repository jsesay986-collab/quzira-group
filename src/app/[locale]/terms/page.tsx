import { SITE } from "@/lib/data";
import { PageHero } from "@/components/ui";
import { wrap } from "@/lib/ui";
import { createSeoMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createSeoMetadata({
    title: "Terms and Conditions",
    description:
      "The terms that govern use of the Quozira website and the basis on which our services are agreed.",
    path: "/terms",
    locale,
  });
}

const sections = [
  {
    heading: "About these terms",
    text: "These Terms and Conditions govern your use of this website. Services provided by Quozira to clients are governed by separate written service agreements that describe scope, responsibilities, pricing, service levels and other engagement-specific terms. By using this website, you agree to these terms.",
  },
  {
    heading: "Use of this website",
    text: "You may browse this website for information about Quozira. You must not misuse the site, attempt to gain unauthorised access to any part of it, interfere with its operation, or use it to submit unlawful, harmful or misleading content. We reserve the right to restrict access to the website at our discretion.",
  },
  {
    heading: "Enquiries and proposals",
    text: "Submitting a form on this website is an enquiry only and does not create a contract or guarantee a service. Any engagement begins when scope, terms, responsibilities and pricing have been agreed in writing through a formal service agreement. Quozira reserves the right to decline any enquiry or proposal request.",
  },
  {
    heading: "Intellectual property",
    text: "The content of this website — including text, design, branding, imagery and code — belongs to Quozira or its licensors and may not be reproduced, distributed or used without permission, except for personal, non-commercial use. Quozira, the Quozira logo and related marks are trademarks of Quozira.",
  },
  {
    heading: "Accuracy of information",
    text: "We work to keep the information on this website accurate and up to date, but we do not warrant that it is complete, current or error-free. Service descriptions illustrate typical capabilities; the exact scope of any engagement is always confirmed in writing. Pricing information is indicative and subject to change.",
  },
  {
    heading: "Service agreements",
    text: "When Quozira provides services to a client, a separate written service agreement is executed. That agreement will specify: the scope of services, service levels, pricing and payment terms, duration, termination rights, confidentiality obligations, liability limitations and other material terms. Nothing on this website modifies a signed service agreement.",
  },
  {
    heading: "Payment terms",
    text: "For service engagements, payment terms are specified in the service agreement. Typical terms include monthly billing in advance with a one-month minimum commitment. Late payments may incur interest or result in service suspension. Specific payment terms will be agreed in writing before service commencement.",
  },
  {
    heading: "Cancellation and termination",
    text: "Either party may terminate a service agreement in accordance with the termination provisions specified in that agreement. Notice periods, early termination fees and transition assistance will be addressed in the written agreement. Clients may cancel pending services before commencement without penalty if written notice is provided.",
  },
  {
    heading: "Limitation of liability",
    text: "To the maximum extent permitted by applicable law, Quozira's liability for any claim relating to this website or our services is limited to the fees paid by the client in the six months preceding the claim. Quozira is not liable for indirect, consequential, punitive or special damages, including lost profits or data, even if advised of the possibility of such damages.",
  },
  {
    heading: "Governing law and jurisdiction",
    text: "These terms and any disputes relating to this website are governed by the laws of Senegal, without regard to its conflict of law principles. Any disputes arising from the use of this website will be subject to the exclusive jurisdiction of the courts of Senegal. For service agreements, the governing law and jurisdiction will be specified in that agreement.",
  },
  {
    heading: "Dispute resolution",
    text: "We encourage good-faith discussion to resolve any disputes. If a dispute cannot be resolved through direct discussion, either party may pursue legal remedies as specified in the governing law and jurisdiction clause. For service agreements, dispute resolution procedures may be specified in that agreement.",
  },
  {
    heading: "Indemnification",
    text: "You agree to indemnify and hold Quozira harmless from any claims, damages or expenses arising from your use of this website in violation of these terms, or from your submission of unlawful, harmful or unauthorised content.",
  },
  {
    heading: "Changes to these terms",
    text: "We may update these terms from time to time. The current version is always available on this page. Material changes will be communicated through the website. Continued use of the website after changes constitutes acceptance of the updated terms.",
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
            before entering into any service agreement. These website terms are general; specific engagements are governed by written service agreements.
          </p>
        </div>
      </section>
    </>
  );
}
