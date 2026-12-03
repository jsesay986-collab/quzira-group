"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { capabilities, services } from "@/lib/data";
import { industries } from "@/lib/industries-data";
import { wrap } from "@/lib/ui";

type MenuId = "services" | "industries";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 4.5 6 8.5l4-4" />
    </svg>
  );
}

const plainLinks = [
  { label: "Insights", href: "/insights" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    }
    function onDown(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  function clearTimer() {
    if (timer.current) clearTimeout(timer.current);
  }
  function hoverOpen(e: React.PointerEvent, id: MenuId) {
    if (e.pointerType !== "mouse") return;
    clearTimer();
    setOpen(id);
  }
  function hoverClose(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    clearTimer();
    timer.current = setTimeout(() => setOpen(null), 160);
  }
  function close() {
    setOpen(null);
    setMobileOpen(false);
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (href: string) =>
    `py-2 transition-colors hover:text-brand ${
      isActive(href) ? "text-brand" : "text-navy-900"
    }`;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-silver-200/80 bg-white/95 shadow-[0_8px_30px_rgba(8,21,47,.04)] backdrop-blur-xl"
    >
      <div className={`${wrap} flex items-center justify-between py-3.5`}>
        <Link href="/" onClick={close} aria-label="Quozira home" className="group inline-flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-[#1748cb] text-white shadow-lg shadow-brand/20 transition-transform group-hover:-rotate-3">
            <svg aria-hidden="true" viewBox="0 0 32 32" className="h-7 w-7" fill="none">
              <path d="M16 4.5a11.5 11.5 0 1 0 8.13 19.63L16 16" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M18.5 16h9M23 11.5l4.5 4.5-4.5 4.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-[1.35rem] font-bold tracking-[-0.045em] text-navy-950">Quozira<span className="text-brand">.</span></span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-4 text-sm font-semibold xl:gap-6">
            <li>
              <Link href="/about" onClick={close} className={linkClass("/about")}>
                About
              </Link>
            </li>

            {(["services", "industries"] as MenuId[]).map((id) => (
              <li
                key={id}
                onPointerEnter={(e) => hoverOpen(e, id)}
                onPointerLeave={hoverClose}
              >
                <button
                  type="button"
                  aria-expanded={open === id}
                  aria-controls={`menu-${id}`}
                  onClick={() => setOpen(open === id ? null : id)}
                  className={`inline-flex items-center gap-1.5 py-2 transition-colors hover:text-brand ${
                    isActive(`/${id}`) || open === id ? "text-brand" : "text-navy-900"
                  }`}
                >
                  {id === "services" ? "Services" : "Industries"}
                  <Chevron open={open === id} />
                </button>

                {open === id && (
                  <div
                    id={`menu-${id}`}
                    className="animate-menu absolute inset-x-0 top-full border-y border-silver-200 bg-white shadow-[0_24px_50px_rgba(8,21,47,.12)]"
                  >
                    {id === "services" ? (
                      <>
                        <div className={`${wrap} grid gap-10 py-10 lg:grid-cols-4`}>
                          {capabilities.map((c) => (
                            <div key={c.id}>
                              <Link
                                href={`/services#${c.id}`}
                                onClick={close}
                                className="font-semibold hover:text-brand"
                              >
                                {c.title}
                              </Link>
                              <p className="mt-1 text-sm leading-6 text-ink-soft">{c.text}</p>
                              <ul className="mt-4 space-y-2.5 border-t border-silver-200 pt-4">
                                {services
                                  .filter((s) => s.capability === c.id)
                                  .map((s) => (
                                    <li key={s.slug}>
                                      <Link
                                        href={`/services/${s.slug}`}
                                        onClick={close}
                                        className="text-sm hover:text-brand"
                                      >
                                        {s.title}
                                      </Link>
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-silver-200 bg-silver-50">
                          <div className={`${wrap} py-4`}>
                            <Link
                              href="/services"
                              onClick={close}
                              className="text-sm font-semibold text-brand hover:text-brand-dark"
                            >
                              View all services →
                            </Link>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <ul className={`${wrap} grid gap-x-10 gap-y-4 py-10 sm:grid-cols-2 lg:grid-cols-4`}>
                          {industries.map((i) => (
                            <li key={i.slug}>
                              <Link
                                href={`/industries/${i.slug}`}
                                onClick={close}
                                className="block rounded-md p-2 hover:bg-mist"
                              >
                                <span className="block font-semibold">{i.title}</span>
                                <span className="mt-1 block text-sm leading-5 text-ink-soft">
                                  {i.description}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="border-t border-silver-200 bg-silver-50">
                          <div className={`${wrap} py-4`}>
                            <Link
                              href="/industries"
                              onClick={close}
                              className="text-sm font-semibold text-brand hover:text-brand-dark"
                            >
                              View all industries →
                            </Link>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </li>
            ))}

            {plainLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close} className={linkClass(l.href)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/contact"
          onClick={close}
          className="hidden rounded-full bg-brand px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand/20 transition hover:-translate-y-0.5 hover:bg-brand-dark lg:inline-block"
        >
          Contact us
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-full border border-silver-300 bg-white px-4 py-2 text-sm font-bold text-navy-950 transition hover:border-brand hover:text-brand lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile panel */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="animate-menu max-h-[80vh] overflow-y-auto border-t border-silver-200 bg-white shadow-xl lg:hidden"
        >
          <ul className={`${wrap} divide-y divide-silver-200 py-2`}>
            <li>
              <Link href="/about" onClick={close} className="block py-4 font-medium">
                About
              </Link>
            </li>

            <li>
              <details>
                <summary className="cursor-pointer list-none py-4 font-semibold">Services</summary>
                <ul className="space-y-3 pb-4 pl-4">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} onClick={close} className="text-ink-soft">
                        {s.title}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/services" onClick={close} className="font-semibold text-brand">
                      View all services
                    </Link>
                  </li>
                </ul>
              </details>
            </li>

            <li>
              <details>
                <summary className="cursor-pointer list-none py-4 font-semibold">Industries</summary>
                <ul className="space-y-3 pb-4 pl-4">
                  {industries.map((i) => (
                    <li key={i.slug}>
                      <Link href={`/industries/${i.slug}`} onClick={close} className="text-ink-soft">
                        {i.title}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/industries" onClick={close} className="font-semibold text-brand">
                      View all industries
                    </Link>
                  </li>
                </ul>
              </details>
            </li>

            {plainLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close} className="block py-4 font-medium">
                  {l.label}
                </Link>
              </li>
            ))}

            <li><Link href="/management" onClick={close} className="block py-4 font-medium">Management</Link></li>
            <li><Link href="/projects" onClick={close} className="block py-4 font-medium">Projects</Link></li>
            <li><Link href="/why-quozira" onClick={close} className="block py-4 font-medium">Why Quozira</Link></li>

            <li className="py-4">
              <Link
                href="/contact"
                onClick={close}
                className="block rounded-md bg-brand px-6 py-3 text-center font-semibold text-white"
              >
                Contact us
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}