import type { Metadata } from "next";
import { Suspense } from "react";
import { SITE } from "@/lib/data";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Quzira",
  description:
    "Contact Quzira for customer care, business operations support, or partnership opportunities.",
};

type Props = {
  searchParams: Promise<{ type?: string }>;
};

async function ContactFormSection({ searchParams }: Props) {
  const { type } = await searchParams;
  const defaultType =
    type === "partnership" || type === "general" ? type : "client";

  return <ContactForm defaultType={defaultType} />;
}

export default function ContactPage({ searchParams }: Props) {
  return (
    <div className="bg-white text-ink">
      <section className="relative overflow-hidden bg-ink px-6 py-20 text-white md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Contact Quzira
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Tell us what you need.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
            Whether you are looking for support for your customers,
            business operations assistance, or exploring a partnership,
            our team is ready to hear from you.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold">Send us a message</h2>
              <p className="mt-3 max-w-xl text-ink-soft">
                Complete the form below and tell us how Quzira can help your
                organisation.
              </p>
            </div>

            <Suspense fallback={<ContactForm defaultType="client" />}>
              <ContactFormSection searchParams={searchParams} />
            </Suspense>
          </div>

          <aside className="h-fit rounded-xl border border-black/10 bg-silver-50 p-8 md:p-10">
            <h2 className="text-2xl font-bold">Contact details</h2>
            <p className="mt-3 text-ink-soft">
              You can also reach our team directly using the information below.
            </p>

            <dl className="mt-8 space-y-7">
              <div>
                <dt className="text-sm font-medium text-ink-soft">Email</dt>
                <dd className="mt-2 break-words font-semibold">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-brand hover:underline"
                  >
                    {SITE.email}
                  </a>
                </dd>
              </div>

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

              <div>
                <dt className="text-sm font-medium text-ink-soft">
                  Opening hours
                </dt>
                <dd className="mt-2 font-semibold">{SITE.hours}</dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-ink-soft">Location</dt>
                <dd className="mt-2 font-semibold">{SITE.location}</dd>
              </div>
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
