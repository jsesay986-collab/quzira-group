"use client";

import { useState } from "react";
import { SITE } from "@/lib/data";

const TYPES = [
  { value: "client", label: "Client enquiry" },
  { value: "partnership", label: "Partnership" },
  { value: "careers", label: "Careers" },
  { value: "general", label: "General question" },
];

const field =
  "mt-2 w-full rounded-md border border-silver-300 bg-white px-4 py-3 text-navy-900 placeholder:text-silver-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

export default function ContactForm({ defaultType }: { defaultType: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const type = TYPES.find((t) => t.value === f.get("type"))?.label ?? "Enquiry";
    const recipient =
      f.get("type") === "client"
        ? SITE.supportEmail
        : f.get("type") === "partnership"
          ? SITE.businessEmail
          : f.get("type") === "careers"
            ? SITE.careersEmail
            : SITE.email;
    const subject = `${type}: ${f.get("company") || f.get("name")}`;
    const body = [
      `Name: ${f.get("name")}`,
      `Company: ${f.get("company")}`,
      `Email: ${f.get("email")}`,
      "",
      `${f.get("message")}`,
    ].join("\n");

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-semibold">
            Your name
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="company" className="font-semibold">
            Company
          </label>
          <input id="company" name="company" autoComplete="organization" className={field} />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="font-semibold">
            Email address
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="type" className="font-semibold">
            Your enquiry is about
          </label>
          <select id="type" name="type" defaultValue={defaultType} className={field}>
            {TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="font-semibold">
          How can we help?
        </label>
        <textarea id="message" name="message" required rows={6} className={field} />
      </div>

      <button
        type="submit"
        className="rounded-md bg-brand px-8 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Send message
      </button>

      <p className="text-sm leading-6 text-ink-soft" role="status">
        {sent
          ? "Your email app should now open with your message ready to send. If nothing happened, please write to us directly at the address shown on this page."
          : "Sending opens your email app with your message ready to send."}
      </p>
    </form>
  );
}