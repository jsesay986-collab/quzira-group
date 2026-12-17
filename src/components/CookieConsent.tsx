"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type CookieConsent = "accept" | "reject" | null;

export default function CookieConsent() {
  const [consent, setConsent] = useState<CookieConsent>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("cookie-consent") as CookieConsent;
    if (saved) {
      setConsent(saved);
    }
  }, []);

  const handleAccept = () => {
    setConsent("accept");
    localStorage.setItem("cookie-consent", "accept");
  };

  const handleReject = () => {
    setConsent("reject");
    localStorage.setItem("cookie-consent", "reject");
  };

  if (!mounted || consent) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-silver-200 bg-white p-4 shadow-[0_-4px_20px_rgba(8,21,47,.1)] md:p-6">
      <div className={`${"mx-auto max-w-7xl"} flex flex-col gap-4 md:flex-row md:items-center md:justify-between`}>
        <div className="flex-1">
          <p className="text-sm leading-6 text-navy-950 md:text-base">
            We use cookies to improve your experience and analyse site usage. By continuing to browse, you agree to our use of cookies.
          </p>
          <div className="mt-2 flex flex-wrap gap-2 text-sm">
            <Link
              href="/cookies"
              className="text-brand hover:underline"
            >
              Cookies Policy
            </Link>
            <span className="text-silver-400">•</span>
            <Link
              href="/privacy"
              className="text-brand hover:underline"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleReject}
            className="rounded-full border border-silver-300 px-5 py-2.5 text-sm font-semibold text-navy-950 transition hover:bg-silver-50"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
