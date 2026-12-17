import Link from "next/link";
import type { CSSProperties } from "react";
import { articles } from "@/data/articles";
import { capabilities, services } from "@/lib/data";
import { industries } from "@/lib/industries-data";
import { CAPABILITY_IMAGES, PHOTOS, SERVICE_IMAGES } from "@/lib/photos";
import { btnLight, btnPrimary, wrap } from "@/lib/ui";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { Arrow, TextLink } from "@/components/ui";
import { createSeoMetadata } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Customer Experience and Business Operations",
  description:
    "Quozira provides customer experience, customer support and dependable business operations support for organisations seeking practical, people-led service.",
  path: "/",
});

const steps = [
  { number: "01", title: "We listen", text: "We learn how your business works, what your customers need and where support would make the biggest difference." },
  { number: "02", title: "We make a clear plan", text: "Together we agree scope, channels, hours, ownership and how we will review the service." },
  { number: "03", title: "We keep improving", text: "Our teams share updates, review what is working and adjust as your organisation changes." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden="true" className="absolute inset-0">
          <Photo
            photo={PHOTOS.hero}
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="h-full w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/45"
        />
        <div aria-hidden="true" className="editorial-grid absolute inset-0 opacity-40" />
        <div className={`${wrap} relative flex min-h-[620px] flex-col justify-center py-20 md:min-h-[720px] md:py-28`}>
          <div className="max-w-3xl">
            <p className="section-kicker text-brand-light animate-rise">Customer experience · Business operations</p>
            <h1 className="mt-7 font-sans text-[2.6rem] font-bold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[4.4rem] animate-rise" style={{ "--d": "90ms" } as CSSProperties}>
              Exceptional Customer Experiences.{" "}
              <span className="text-brand-light">Smarter Business Operations.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80 md:text-xl md:leading-9 animate-rise" style={{ "--d": "180ms" } as CSSProperties}>
              We help organisations deliver better customer experiences and
              operate more efficiently through people, processes and technology.
            </p>
            <div className="mt-9 flex flex-wrap gap-3 animate-rise" style={{ "--d": "270ms" } as CSSProperties}>
              <Link href="/services" className={`${btnLight} rounded-full px-7 py-3.5 shadow-lg`}>
                Explore Our Services <Arrow />
              </Link>
              <Link href="/contact?type=client" className={`${btnPrimary} rounded-full px-7 py-3.5 shadow-lg shadow-brand/25`}>
                Request a Business Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction strip */}
      <section aria-label="Quozira service principles" className="border-b border-silver-200 bg-white">
        <div className={`${wrap} grid gap-5 py-7 sm:grid-cols-3 sm:gap-8 md:py-9`}>
          {[
            ["Designed around your customers", "Support that reflects the way your customers prefer to connect."],
            ["Clear from the beginning", "Agreed scope, responsibilities and expectations—written down."],
            ["Built to keep getting better", "Regular communication and useful reviews keep the work on track."],
          ].map(([title, text]) => (
            <div key={title} className="border-l-2 border-brand pl-4 sm:pl-5">
              <h2 className="font-bold text-navy-950">{title}</h2>
              <p className="mt-1.5 text-sm leading-6 text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core capabilities */}
      <section className={`${wrap} py-20 md:py-28`}>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-kicker">What we do</p>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-5xl">Four ways we help your organisation perform.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">From customer conversations to the processes behind them, our services are organised around the needs of your business.</p>
          </div>
          <TextLink href="/services">Explore all services</TextLink>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability, index) => {
            const capabilityServices = services.filter((service) => service.capability === capability.id);
            return (
              <Reveal key={capability.id} delay={index * 70} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(8,21,47,.09)]">
                <Photo photo={CAPABILITY_IMAGES[capability.id] ?? PHOTOS.band} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 100vw" className="aspect-[16/10] w-full" />
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-pale text-sm font-extrabold tracking-wide text-brand">0{index + 1}</span>
                  <h3 className="mt-6 text-xl font-bold leading-snug text-navy-950">{capability.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-ink-soft">{capability.text}</p>
                  <ul className="mt-5 space-y-2 border-t border-silver-200 pt-4">
                    {capabilityServices.slice(0, 3).map((service) => (
                      <li key={service.slug}><Link className="group/link inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark" href={`/services/${service.slug}`}>{service.title}<Arrow className="h-3.5 w-3.5" /></Link></li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Services overview */}
      <section className="bg-silver-50">
        <div className={`${wrap} py-16 md:py-24`}>
          <Reveal className="max-w-2xl">
            <p className="section-kicker">Services overview</p>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-4xl">Thirteen service areas. One accountable partner.</h2>
            <p className="mt-4 text-lg leading-8 text-ink-soft">Every engagement is scoped, documented and reviewed with you — choose a service to see how we deliver it.</p>
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Reveal key={service.slug}>
                <Link href={`/services/${service.slug}`} className="group flex items-start gap-4">
                  <Photo photo={SERVICE_IMAGES[service.slug] ?? PHOTOS.band} sizes="96px" className="h-16 w-16 shrink-0 rounded-xl" />
                  <span>
                    <span className="flex items-center gap-2 font-bold text-navy-950 transition-colors group-hover:text-brand">
                      {service.title}
                      <Arrow className="h-4 w-4 text-brand" />
                    </span>
                    <span className="mt-1.5 block text-sm leading-6 text-ink-soft">{service.summary}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why organisations choose Quozira */}
      <section className="overflow-hidden bg-white">
        <div className={`${wrap} grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
          <Reveal className="relative order-2 lg:order-1">
            <div aria-hidden="true" className="absolute -bottom-5 -left-5 h-2/3 w-2/3 rounded-[2rem] bg-brand-pale" />
            <Photo photo={PHOTOS.team} sizes="(min-width: 1024px) 45vw, 100vw" className="relative aspect-[5/4] w-full rounded-[1.5rem] shadow-xl" />
            <div className="absolute -bottom-5 right-4 rounded-xl bg-white px-5 py-4 shadow-xl sm:right-8">
              <p className="text-sm font-bold text-navy-950">People first</p>
              <p className="mt-1 text-xs text-ink-soft">Tools that help people do their best work</p>
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <p className="section-kicker">Why Quozira</p>
            <h2 className="mt-4 max-w-xl font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-5xl">Support that feels like part of your team.</h2>
            <p className="mt-5 text-lg leading-8 text-ink-soft">We take time to understand your customers, your standards and the details that make your organisation different. Then we build a practical service around them.</p>
            <ul className="mt-7 space-y-4">
              {[
                "A named point of contact and clear ownership",
                "A written plan for channels, hours and escalation",
                "Regular reviews focused on quality and next steps",
              ].map((item) => <li key={item} className="flex gap-3 leading-7 text-navy-900"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-pale text-xs font-black text-brand">✓</span>{item}</li>)}
            </ul>
            <div className="mt-8"><TextLink href="/why-quozira">Why organisations choose Quozira</TextLink></div>
          </Reveal>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-silver-50">
        <div className={`${wrap} py-20 md:py-28`}>
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="section-kicker">Industry-aware support</p>
              <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-5xl">Different sectors. Different needs. One thoughtful approach.</h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">We learn the context, customer expectations and busy periods that shape your industry.</p>
            </div>
            <TextLink href="/industries">Explore industries</TextLink>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.slice(0, 4).map((industry, index) => (
              <li key={industry.slug}>
                <Reveal delay={index * 60}>
                  <Link href={`/industries/${industry.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver-200 bg-white transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(8,21,47,.1)]">
                    <Photo photo={industry.image} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 100vw" className="aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-[1.03]" />
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-xs font-bold tracking-[0.16em] text-brand">0{index + 1}</span>
                      <span className="mt-3 flex items-center justify-between gap-3 text-lg font-bold leading-snug text-navy-950">{industry.title}<Arrow className="shrink-0 text-brand" /></span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our approach */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden="true" className="editorial-grid absolute inset-0 opacity-50" />
        <div className={`${wrap} relative py-20 md:py-24`}>
          <Reveal>
            <p className="section-kicker text-brand-light">Our approach</p>
            <h2 className="mt-4 max-w-2xl font-sans text-3xl font-bold leading-tight tracking-tight md:text-5xl">A good partnership is built one clear step at a time.</h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 80} className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm md:p-8">
                <span className="text-sm font-bold tracking-[0.16em] text-brand-light">{step.number}</span>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-7 text-white/70">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Technology and innovation */}
      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="section-kicker">Technology and innovation</p>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-4xl">Practical technology, with people at the centre.</h2>
            <p className="mt-5 text-lg leading-8 text-ink-soft">We help you choose, set up and introduce tools that fit your size and workflow — including carefully scoped AI assistance for routine work, always with human review and clear escalation.</p>
            <ul className="mt-6 space-y-3">
              {[
                "CRM and workflow set-up that fits how you already work",
                "Automation limited to routine tasks, with people handling the rest",
                "Careful introduction so teams and customers stay comfortable",
              ].map((item) => (
                <li key={item} className="flex gap-3 leading-7 text-navy-900">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-pale text-xs font-black text-brand">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-6">
              <TextLink href="/services/digital-solutions">Digital solutions</TextLink>
              <TextLink href="/services/ai-assisted-customer-service">AI-assisted customer service</TextLink>
            </div>
          </Reveal>
          <Reveal className="grid gap-4 sm:grid-cols-2">
            <Photo photo={SERVICE_IMAGES["digital-solutions"]} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/5] w-full rounded-2xl shadow-lg" />
            <Photo photo={SERVICE_IMAGES["ai-assisted-customer-service"]} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/5] w-full rounded-2xl shadow-lg sm:mt-10" />
          </Reveal>
        </div>
      </section>

      {/* Latest insights */}
      <section className="bg-silver-50">
        <div className={`${wrap} py-20 md:py-28`}>
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-kicker">Latest insights</p>
              <h2 className="mt-4 font-sans text-3xl font-bold tracking-tight text-navy-950 md:text-5xl">Practical insights, worth your time.</h2>
            </div>
            <TextLink href="/insights">Visit the insights hub</TextLink>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {articles.slice(0, 3).map((article, index) => (
              <Reveal key={article.slug} delay={index * 70}>
                <Link href={`/insights/${article.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver-200 bg-white transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(8,21,47,.1)]">
                  <Photo photo={PHOTOS.editorial[index]} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[16/9] w-full transition duration-500 group-hover:scale-[1.02]" />
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">{article.category}<span className="mx-2 text-silver-500">·</span><span className="text-ink-soft">{article.date}</span></p>
                    <h3 className="mt-3 flex-1 text-xl font-bold leading-snug text-navy-950">{article.title}</h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-ink-soft">{article.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">Read article <Arrow /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy-900 via-brand to-brand-dark text-white">
        <div aria-hidden="true" className="editorial-grid absolute inset-0 opacity-30" />
        <div className={`${wrap} relative flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20`}>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Let&apos;s make service simpler</p>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight md:text-4xl">Tell us where your team could use a little more support.</h2>
            <p className="mt-4 max-w-xl leading-7 text-white/80">We will listen, ask the right questions and help you explore a practical next step.</p>
          </div>
          <Link href="/contact?type=client" className={`${btnLight} shrink-0 rounded-full px-7 py-3.5 shadow-xl`}>Request a Business Consultation <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
