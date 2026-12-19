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
    title: "Privacy Policy",
    description:
      "How Quozira collects, uses and protects personal information when you use this website or our services.",
    path: "/privacy",
    locale,
  });
}

const sections = [
  {
    heading: "Introduction",
    text: "This Privacy Policy explains how Quozira collects, uses, stores and protects personal information when you visit our website, submit enquiries, apply for positions, or engage our services. We are committed to protecting your privacy and handling personal information responsibly.",
  },
  {
    heading: "Information we collect",
    text: "When you contact us through this website, we collect the details you provide — such as your name, email address, company, phone number, country and message content — together with technical information your browser sends, such as your IP address and the pages you visit. When you submit a careers application, we collect your CV or resume, contact details and any additional information you provide. When we deliver services to you, we may also process information necessary to provide and quality-check that service, in accordance with the terms of our service agreement.",
  },
  {
    heading: "How we use information",
    text: "We use the information you give us to respond to enquiries, prepare proposals, deliver agreed services, improve this website and assess job applications. We do not sell personal information. We only share information where necessary to operate our services, comply with legal obligations, or with your consent. For clients, personal information is processed according to the data processing terms in our service agreement.",
  },
  {
    heading: "Legal basis for processing (GDPR)",
    text: "For individuals in the European Economic Area, we process personal information on the following legal bases: (1) with your consent when you submit an enquiry or application; (2) to perform a contract when you are a client; (3) for our legitimate business interests, such as improving our services and website security; and (4) to comply with legal obligations. You may withdraw consent at any time by contacting us.",
  },
  {
    heading: "Data sharing and transfers",
    text: "We do not sell your personal information to third parties. We may share information with service providers who help us operate our business (such as email providers, hosting services and analytics tools), under strict confidentiality agreements. We may share information if required by law or to protect our rights. International data transfers are conducted with appropriate safeguards.",
  },
  {
    heading: "Cookies and analytics",
    text: "This website may use privacy-respecting analytics tools to understand how the site is used. These tools help us improve content and performance; they do not identify you personally. You can control cookies through your browser settings. A cookie consent banner will be displayed if cookies are used.",
  },
  {
    heading: "Data retention",
    text: "We retain personal information only as long as necessary for the purposes for which it was collected, unless required by law to retain it longer. Enquiry records are typically retained for up to 2 years from the last contact. Careers applications are retained for up to 12 months from the date of receipt, unless you consent to longer retention. Client data is retained according to the terms of the service agreement.",
  },
  {
    heading: "Data security",
    text: "We apply reasonable technical and organisational measures to protect the information we hold, including encryption, access controls and regular security reviews. No method of transmission or storage is completely secure, and we cannot guarantee absolute security. We will notify you promptly if we become aware of a data security breach that affects your personal information.",
  },
  {
    heading: "Your rights",
    text: "Subject to applicable law, you have the right to: (1) access the personal information we hold about you; (2) request correction of inaccurate information; (3) request deletion of your information; (4) object to or restrict processing; (5) request data portability; and (6) withdraw consent. To exercise these rights, contact us using the details below. We will respond within a reasonable time, typically within 30 days.",
  },
  {
    heading: "Changes to this policy",
    text: "We may update this policy from time to time. The current version is always available on this page. Material changes will be communicated through the website or by email where we have your contact details. The 'Last updated' date indicates when this version was published.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Privacy Policy" }]}
        eyebrow="Legal"
        title="Privacy Policy"
        text="How we handle personal information when you visit this website or work with Quozira."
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
            Contact us about privacy
          </h2>
          <p className="mt-3 leading-7 text-ink-soft">
            Questions about this policy, requests to access or delete your personal information, or other privacy-related enquiries can be sent
            to{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-brand hover:underline">
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
