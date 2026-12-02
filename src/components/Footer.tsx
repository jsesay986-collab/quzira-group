import Link from "next/link";
import { SITE, services } from "@/lib/data";
import { industries } from "@/lib/industries-data";
import { wrap } from "@/lib/ui";

const company = [
  { label: "About", href: "/about" },
  { label: "Management", href: "/management" },
  { label: "Why Quzira", href: "/why-quzira" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];
const linkClass = "transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className={`${wrap} py-16`}>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="text-2xl font-bold text-white">
              Quzira
            </Link>
            <p className="mt-4 max-w-xs leading-7">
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
            <ul className="mt-6 space-y-2 text-sm">
              <li>
                <a href={`mailto:${SITE.email}`} className={linkClass}>
                  {SITE.email}
                </a>
              </li>
              <li>{SITE.phone}</li>
              <li>{SITE.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>© 2026 {SITE.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}