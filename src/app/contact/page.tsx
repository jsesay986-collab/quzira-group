import { Suspense } from "react";
import { SITE } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/ui";
import { PHOTOS } from "@/lib/photos";
import { wrap } from "@/lib/ui";
import { createSeoMetadata } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Contact",
  description:
    "Contact Quozira to discuss customer support, customer experience, business operations or partnership enquiries.",
  path: "/contact",
});

type Props = {
  searchParams: Promise<{ type?: string }>;
};

async function ContactFormSection({ searchParams }: Props) {
  const { type } = await searchParams;
  const defaultType =
    type === "partnership" || type === "careers" || type === "general"
      ? type
      : "client";

  return <ContactForm defaultType={defaultType} />;
}

export default function ContactPage({ searchParams }: Props) {
  return (
    <div className="bg-white text-ink">
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="We are ready to listen"
        title="Tell us what your team needs."
        text="Whether you are looking for customer support, operational assistance or a partnership, start a conversation with our team."
        image={PHOTOS.contact}
      />

      <section className={`${wrap} py-16 md:py-24`}>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-8">
              <p className="section-kicker">Get in touch</p>
              <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-navy-950">Send us a message</h2>
              <p className="mt-3 max-w-xl text-ink-soft">
                Complete the form below and tell us how Quozira can help your
                organisation.
              </p>
            </div>

            <Suspense fallback={<ContactForm defaultType="client" />}>
              <ContactFormSection searchParams={searchParams} />
            </Suspense>
          </div>

          <aside className="h-fit rounded-2xl border border-silver-200 bg-silver-50 p-8 md:p-10">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-navy-950">Contact details</h2>
            <p className="mt-3 text-ink-soft">
              You can also reach our team directly using the information below.
            </p>

            <dl className="mt-8 space-y-7">
              <div>
                <dt className="text-sm font-medium text-ink-soft">
                  General enquiries
                </dt>
                <dd className="mt-2 break-words font-semibold">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-brand hover:underline"
                  >
                    {SITE.email}
                  </a>
                </dd>
              </div>

              {SITE.supportEmail && (
                <div>
                  <dt className="text-sm font-medium text-ink-soft">
                    Customer support
                  </dt>
                  <dd className="mt-2 break-words font-semibold">
                    <a
                      href={`mailto:${SITE.supportEmail}`}
                      className="text-brand hover:underline"
                    >
                      {SITE.supportEmail}
                    </a>
                  </dd>
                </div>
              )}

              {SITE.businessEmail && (
                <div>
                  <dt className="text-sm font-medium text-ink-soft">
                    Business &amp; partnerships
                  </dt>
                  <dd className="mt-2 break-words font-semibold">
                    <a
                      href={`mailto:${SITE.businessEmail}`}
                      className="text-brand hover:underline"
                    >
                      {SITE.businessEmail}
                    </a>
                  </dd>
                </div>
              )}

              {SITE.careersEmail && (
                <div>
                  <dt className="text-sm font-medium text-ink-soft">
                    Careers
                  </dt>
                  <dd className="mt-2 break-words font-semibold">
                    <a
                      href={`mailto:${SITE.careersEmail}`}
                      className="text-brand hover:underline"
                    >
                      {SITE.careersEmail}
                    </a>
                  </dd>
                </div>
              )}

              {SITE.phone && (
                <div>
                  <dt className="text-sm font-medium text-ink-soft">Telephone</dt>
                  <dd className="mt-2 font-semibold">
                    <a
                      href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                      className="text-brand hover:underline"
                    >
                      {SITE.phone}
                    </a>
                  </dd>
                </div>
              )}

              {SITE.hours && (
                <div>
                  <dt className="text-sm font-medium text-ink-soft">
                    Opening hours
                  </dt>
                  <dd className="mt-2 font-semibold">{SITE.hours}</dd>
                </div>
              )}

              {SITE.location && (
                <div>
                  <dt className="text-sm font-medium text-ink-soft">Location</dt>
                  <dd className="mt-2 font-semibold">{SITE.location}</dd>
                </div>
              )}
            </dl>

            <div className="mt-8 border-t border-black/10 pt-6">
              <p className="text-sm leading-relaxed text-ink-soft">
                We welcome enquiries from clients, businesses and potential
                partners.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}