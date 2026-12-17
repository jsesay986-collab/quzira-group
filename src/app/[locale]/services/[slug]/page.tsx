
import Link from "next/link";
import { notFound } from "next/navigation";
import { serviceCatalog } from "@/lib/services-catalog";
import { serviceRouteAliases } from "@/lib/service-routes";
import { PageHero } from "@/components/ui";
import { PHOTOS, SERVICE_IMAGES } from "@/lib/photos";
import StructuredData from "@/components/StructuredData";
import { createBreadcrumbSchema } from "@/lib/structured-data";
import { absoluteSiteUrl, createSeoMetadata, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return Object.keys(serviceRouteAliases).map((slug) => ({
    slug,
  }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const route = serviceRouteAliases[slug];

  if (!route) {
    notFound();
  }

  return createSeoMetadata({
    title: route.title,
    description: route.summary,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: Props) {
  const { slug } = await params;
  const route = serviceRouteAliases[slug];

  if (!route) {
    notFound();
  }

  const service = serviceCatalog.find(
    (item) => item.slug === route.catalogSlug
  );

  if (!service) {
    notFound();
  }

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: route.title,
          serviceType: route.title,
          description: route.summary,
          provider: { "@id": `${SITE_URL}/#organization` },
          url: absoluteSiteUrl(`/services/${slug}`),
        }}
      />
      <StructuredData
        data={createBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: route.title, path: `/services/${slug}` },
        ])}
      />
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: route.title }]}
        eyebrow="Quozira services"
        title={route.title}
        text={route.summary}
        image={SERVICE_IMAGES[slug] ?? PHOTOS.band}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
            How we work
          </h2>

          <p className="mt-6 text-lg leading-8 text-ink-soft">
            {service.description}
          </p>

          <ol className="mt-10 space-y-7">
            {service.process.map((step, index) => (
              <li key={step} className="flex gap-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-950 text-sm font-bold text-white">
                  {index + 1}
                </span>

                <div>
                  <p className="font-semibold text-navy-950">
                    Step {index + 1}
                  </p>

                  <p className="mt-2 leading-7 text-ink-soft">
                    {step}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="h-fit rounded-lg border border-silver-200 bg-silver-50 p-8">
          <h2 className="text-2xl font-bold text-navy-950">
            What we provide
          </h2>

          <ul className="mt-6 space-y-4">
            {service.features.map((feature) => (
              <li key={feature} className="flex gap-3 leading-7">
                <span className="font-bold text-brand">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 border-t border-silver-200 pt-7">
            <h3 className="text-lg font-bold text-navy-950">
              Benefits for your organisation
            </h3>

            <ul className="mt-4 space-y-3">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="leading-7 text-ink-soft">
                  • {benefit}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className="border-y border-silver-200 bg-silver-50">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <h2 className="font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
            What you can expect
          </h2>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-silver-200 bg-white p-6 font-medium text-navy-950"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="section-kicker">Who this is suitable for</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
              A good fit for organisations that need clearer support.
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink-soft">
              This service area is suitable for organisations that can define the work, ownership and approval process clearly, and want a dependable team to coordinate recurring activities.
            </p>
          </div>
          <div className="rounded-2xl border border-silver-200 bg-silver-50 p-7 md:p-9">
            <h3 className="text-xl font-bold text-navy-950">How delivery is confirmed</h3>
            <ol className="mt-5 space-y-4">
              {[
                "We review the proposed scope and service objectives.",
                "We agree channels, working hours, responsibilities and escalation routes.",
                "We document procedures and confirm quality checks before launch.",
                "We provide regular reporting and review improvements with your team.",
              ].map((item, index) => (
                <li key={item} className="flex gap-3 leading-7 text-ink-soft">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-pale text-xs font-black text-brand">{index + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-silver-50">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="section-kicker">Frequently asked questions</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">
              What you may want to know.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                question: "What work is included?",
                answer: "The exact scope is agreed in writing. The activities above illustrate possible work and are not a guarantee of every capability.",
              },
              {
                question: "How do you confirm service requirements?",
                answer: "We begin with a review of objectives, systems, working hours, approved information and escalation requirements before recommending a plan.",
              },
              {
                question: "Can the service change over time?",
                answer: "Yes. Capacity, channels and procedures can be reviewed as your organisation's needs, volumes and priorities change.",
              },
            ].map((faq) => (
              <article key={faq.question} className="rounded-2xl border border-silver-200 bg-white p-7">
                <h3 className="text-lg font-bold text-navy-950">{faq.question}</h3>
                <p className="mt-3 leading-7 text-ink-soft">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <h2 className="max-w-3xl font-serif text-3xl font-semibold md:text-4xl">
            Let&apos;s work together.
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
            Tell us what your organisation needs. We will
            discuss the service scope, working arrangements
            and practical next steps.
          </p>

          <Link
            href="/contact?type=client"
            className="mt-8 inline-flex rounded-md bg-white px-6 py-3 font-semibold text-navy-950 hover:bg-silver-100"
          >
            Request a consultation
          </Link>
        </div>
      </section>
    </>
  );
}
