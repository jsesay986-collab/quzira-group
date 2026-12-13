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
        Business &amp; partnerships:{" "}
        <a href={`mailto:${SITE.businessEmail}`} className="text-brand underline">
          {SITE.businessEmail}
        </a>
      </p>
      <p>
        Client support:{" "}
        <a href={`mailto:${SITE.supportEmail}`} className="text-brand underline">
          {SITE.supportEmail}
        </a>
      </p>
      <p>
        Careers:{" "}
        <a href={`mailto:${SITE.careersEmail}`} className="text-brand underline">
          {SITE.careersEmail}
        </a>
      </p>
    </div>
  );
}