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
    title: "Cookies Policy",
    description:
      "Information about how Quozira uses cookies and similar technologies on this website.",
    path: "/cookies",
    locale,
  });
}

const sections = [
  {
    heading: "Introduction",
    text: "This Cookies Policy explains how Quozira uses cookies and similar technologies on this website. Cookies are small text files that are stored on your device when you visit a website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.",
  },
  {
    heading: "What are cookies?",
    text: "Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and to provide information to website owners. Cookies allow us to recognise your device and remember certain information about your visit, such as your preferred language and other settings.",
  },
  {
    heading: "Types of cookies we use",
    text: "We use the following types of cookies on this website: (1) Essential cookies — these are necessary for the website to function properly, such as remembering your cookie preferences; (2) Analytics cookies — these help us understand how visitors use our website by collecting anonymous information about page visits and user behaviour; (3) Functional cookies — these remember your choices, such as language preference, to provide enhanced features.",
  },
  {
    heading: "How we use cookies",
    text: "We use cookies to: improve your browsing experience by remembering your preferences; analyse how our website is used to help us improve our content and functionality; ensure the security and integrity of our website; and provide personalised content where appropriate. We do not use cookies to collect personally identifiable information without your consent.",
  },
  {
    heading: "Third-party cookies",
    text: "We may allow third-party service providers to place cookies on your device for the purposes described in this policy. These third parties may include analytics providers and other service providers that help us operate our website. These third parties have access to your cookies only to perform these tasks on our behalf and are not permitted to use your data for any other purpose.",
  },
  {
    heading: "Managing cookies",
    text: "You can control and manage cookies in various ways. Please note that removing or blocking cookies may impact your user experience and parts of our website may no longer be fully accessible. Most web browsers allow you to control cookies through their settings. You can also use our cookie consent banner to manage your preferences when you first visit our site.",
  },
  {
    heading: "Browser settings",
    text: "To manage cookies through your browser settings, you can: block all cookies — this will prevent all cookies from being set, including essential cookies; accept only first-party cookies — this blocks cookies from third parties; delete existing cookies — this removes cookies already stored on your device. Each browser has different instructions for managing cookies, which can usually be found in the browser's help or settings section.",
  },
  {
    heading: "Cookie consent banner",
    text: "When you first visit our website, you will see a cookie consent banner that allows you to choose which types of cookies you consent to. You can accept all cookies, accept only essential cookies, or manage your preferences. Your choice will be saved and respected on future visits. You can change your cookie preferences at any time using the settings option in the cookie banner or by contacting us.",
  },
  {
    heading: "Updates to this policy",
    text: "We may update this Cookies Policy from time to time to reflect changes in our use of cookies or for legal reasons. We will notify you of any material changes by posting the new policy on this website and updating the 'Last updated' date. We encourage you to review this policy regularly to stay informed about how we use cookies.",
  },
];

export default function CookiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Cookies Policy" }]}
        eyebrow="Legal"
        title="Cookies Policy"
        text="Information about how we use cookies and similar technologies on this website."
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
            Contact us about cookies
          </h2>
          <p className="mt-3 leading-7 text-ink-soft">
            Questions about this policy or how we use cookies can be sent to{" "}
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
