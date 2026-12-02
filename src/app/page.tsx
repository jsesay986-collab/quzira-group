import Link from "next/link";
import { articles, capabilities, formatDate, scenarios, services } from "@/lib/data";
import { industries } from "@/lib/industries-data";
import { PHOTOS } from "@/lib/photos";
import { btnLight, btnOutlineDark, btnPrimary, wrap } from "@/lib/ui";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { Arrow, TextLink } from "@/components/ui";

const expectations = [
  { title: "A named account manager", text: "One person at Quzira who knows your business and answers your questions." },
  { title: "A written service plan", text: "Scope, channels, hours and targets agreed before we begin." },
  { title: "Multichannel support", text: "Phone, email, live chat and messaging, handled consistently." },
  { title: "Regular reporting", text: "Plain-language reports and reviews, so you always know how service is going." },
];

const reasons = [
  { title: "Attention for every client", text: "We take on a limited number of clients so that each one receives real attention." },
  { title: "People first, technology second", text: "Tools support our teams. Customers can always reach a person." },
  { title: "Clear commitments", text: "Confidentiality, accountability and honest communication, in writing." },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div aria-hidden="true" className="bg-grid absolute inset-0" />
        <div className={`${wrap} relative grid gap-14 py-20 md:py-28 lg:grid-cols-[1.25fr_0.75fr] lg:items-center`}>
          <div>
            <h1
              style={delay(0)}
              className="animate-rise max-w-3xl font-serif text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl lg:text-[4.25rem]"
            >
              Service that earns trust at every point of contact.
            </h1>
            <p style={delay(120)} className="animate-rise mt-7 max-w-xl text-lg leading-8 text-white/80 md:text-xl md:leading-9">
              Quzira provides customer care, customer experience and
              business operations support for organisations that want to be
              dependable for their customers.
            </p>
            <div style={delay(240)} className="animate-rise mt-10 flex flex-wrap gap-4">
              <Link href="/services" className={btnLight}>
                Explore our services
              </Link>
              <Link href="/contact" className={btnOutlineDark}>
                Talk to our team
              </Link>
            </div>
          </div>

          <div style={delay(360)} className="animate-rise">
            <Photo
              photo={PHOTOS.hero}
              priority
              sizes="(min-width: 1024px) 35vw, 100vw"
              className="aspect-[4/5] w-full rounded-lg"
              fallback={
                <aside aria-label="Our capabilities" className="rounded-lg border border-white/15 bg-navy-900 p-7 md:p-8">
                  <h2 className="text-sm font-semibold text-white/60">What we do</h2>
                  <ul className="mt-5 divide-y divide-white/15">
                    {capabilities.map((c) => (
                      <li key={c.id}>
                        <Link href={`/services#${c.id}`} className="group flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                          <span>
                            <span className="block text-lg font-semibold">{c.title}</span>
                            <span className="mt-1 block text-sm leading-6 text-white/65">{c.text}</span>
                          </span>
                          <Arrow className="mt-2" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </aside>
              }
            />
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="border-b border-silver-200 bg-silver-50">
        <div className={`${wrap} py-16 md:py-20`}>
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold md:text-4xl">What you can expect from us</h2>
          </Reveal>
          <dl className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {expectations.map((e, i) => (
              <Reveal key={e.title} delay={i * 80} className="border-t-2 border-brand pt-5">
                <dt className="text-lg font-bold">{e.title}</dt>
                <dd className="mt-3 leading-7 text-ink-soft">{e.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Services by capability */}
      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Services organised around what your business needs
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-ink-soft">
              From the first customer contact to the reports on your desk, we
              cover the work in four connected capabilities.
            </p>
            <div className="mt-8">
              <TextLink href="/services">View all services</TextLink>
            </div>
          </Reveal>

          <div className="divide-y divide-silver-200 border-y border-silver-200">
            {capabilities.map((c) => (
              <Reveal key={c.id} className="py-8">
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="mt-1 text-ink-soft">{c.text}</p>
                <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {services
                    .filter((s) => s.capability === c.id)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`} className="group inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
                          {s.title}
                          <Arrow />
                        </Link>
                      </li>
                    ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band */}
      <section className="relative overflow-hidden bg-navy-800 text-white">
        <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
        <div className={`${wrap} relative grid gap-12 py-20 md:py-24 lg:grid-cols-2 lg:items-center`}>
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Where should your customer service start?
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-white/80">
              Tell us how customers contact you today. We will suggest a
              practical starting point, with no obligation.
            </p>
            <Link href="/contact?type=client" className={`${btnPrimary} mt-8`}>
              Start a conversation
            </Link>
          </Reveal>
          <Photo photo={PHOTOS.band} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] w-full rounded-lg" />
        </div>
      </section>

      {/* Industries */}
      <section className={`${wrap} py-20 md:py-28`}>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Support shaped around your industry
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink-soft">
              Every sector has its own customers, rules and busy periods. We
              learn yours before we begin.
            </p>
          </div>
          <TextLink href="/industries">All industries</TextLink>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((i, n) => (
            <li key={i.slug}>
              <Reveal delay={(n % 4) * 60} className="h-full">
                <Link
                  href={`/industries/${i.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-silver-200 bg-white p-6 transition hover:border-brand hover:shadow-md"
                >
                  <span className="font-bold">{i.title}</span>
                  <span className="mt-2 flex-1 text-sm leading-6 text-ink-soft">{i.description}</span>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    Explore <Arrow />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Why Quzira */}
      <section className="border-y border-silver-200 bg-silver-50">
        <div className={`${wrap} grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-center`}>
          <Photo photo={PHOTOS.team} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] w-full rounded-lg" />
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Why organisations choose Quzira
            </h2>
            <dl className="mt-8 space-y-6">
              {reasons.map((r) => (
                <div key={r.title} className="border-l-2 border-brand pl-5">
                  <dt className="text-lg font-bold">{r.title}</dt>
                  <dd className="mt-1 leading-7 text-ink-soft">{r.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-6">
              <TextLink href="/why-quzira">Why Quzira</TextLink>
              <TextLink href="/about">About us</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Scenarios */}
      <section className={`${wrap} py-20 md:py-28`}>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              How we approach typical projects
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink-soft">
              Illustrative scenarios showing how we would plan and run common
              engagements.
            </p>
          </div>
          <TextLink href="/projects">All scenarios</TextLink>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {scenarios.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <Link
                href="/projects"
                className="group flex h-full flex-col rounded-lg border border-silver-200 p-8 transition hover:border-brand hover:shadow-md"
              >
                <span className="text-sm font-semibold text-brand">{s.sector}</span>
                <h3 className="mt-3 flex-1 text-xl font-bold leading-snug">{s.title}</h3>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                  Read the scenario <Arrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Insights */}
      <section className="border-t border-silver-200 bg-silver-50">
        <div className={`${wrap} py-20 md:py-28`}>
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-2xl font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Insights for better service
            </h2>
            <TextLink href="/insights">All articles</TextLink>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 80}>
                <Link
                  href={`/insights/${a.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-silver-200 bg-white p-8 transition hover:border-brand hover:shadow-md"
                >
                  <span className="text-sm text-ink-soft">
                    {a.category} · {formatDate(a.date)}
                  </span>
                  <h3 className="mt-3 flex-1 text-xl font-bold leading-snug">{a.title}</h3>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    Read article <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact and partnership */}
      <section className="bg-navy-900 text-white">
        <div className={`${wrap} py-20 md:py-28`}>
          <Reveal>
            <h2 className="max-w-2xl font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Work with us, or build with us
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal className="rounded-lg border border-white/15 p-8 md:p-10">
              <h3 className="text-2xl font-bold">For organisations</h3>
              <p className="mt-3 leading-7 text-white/75">
                Looking for customer care, customer experience or operations
                support? Tell us about your needs and we will reply personally.
              </p>
              <Link href="/contact?type=client" className={`${btnLight} mt-7`}>
                Contact our team
              </Link>
            </Reveal>
            <Reveal delay={80} className="rounded-lg border border-white/15 p-8 md:p-10">
              <h3 className="text-2xl font-bold">For partners</h3>
              <p className="mt-3 leading-7 text-white/75">
                Interested in working together as a technology, service or
                regional partner? We would like to hear your ideas.
              </p>
              <Link href="/contact?type=partnership" className={`${btnOutlineDark} mt-7`}>
                Discuss a partnership
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}