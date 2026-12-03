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
    catalogSlug: "business-administration",
    title: "Business Process Outsourcing",
    summary:
      "Outsource selected administrative, customer service and operational tasks to a dependable support team.",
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
};
