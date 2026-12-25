import Link from "next/link";
import { btnLight, btnOutlineDark, wrap } from "@/lib/ui";
import Photo from "@/components/Photo";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function TextLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 font-semibold ${
        light ? "text-white hover:text-brand-light" : "text-brand hover:text-brand-dark"
      }`}
    >
      {children}
      <Arrow />
    </Link>
  );
}

export function PageHero({
  title,
  text,
  crumbs,
  image,
  eyebrow,
}: {
  title: string;
  text?: string;
  crumbs: { label: string; href?: string }[];
  image?: { src: string; alt: string };
  eyebrow?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-navy-800 bg-navy-950 text-white">
      <div className={`${wrap} relative grid items-center gap-10 py-12 md:py-16 ${image ? "lg:grid-cols-[1.1fr_0.9fr] lg:py-20" : "lg:min-h-[20rem]"}`}>
        <div className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-white/60">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="transition hover:text-white">Home</Link></li>
              {crumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-white/35">/</span>
                  {crumb.href ? <Link href={crumb.href} className="transition hover:text-white">{crumb.label}</Link> : <span aria-current="page" className="text-white">{crumb.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <p className="section-kicker mt-7 text-brand-light">{eyebrow ?? "QUOZIRA · People-first support"}</p>
          <h1 className="mt-4 max-w-4xl font-sans text-4xl font-bold leading-[1.06] tracking-[-0.035em] md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {text && <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">{text}</p>}
        </div>
        {image ? (
          <div className="relative mx-auto w-full max-w-xl lg:mx-0">
            <Photo photo={image} sizes="(min-width: 1024px) 42vw, 100vw" loading="eager" fetchPriority="high" className="relative aspect-[5/4] w-full border border-white/15" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/55">QUOZIRA service delivery</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function ContactBand({
  title = "Let's talk about what your customers need.",
  text = "Tell us about your business and we will suggest a practical starting point.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div aria-hidden="true" className="editorial-grid absolute inset-0 opacity-40" />
      <div className={`${wrap} relative flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20`}>
        <div className="max-w-xl">
          <p className="section-kicker text-brand-light">Start a conversation</p>
          <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/75">{text}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/contact?type=client" className={btnLight}>
            Talk to our team
          </Link>
          <Link href="/contact?type=partnership" className={btnOutlineDark}>
            Partner with us
          </Link>
        </div>
      </div>
    </section>
  );
}