import { SITE } from "@/lib/data";
import { PageHero } from "@/components/ui";
import { wrap } from "@/lib/ui";
import { createSeoMetadata } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Privacy Policy",
  description:
    "How Quozira collects, uses and protects personal information when you use this website or our services.",
  path: "/privacy",
});

const sections = [
  {
    heading: "Information we collect",
    text: "When you contact us through this website, we collect the details you provide — such as your name, email address, company and message content — together with technical information your browser sends, such as your IP address and the pages you visit. When we deliver services to you, we may also process information necessary to provide and quality-check that service.",
  },
  {
    heading: "How we use information",
    text: "We use the information you give us to respond to enquiries, prepare proposals, deliver agreed services and improve this website. We do not sell personal information. We only share information where necessary to operate our services, comply with legal obligations, or with your consent.",
  },
  {
    heading: "Cookies and analytics",
    text: "This website may use privacy-respecting analytics tools to understand how the site is used. These tools help us improve content and performance; they do not identify you personally.",
  },
  {
    heading: "Data security",
    text: "We apply reasonable technical and organisational measures to protect the information we hold. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
  },
  {
    heading: "Your rights",
    text: "You may ask us what personal information we hold about you, request corrections, or ask us to delete it, subject to legal and contractual obligations. To make a request, contact us using the details below.",
  },
  {
    heading: "Changes to this policy",
    text: "We may update this policy from time to time. The current version is always available on this page.",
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
            Questions about this policy or your personal information can be sent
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
