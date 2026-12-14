"use client";

import { useState } from "react";

const field =
  "mt-2 w-full rounded-md border border-silver-300 bg-white px-4 py-3 text-navy-900 placeholder:text-silver-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

export default function CareersForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        body: new FormData(form),
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(data.message || "We could not submit your application. Please try again.");
        return;
      }

      setStatus("sent");
      setMessage(data.message || "Thank you. Your application has been received.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("We could not submit your application. Please try again.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6"
      encType="multipart/form-data"
    >
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="career-name" className="font-semibold">Full name</label>
          <input id="career-name" name="name" required maxLength={120} autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="career-email" className="font-semibold">Email address</label>
          <input id="career-email" name="email" required type="email" maxLength={254} autoComplete="email" className={field} />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="career-phone" className="font-semibold">Phone number</label>
          <input id="career-phone" name="phone" maxLength={40} autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor="career-position" className="font-semibold">Position of interest</label>
          <input id="career-position" name="position" required maxLength={120} className={field} placeholder="Role or general interest" />
        </div>
      </div>
      <div>
        <label htmlFor="career-message" className="font-semibold">Tell us about your experience</label>
        <textarea id="career-message" name="message" required minLength={20} maxLength={4000} rows={7} className={field} />
      </div>
      <div>
        <label htmlFor="career-cv" className="font-semibold">CV or resume</label>
        <input
          id="career-cv"
          name="cv"
          required
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="mt-2 block w-full rounded-md border border-silver-300 bg-white px-4 py-3 file:mr-4 file:border-0 file:bg-brand-pale file:px-4 file:py-2 file:font-semibold file:text-brand"
        />
        <p className="mt-2 text-sm text-ink-soft">PDF, DOC or DOCX. Maximum 5 MB.</p>
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-md bg-brand px-8 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? "Submitting…" : "Submit application"}
      </button>
      {message && (
        <p
          role="status"
          className={status === "error" ? "text-sm font-semibold text-red-700" : "text-sm font-semibold text-brand"}
        >
          {message}
        </p>
      )}
    </form>
  );
}
