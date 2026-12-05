import { SITE } from "@/lib/data";

export default function ContactEmails() {
  return (
    <div className="space-y-2">
      <p>
        General inquiries:{" "}
        <a href={`mailto:${SITE.email}`} className="text-brand underline">
          {SITE.email}
        </a>
      </p>
      <p>
        Customer support:{" "}
        <a href={`mailto:${SITE.supportEmail}`} className="text-brand underline">
          {SITE.supportEmail}
        </a>
      </p>
    </div>
  );
}