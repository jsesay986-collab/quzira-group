
import Link from "next/link";
import Image from "next/image";
import { SITE, services } from "@/lib/data";
import { industries } from "@/lib/industries-data";
import { wrap } from "@/lib/ui";

const company = [
  { label: "About Us", href: "/about" },
  { label: "Why Quozira", href: "/why-quozira" },
  { label: "Management", href: "/management" },
  { label: "Projects", href: "/projects" },
  { label: "Pricing", href: "/pricing" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact?type=general" },
  { label: "Request a consultation", href: "/contact?type=client" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookies Policy", href: "/cookies" },
  { label: "Terms and Conditions", href: "/terms" },
];

const linkClass = "transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-56 h-[34rem] w-[34rem] rounded-full border border-white/[0.06]"
      />

      <div className={`${wrap} relative py-16 md:py-20`}>
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="QUOZIRA home"
              className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.06] px-2 py-1 shadow-[0_10px_30px_rgba(0,0,0,.18)] backdrop-blur-xl"
            >
              <Image
                src="/quozira-logo-blue-clean.webp"
                alt="QUOZIRA Official Logo"
                width={1181}
                height={294}
                className="h-10 w-auto"
              />
            </Link>

            <p className="mt-5 leading-7 text-white/65">
              Customer care, customer experience and business operations
              support for organisations that want to be dependable for their
              customers.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-white">Services</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-white">Industries</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {industries.slice(0, 6).map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className={linkClass}>
                    {i.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/industries" className={linkClass}>
                  All industries
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-white">Company</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {company.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className={linkClass}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className={linkClass}
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.businessEmail}`}
                  className={linkClass}
                >
                  {SITE.businessEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.supportEmail}`}
                  className={linkClass}
                >
                  {SITE.supportEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.careersEmail}`}
                  className={linkClass}
                >
                  {SITE.careersEmail}
                </a>
              </li>

              <li className="text-white/65">
                Available 24 hours a day, 7 days a week
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-sm md:flex-row md:items-center md:justify-between">
          <p>© 2026 {SITE.name}. All rights reserved.</p>
          <p className="text-white/45">
            Thoughtful service. Built around people.
          </p>
        </div>
      </div>
    </footer>
  );
}
