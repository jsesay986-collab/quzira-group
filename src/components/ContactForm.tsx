"use client";

import { useState } from "react";

const TYPES = [
  { value: "client", label: "Client enquiry" },
  { value: "partnership", label: "Partnership" },
  { value: "careers", label: "Careers" },
  { value: "general", label: "General question" },
];

const field =
  "mt-2 w-full rounded-md border border-silver-300 bg-white px-4 py-3 text-navy-900 placeholder:text-silver-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

export default function ContactForm({ defaultType }: { defaultType: string }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(data.message || "We could not submit your enquiry. Please try again.");
        return;
      }

      setStatus("sent");
      setMessage(data.message || "Thank you. Your enquiry has been received.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("We could not submit your enquiry. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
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

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="font-semibold">Phone number</label>
          <input id="phone" name="phone" maxLength={40} autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor="country" className="font-semibold">Country</label>
          <input id="country" name="country" maxLength={100} autoComplete="country-name" className={field} />
        </div>
      </div>

      {defaultType === "client" && (
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="industry" className="font-semibold">Industry</label>
            <select id="industry" name="industry" className={field} defaultValue="">
              <option value="" disabled>Select your industry</option>
              <option>Retail and e-commerce</option>
              <option>Banking and finance</option>
              <option>Telecoms and media</option>
              <option>Travel and tourism</option>
              <option>Technology and SaaS</option>
              <option>Healthcare</option>
              <option>Utilities</option>
              <option>Public services</option>
              <option>Logistics and transportation</option>
              <option>Education</option>
              <option>Hospitality</option>
              <option>Insurance</option>
              <option>Real estate</option>
              <option>Manufacturing</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="service" className="font-semibold">Service required</label>
            <select id="service" name="service" className={field} defaultValue="">
              <option value="" disabled>Select a service</option>
              <option>Customer support and customer experience</option>
              <option>Business process outsourcing</option>
              <option>Technical support and helpdesk</option>
              <option>Virtual assistant services</option>
              <option>Sales support</option>
              <option>E-commerce operations</option>
              <option>Finance and back-office support</option>
              <option>Quality assurance</option>
              <option>Digital solutions</option>
            </select>
          </div>
          <div>
            <label htmlFor="employees" className="font-semibold">Estimated team size</label>
            <input id="employees" name="employees" type="number" min="1" max="100000" className={field} placeholder="Number of agents or employees" />
          </div>
          <div>
            <label htmlFor="preferredContactTime" className="font-semibold">Preferred contact time</label>
            <select id="preferredContactTime" name="preferredContactTime" className={field} defaultValue="">
              <option value="" disabled>Select a time</option>
              <option>Morning (8am - 12pm)</option>
              <option>Afternoon (12pm - 5pm)</option>
              <option>Evening (5pm - 8pm)</option>
              <option>Any time</option>
            </select>
          </div>
          <div>
            <label htmlFor="startDate" className="font-semibold">Expected project start date</label>
            <input id="startDate" name="startDate" type="date" className={field} />
          </div>
          <div>
            <label htmlFor="communicationChannel" className="font-semibold">Preferred communication channel</label>
            <select id="communicationChannel" name="communicationChannel" className={field} defaultValue="">
              <option value="" disabled>Select a channel</option>
              <option>Email</option>
              <option>Phone call</option>
              <option>Video call</option>
              <option>No preference</option>
            </select>
          </div>
          <div>
            <label htmlFor="monthlyVolume" className="font-semibold">Estimated monthly volume</label>
            <select id="monthlyVolume" name="monthlyVolume" className={field} defaultValue="">
              <option value="" disabled>Select an approximate volume</option>
              <option>Under 500 interactions or tasks</option>
              <option>500 - 2,000 interactions or tasks</option>
              <option>2,000 - 10,000 interactions or tasks</option>
              <option>More than 10,000 interactions or tasks</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div>
            <label htmlFor="budgetRange" className="font-semibold">Indicative budget range</label>
            <select id="budgetRange" name="budgetRange" className={field} defaultValue="">
              <option value="" disabled>Select a range (optional)</option>
              <option>Under USD 1,000 per month</option>
              <option>USD 1,000 - 5,000 per month</option>
              <option>USD 5,000 - 15,000 per month</option>
              <option>More than USD 15,000 per month</option>
              <option>Prefer to discuss</option>
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="requirements" className="font-semibold">
          Business needs and project requirements
        </label>
        <textarea
          id="requirements"
          name="requirements"
          required
          minLength={20}
          maxLength={4000}
          rows={6}
          className={field}
          placeholder="Describe the customer or operational challenge, expected channels, volume, locations/time zones and the outcome you need."
        />
      </div>

      <div>
        <label htmlFor="comments" className="font-semibold">Additional comments</label>
        <textarea id="comments" name="comments" maxLength={2000} rows={4} className={field} />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-md bg-brand px-8 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? "Submitting…" : defaultType === "client" ? "Request a Business Consultation" : "Send message"}
      </button>

      {message && (
        <p role="status" className={status === "error" ? "text-sm font-semibold text-red-700" : "text-sm font-semibold text-brand"}>
          {message}
        </p>
      )}
    </form>
  );
}