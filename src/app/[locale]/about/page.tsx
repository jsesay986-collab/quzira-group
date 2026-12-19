import { PHOTOS } from "@/lib/photos";
import { wrap } from "@/lib/ui";
import { createSeoMetadata, localizedSitePath } from "@/lib/seo";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { ContactBand, PageHero, TextLink } from "@/components/ui";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createSeoMetadata({
    title: "About",
    description:
      "Learn how Quozira supports customer service outsourcing, BPO and back-office operations for organisations in Senegal and across Africa.",
    path: "/about",
    locale,
  });
}

const values = [
  {
    title: "Integrity",
    text: "We act with honesty and take responsibility for our work, including when things do not go to plan.",
  },
  {
    title: "Quality",
    text: "We set high standards for every interaction and check ourselves against them regularly.",
  },
  {
    title: "Openness to improve",
    text: "We welcome feedback from clients and customers, and we use it to get better.",
  },
  {
    title: "Customer focus",
    text: "We keep the customer's need at the centre of every process and every conversation.",
  },
];

const functions = [
  [
    "Leadership",
    "Sets direction and priorities and is responsible for overall performance.",
  ],
  [
    "Customer experience",
    "Manages support teams, service delivery and client relationships.",
  ],
  [
    "Operations",
    "Coordinates daily activities, processes and service delivery.",
  ],
  [
    "People and workforce",
    "Looks after recruitment, onboarding, training and development.",
  ],
  [
    "Quality assurance",
    "Sets service standards and reviews customer interactions.",
  ],
  [
    "Technology",
    "Selects and maintains the tools and systems behind our services.",
  ],
  [
    "Finance and administration",
    "Handles budgeting, reporting and responsible use of resources.",
  ],
];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="Who we are"
        title="A people-led BPO partner for Africa."
        text="Quozira supports organisations in Senegal and across Africa with customer service outsourcing, call centre services and back-office operations, delivered through clear processes and accountable teams."
      />
      {/* Who we are */}
      <section
        className={`${wrap} grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-center`}
      >
        <Reveal>
          <h2 className="font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-4xl">
            Who we are
          </h2>

          <div className="mt-6 space-y-5 text-lg leading-8 text-ink-soft">
            <p>
              Quozira is a business services company serving organisations in
              Senegal and across Africa. Our purpose is to help businesses
              serve their customers well and manage essential operations with
              less strain.
            </p>

            <p>
              Our work focuses on customer care, customer experience and
              business process outsourcing. We define scope, service standards
              and escalation paths before delivery begins, and use practical
              technology to support—not replace—the human attention customers
              expect.
            </p>

            <p>
              We believe strong businesses are built on reliable service,
              capable people, well-run processes and a willingness to keep
              improving.
            </p>
          </div>
        </Reveal>

        <Photo
          photo={PHOTOS.team}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="aspect-[4/3] w-full rounded-lg"
        />
      </section>

      {/* Mission and vision */}
      <section className="bg-navy-900 text-white">
        <div
          className={`${wrap} grid gap-12 py-20 md:grid-cols-2 md:py-24`}
        >
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold md:text-4xl">
              Our mission
            </h2>

            <p className="mt-5 max-w-md text-lg leading-8 text-white/80">
              To support organisations with professional customer care,
              business process outsourcing and dependable operations that
              improve the customer experience.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="font-serif text-3xl font-semibold md:text-4xl">
              Our vision
            </h2>

            <p className="mt-5 max-w-md text-lg leading-8 text-white/80">
              To build Quozira into a trusted business services company,
              bringing together customer service, BPO, practical operations
              and technology while maintaining the quality of our service.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Founder's message */}
      <section className={`${wrap} py-20 md:py-28`}>
        <Reveal>
          <p className="section-kicker">A message from the founder</p>
          <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Building a company around dependable service.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Reveal className="lg:order-2">
            <div className="space-y-6 text-lg leading-8 text-ink-soft">
              <p>
                I started Quozira with a simple observation: businesses succeed when they can depend on the systems and people behind them. Yet too many organisations struggle with the operational work that keeps everything running smoothly.
              </p>
              <p>
                Customer care, business process outsourcing and administrative support—these are the foundations that let companies focus on what they do best. When they work well, customers notice. When they do not, growth suffers.
              </p>
              <p>
                My goal is to build Quozira into a trusted partner for organisations that want to be dependable for their own customers. That means hiring capable people, setting clear standards, and keeping communication honest.
              </p>
              <p>
                We are at the beginning of this journey. The foundation is in place, and I look forward to working with clients who share our commitment to quality and continuous improvement.
              </p>
              <TextLink href={localizedSitePath(locale, "/management")}>
                Explore our leadership and service teams
              </TextLink>
            </div>
          </Reveal>
          <Reveal className="lg:order-1">
            <Photo
              photo={PHOTOS.contact}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/3] w-full rounded-lg"
            />
          </Reveal>
        </div>
      </section>

      {/* Company values */}
      <section className={`${wrap} py-20 md:py-28`}>
        <Reveal>
          <h2 className="font-serif text-3xl font-semibold md:text-4xl">
            What guides us
          </h2>
        </Reveal>

        <dl className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <Reveal
              key={value.title}
              delay={index * 70}
              className="border-t-2 border-brand pt-5"
            >
              <dt className="text-lg font-bold">{value.title}</dt>

              <dd className="mt-2 leading-7 text-ink-soft">
                {value.text}
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Company structure */}
      <section className="border-y border-silver-200 bg-silver-50">
        <div
          className={`${wrap} grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr]`}
        >
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
              Leadership and accountability
            </h2>

            <p className="mt-5 max-w-md text-lg leading-8 text-ink-soft">
              Our leadership model defines responsibility for customer service,
              BPO operations, people, quality and technology. The Management
              page outlines these roles and the principles that guide delivery.
            </p>

            <div className="mt-6">
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <TextLink href={localizedSitePath(locale, "/management")}>
                  Explore management
                </TextLink>
                <TextLink href={localizedSitePath(locale, "/why-quozira")}>
                  Why Quozira
                </TextLink>
              </div>
            </div>
          </Reveal>

          <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {functions.map(([title, text]) => (
              <Reveal
                key={title}
                className="border-l-2 border-brand pl-5"
              >
                <dt className="font-bold">{title}</dt>

                <dd className="mt-1 leading-7 text-ink-soft">
                  {text}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Contact section */}
      <ContactBand />
    </>
  );
}