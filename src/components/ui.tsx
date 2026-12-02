import Link from "next/link";
import { btnLight, btnOutlineDark, wrap } from "@/lib/ui";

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
}: {
  title: string;
  text?: string;
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="bg-navy-900 text-white">
      <div className={`${wrap} py-14 md:py-20`}>
        <nav aria-label="Breadcrumb" className="text-sm text-white/65">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-6 max-w-4xl font-serif text-4xl font-semibold leading-[1.12] tracking-tight md:text-6xl">
          {title}
        </h1>
        {text && (
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">{text}</p>
        )}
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
    <section className="bg-navy-900 text-white">
      <div className={`${wrap} flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center`}>
        <div className="max-w-xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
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