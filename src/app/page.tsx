import Link from "next/link";
import { articles } from "@/data/articles";
import { capabilities, services } from "@/lib/data";
import { industries } from "@/lib/industries-data";
import { PHOTOS } from "@/lib/photos";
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
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden="true" className="editorial-grid absolute inset-0 opacity-60" />
        <div aria-hidden="true" className="absolute -right-52 -top-72 h-[50rem] w-[50rem] rounded-full border border-white/[0.08]" />
        <div className={`${wrap} relative grid items-center gap-14 py-16 md:py-24 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr] lg:py-24`}>
          <div className="relative z-10">
            <p className="section-kicker text-brand-light">Customer experience · Business operations</p>
            <h1 className="mt-7 max-w-3xl font-sans text-[2.8rem] font-bold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-[4.65rem]">
              Better service starts with <span className="text-brand-light">people who care.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/75 md:text-xl md:leading-9">
              Quozira helps organisations deliver thoughtful customer care and dependable operations—with clear plans, capable people and practical support.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact?type=client" className={`${btnPrimary} rounded-full px-7 py-3.5 shadow-lg shadow-brand/25`}>
                Request a quote <Arrow />
              </Link>
              <Link href="/services" className={`${btnOutlineHero}`}>
                Explore our services
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-sm font-medium text-white/65">
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-teal" /> Customer-first support</span>
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-teal" /> Clear service plans</span>
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-teal" /> People-led delivery</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[36rem] lg:mx-0 lg:justify-self-end">
            <div aria-hidden="true" className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand/40 via-brand/10 to-teal/20 blur-2xl" />
            <div className="relative rounded-[1.5rem] border border-white/15 bg-white/10 p-2 shadow-2xl shadow-black/30 backdrop-blur-sm">
              <Photo photo={PHOTOS.hero} loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 44vw, 100vw" className="aspect-[4/4.2] w-full rounded-[1.1rem]" />
              <div className="absolute inset-x-2 bottom-2 rounded-b-[1.1rem] bg-gradient-to-t from-navy-950/95 via-navy-950/70 to-transparent p-6 pt-16 sm:p-8 sm:pt-20">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-light">A practical partner</p>
                <p className="mt-2 max-w-sm text-xl font-semibold leading-snug text-white sm:text-2xl">Good conversations. Reliable follow-through.</p>
              </div>
              <div className="absolute -left-5 top-8 hidden rounded-xl border border-white/60 bg-white px-4 py-3 text-sm font-semibold text-navy-950 shadow-xl sm:block">
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-teal" />Human at every touchpoint
              </div>
            </div>
          </div>
        </div>
      </section>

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

      <section className={`${wrap} py-20 md:py-28`}>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-kicker">What we do</p>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-5xl">Connected support for the work that matters.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">From customer conversations to the processes behind them, our services are organised around the needs of your business.</p>
          </div>
          <TextLink href="/services">Explore all services</TextLink>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability, index) => {
            const capabilityServices = services.filter((service) => service.capability === capability.id);
            return (
              <Reveal key={capability.id} delay={index * 70} className="group flex h-full flex-col rounded-2xl border border-silver-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(8,21,47,.09)] md:p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-pale text-sm font-extrabold tracking-wide text-brand">0{index + 1}</span>
                <h3 className="mt-6 text-xl font-bold leading-snug text-navy-950">{capability.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-ink-soft">{capability.text}</p>
                <ul className="mt-5 space-y-2 border-t border-silver-200 pt-4">
                  {capabilityServices.slice(0, 2).map((service) => (
                    <li key={service.slug}><Link className="group/link inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark" href={`/services/${service.slug}`}>{service.title}<Arrow className="h-3.5 w-3.5" /></Link></li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="overflow-hidden bg-silver-50">
        <div className={`${wrap} grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
          <Reveal className="relative">
            <div aria-hidden="true" className="absolute -bottom-5 -left-5 h-2/3 w-2/3 rounded-[2rem] bg-brand-pale" />
            <Photo photo={PHOTOS.team} sizes="(min-width: 1024px) 45vw, 100vw" className="relative aspect-[5/4] w-full rounded-[1.5rem] shadow-xl" />
            <div className="absolute -bottom-5 right-4 rounded-xl bg-white px-5 py-4 shadow-xl sm:right-8">
              <p className="text-sm font-bold text-navy-950">People first</p>
              <p className="mt-1 text-xs text-ink-soft">Tools that help people do their best work</p>
            </div>
          </Reveal>
          <Reveal>
            <p className="section-kicker">A thoughtful way to work</p>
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

      <section className={`${wrap} py-20 md:py-28`}>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-kicker">Industry-aware support</p>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight text-navy-950 md:text-5xl">Different sectors. Different needs. One thoughtful approach.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">We learn the context, customer expectations and busy periods that shape your industry.</p>
          </div>
          <TextLink href="/industries">Explore industries</TextLink>
        </Reveal>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industries.slice(0, 4).map((industry, index) => (
            <li key={industry.slug}>
              <Reveal delay={index * 60}>
                <Link href={`/industries/${industry.slug}`} className="group flex min-h-40 flex-col justify-between rounded-2xl border border-silver-200 bg-white p-6 transition hover:border-brand/40 hover:bg-brand-pale/40">
                  <span className="text-xs font-bold tracking-[0.16em] text-brand">0{index + 1}</span>
                  <span className="mt-8 flex items-center justify-between gap-3 text-lg font-bold text-navy-950">{industry.title}<Arrow className="text-brand" /></span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden="true" className="editorial-grid absolute inset-0 opacity-50" />
        <div className={`${wrap} relative py-20 md:py-24`}>
          <Reveal>
            <p className="section-kicker text-brand-light">A clear path forward</p>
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

      <section className="bg-white">
        <div className={`${wrap} py-20 md:py-28`}>
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-kicker">Ideas for better service</p>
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

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-[#3a76ff] text-white">
        <div aria-hidden="true" className="editorial-grid absolute inset-0 opacity-30" />
        <div className={`${wrap} relative flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20`}>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Let&apos;s make service simpler</p>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight md:text-4xl">Tell us where your team could use a little more support.</h2>
            <p className="mt-4 max-w-xl leading-7 text-white/80">We will listen, ask the right questions and help you explore a practical next step.</p>
          </div>
          <Link href="/contact?type=client" className={`${btnLight} shrink-0 rounded-full px-7 py-3.5 shadow-xl`}>Start a conversation <Arrow /></Link>
        </div>
      </section>
    </>
  );
}

const btnOutlineHero = "inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:border-white hover:bg-white/10";