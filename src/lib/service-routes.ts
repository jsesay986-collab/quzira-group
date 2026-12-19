export type ServiceRoute = {
  catalogSlug: string;
  title: string;
  summary: string;
};

export const serviceRouteAliases: Record<string, ServiceRoute> = {
  "customer-care": {
    catalogSlug: "customer-care",
    title: "Customer Care",
    summary:
      "Customer support through WhatsApp, email, social media, website chat and other communication channels.",
  },
  "customer-experience": {
    catalogSlug: "customer-care",
    title: "Customer Experience Management",
    summary:
      "Improve customer satisfaction through communication standards, feedback, follow-up and service quality.",
  },
  "business-process-outsourcing": {
    catalogSlug: "business-process-outsourcing",
    title: "Business Process Outsourcing (BPO) Services in Africa",
    summary:
      "BPO services in Senegal and across Africa, including customer service outsourcing, call centre services and back-office operations.",
  },
  "workforce-operations": {
    catalogSlug: "operations-management",
    title: "Workforce and Operations Support",
    summary:
      "Support workforce coordination, daily operations, scheduling, documentation and process organisation.",
  },
  "quality-reporting": {
    catalogSlug: "quality-assurance-reporting",
    title: "Quality Assurance and Reporting",
    summary:
      "Review service quality, monitor performance and prepare reports that help organisations improve.",
  },
  "digital-solutions": {
    catalogSlug: "digital-business-support",
    title: "Digital Solutions",
    summary:
      "Practical digital business support for communication tools, workflow organisation and appropriate automation.",
  },
  "ai-assisted-customer-service": {
    catalogSlug: "ai-assisted-customer-service",
    title: "AI-Assisted Customer Service",
    summary:
      "Explore AI-assisted customer service workflows for routine enquiries, using approved information, human review and clear escalation.",
  },
  "technical-support": {
    catalogSlug: "digital-business-support",
    title: "Technical Support and IT Helpdesk",
    summary:
      "Explore first-level technical support, user assistance and helpdesk coordination delivered to an agreed scope.",
  },
  "virtual-assistant-services": {
    catalogSlug: "business-administration",
    title: "Virtual Assistant Services",
    summary:
      "Discuss administrative assistance, email, calendar, document and data-entry support for agreed business workflows.",
  },
  "sales-support": {
    catalogSlug: "operations-management",
    title: "Sales Support and Lead Generation",
    summary:
      "Explore lead, appointment, follow-up and CRM administration support shaped around approved customer communications.",
  },
  "ecommerce-operations": {
    catalogSlug: "operations-management",
    title: "E-commerce Operations",
    summary:
      "Discuss order, tracking, returns, product-listing and e-commerce support processes with a clearly agreed scope.",
  },
  "multilingual-support": {
    catalogSlug: "customer-care",
    title: "Multilingual Customer Support",
    summary:
      "Explore customer communication in languages agreed with Quozira, subject to language capability and availability.",
  },
  "finance-back-office": {
    catalogSlug: "accounting-bookkeeping",
    title: "Finance and Back-office Support",
    summary:
      "Explore bookkeeping administration, invoice processing and financial record support with appropriately qualified review where required.",
  },
};
