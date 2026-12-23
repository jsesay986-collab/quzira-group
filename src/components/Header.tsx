"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { capabilities, services } from "@/lib/data";
import { industries } from "@/lib/industries-data";
import { wrap } from "@/lib/ui";
import LanguageSelector from "@/components/LanguageSelector";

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
  { label: "whyQuozira", href: "/why-quozira" },
  { label: "careers", href: "/careers" },
  { label: "insights", href: "/insights" },
  { label: "contact", href: "/contact" },
] as const;

export default function Header() {
  const locale = useLocale();
  const tCommon = useTranslations("common");
  const tNav = useTranslations("nav");
  const pathname = usePathname();
  const localePrefix = `/${locale}`;
  const localizedPathname =
    pathname === localePrefix
      ? "/"
      : pathname.startsWith(`${localePrefix}/`)
        ? pathname.slice(localePrefix.length)
        : pathname;
  const route = (href: string) => `/${locale}${href === "/" ? "" : href}`;
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const isActive = (href: string) =>
    href === "/"
      ? localizedPathname === "/"
      : localizedPathname === href || localizedPathname.startsWith(`${href}/`);

  const isHome = localizedPathname === "/";
  const isTransparent = isHome && !scrolled;

  const linkClass = (href: string) => {
    const base = "py-2 transition-colors";
    if (isTransparent) {
      return `${base} hover:text-brand-light ${isActive(href) ? "text-brand-light" : "text-white"}`;
    }
    return `${base} hover:text-brand ${isActive(href) ? "text-brand" : "text-navy-900"}`;
  };

  const headerClass = isTransparent
    ? "sticky top-0 z-50 border-b border-white/40 bg-white/78 shadow-[0_8px_30px_rgba(8,21,47,.06)] backdrop-blur-xl"
    : "sticky top-0 z-50 border-b border-silver-200/80 bg-white/95 shadow-[0_8px_30px_rgba(8,21,47,.04)] backdrop-blur-xl";

  return (
    <header
      ref={headerRef}
      className={headerClass}
    >
      <div className={`${wrap} flex items-center justify-between py-3.5`}>
        <Link href={route("/")} onClick={close} aria-label="QUOZIRA home" className="inline-flex items-center">
          <div
            className={`rounded-xl border px-2 py-1 shadow-[0_8px_28px_rgba(5,16,38,.18)] backdrop-blur-xl ${
              isTransparent
                ? "border-white/20 bg-white/[0.10]"
                : "border-silver-200/80 bg-white/85"
            }`}
          >
            <Image
              src="/quozira-header-high-quality.png"
              alt="QUOZIRA Official Logo"
              width={1183}
              height={294}
              loading="eager"
              className="h-11 w-auto sm:h-12"
            />
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-3 text-[13px] font-semibold xl:gap-5 xl:text-sm">
            <li>
              <Link href={route("/")} onClick={close} className={linkClass("/")}>
                {tCommon("home")}
              </Link>
            </li>

            <li>
              <Link href={route("/about")} onClick={close} className={linkClass("/about")}>
                {tCommon("about")}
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
                  className={`inline-flex items-center gap-1.5 py-2 transition-colors ${
                    isTransparent
                      ? `hover:text-brand-light ${open === id ? "text-brand-light" : "text-white"}`
                      : `hover:text-brand ${open === id ? "text-brand" : "text-navy-900"}`
                  }`}
                >
                  {id === "services" ? tCommon("services") : tCommon("industries")}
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
                                href={route(`/services#${c.id}`)}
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
                                        href={`/${locale}/services/${s.slug}`}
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
                              href={`/${locale}/services`}
                              onClick={close}
                              className="text-sm font-semibold text-brand hover:text-brand-dark"
                            >
                              {tCommon("viewAllServices")} →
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
                                href={route(`/industries/${i.slug}`)}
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
                              href={route("/industries")}
                              onClick={close}
                              className="text-sm font-semibold text-brand hover:text-brand-dark"
                            >
                              {tCommon("viewAllIndustries")} →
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
              <li key={l.href} className={l.href === "/insights" ? "hidden xl:block" : undefined}>
                <Link href={route(l.href)} onClick={close} className={linkClass(l.href)}>
                  {tCommon(l.label)}
                </Link>
              </li>
            ))}

            <li className="hidden xl:block">
              <Link href={route("/management")} onClick={close} className={linkClass("/management")}>
                {tCommon("management")}
              </Link>
            </li>

            <li className="hidden xl:block">
              <Link href={route("/projects")} onClick={close} className={linkClass("/projects")}>
                {tCommon("projects")}
              </Link>
            </li>
          </ul>
        </nav>

        <Link
          href={route("/contact?type=client")}
          onClick={close}
          className={`hidden shrink-0 rounded-full px-4 py-2.5 text-[13px] font-bold shadow-lg transition hover:-translate-y-0.5 xl:px-5 xl:text-sm ${
            isTransparent
              ? "bg-white text-navy-950 shadow-white/20 hover:bg-silver-50"
              : "bg-brand text-white shadow-brand/20 hover:bg-brand-dark"
          }`}
        >
          {tCommon("requestConsultation")}
        </Link>

        <div className="flex items-center gap-2">
          <LanguageSelector />

          {/* Mobile menu button */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition lg:hidden ${
              isTransparent
                ? "border-white/30 bg-white/10 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/20"
                : "border-silver-300 bg-white text-navy-950 hover:border-brand hover:text-brand"
            }`}
          >
            {mobileOpen ? tNav("close") : tNav("menu")}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="animate-menu max-h-[80vh] overflow-y-auto border-t border-silver-200 bg-white shadow-xl lg:hidden"
        >
          <ul className={`${wrap} divide-y divide-silver-200 py-2`}>
            <li>
              <Link href={route("/")} onClick={close} className="block py-4 font-medium">
                {tCommon("home")}
              </Link>
            </li>

            <li>
              <Link href={route("/about")} onClick={close} className="block py-4 font-medium">
                {tCommon("about")}
              </Link>
            </li>

            <li>
              <details>
                <summary className="cursor-pointer list-none py-4 font-semibold">{tCommon("services")}</summary>
                <ul className="space-y-3 pb-4 pl-4">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={route(`/services/${s.slug}`)} onClick={close} className="text-ink-soft">
                        {s.title}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href={route("/services")} onClick={close} className="font-semibold text-brand">
                      {tCommon("viewAllServices")}
                    </Link>
                  </li>
                </ul>
              </details>
            </li>

            <li>
              <details>
                <summary className="cursor-pointer list-none py-4 font-semibold">{tCommon("industries")}</summary>
                <ul className="space-y-3 pb-4 pl-4">
                  {industries.map((i) => (
                    <li key={i.slug}>
                      <Link href={route(`/industries/${i.slug}`)} onClick={close} className="text-ink-soft">
                        {i.title}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href={route("/industries")} onClick={close} className="font-semibold text-brand">
                      {tCommon("viewAllIndustries")}
                    </Link>
                  </li>
                </ul>
              </details>
            </li>

            {plainLinks.map((l) => (
              <li key={l.href}>
                <Link href={route(l.href)} onClick={close} className="block py-4 font-medium">
                  {tCommon(l.label)}
                </Link>
              </li>
            ))}

            <li><Link href={route("/careers")} onClick={close} className="block py-4 font-medium">Careers</Link></li>
            <li><Link href={route("/management")} onClick={close} className="block py-4 font-medium">{tCommon("management")}</Link></li>
            <li><Link href={route("/projects")} onClick={close} className="block py-4 font-medium">{tCommon("projects")}</Link></li>

            <li className="py-4">
              <Link
                href={route("/contact?type=client")}
                onClick={close}
                className="block rounded-full bg-brand px-6 py-3 text-center font-semibold text-white"
              >
                {tCommon("requestConsultation")}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}