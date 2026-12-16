export const SITE = {
  name: "Quozira",
  email: "info@quozira.com",
  businessEmail: "business@quozira.com",
  supportEmail: "support@quozira.com",
  careersEmail: "careers@quozira.com",
  phone: "+221 33 123 45 67", // Update with actual phone number when available
  hours: "Available 24 hours a day, 7 days a week",
  location: "Dakar, Senegal", // Update with actual address after business registration
};


/* ----------------------------- Services ----------------------------- */

export const capabilities = [
  { id: "engage", title: "Engage customers", text: "Support and relationships across every channel." },
  { id: "operate", title: "Run operations", text: "Reliable everyday work behind the scenes." },
  { id: "assure", title: "Assure quality", text: "Standards, measurement and improvement." },
  { id: "enable", title: "Enable with technology", text: "Practical tools that fit your workflow." },
];

export type Service = {
  slug: string;
  title: string;
  capability: string;
  summary: string;
  intro: string;
  offerings: string[];
  benefits: string[];
};

export const services: Service[] = [
  {
    slug: "customer-care",
    title: "Customer care",
    capability: "engage",
    summary: "Telephone, email, live chat and messaging support delivered by trained agents.",
    intro:
      "Your customers expect clear answers from people who understand your business. Our agents handle enquiries across the channels you choose, following your guidelines, your tone of voice and your escalation rules.",
    offerings: [
      "Inbound and outbound customer support",
      "Telephone, email and live chat assistance",
      "Customer enquiries and complaint handling",
      "Multilingual communication, in the languages agreed with you",
    ],
    benefits: [
      "One consistent voice across every channel",
      "Clear escalation to your team when a case needs it",
      "Regular reporting on volumes, response times and customer feedback",
    ],
  },
  {
    slug: "customer-experience",
    title: "Customer experience management",
    capability: "engage",
    summary: "Understand how customers experience your service and improve it step by step.",
    intro:
      "Good service is more than answering questions quickly. We look at the whole journey, from first contact to resolution, and help you find the points where customers lose patience or trust.",
    offerings: [
      "Customer engagement and relationship support",
      "Customer satisfaction monitoring",
      "Complaint resolution and escalation",
      "Feedback collection and retention support",
    ],
    benefits: [
      "A clearer picture of where customers get stuck",
      "Practical recommendations, prioritised by impact",
      "Feedback that reaches the people who can act on it",
    ],
  },
  {
    slug: "business-process-outsourcing",
    title: "Business process outsourcing",
    capability: "operate",
    summary: "Back-office and administrative work handled reliably, so your team can focus.",
    intro:
      "Routine operational work takes time that your team could spend on growth. We take on well-defined processes and run them to agreed quality standards, with a named contact for day-to-day questions.",
    offerings: [
      "Back-office and administrative support",
      "Data entry and document processing",
      "Order and request processing",
      "Workflow and operational coordination",
    ],
    benefits: [
      "Defined processes with agreed quality checks",
      "Capacity that can be adjusted as your workload changes",
      "A single point of contact for day-to-day questions",
    ],
  },
  {
    slug: "workforce-operations",
    title: "Workforce and operations support",
    capability: "operate",
    summary: "Planning, coaching and supervision behind every service we run.",
    intro:
      "Consistent service depends on well-organised teams. We plan coverage around your opening hours and busy periods, and supervise delivery so that standards hold from the first day.",
    offerings: [
      "Workforce planning and scheduling",
      "Training and coaching coordination",
      "Attendance and productivity monitoring",
      "Service delivery supervision",
    ],
    benefits: [
      "Teams briefed on your products and policies before launch",
      "Coverage planned around your hours and peaks",
      "Supervisors accountable for day-to-day performance",
    ],
  },
  {
    slug: "quality-reporting",
    title: "Quality assurance and reporting",
    capability: "assure",
    summary: "Clear information on how your service performs, and what to do about it.",
    intro:
      "You should never have to guess how your customers are being served. We review real interactions against agreed standards and report on what we find in plain language.",
    offerings: [
      "Customer interaction quality reviews",
      "Service performance monitoring",
      "Customer satisfaction reporting",
      "Operational performance analysis",
    ],
    benefits: [
      "Agreed quality standards, reviewed regularly",
      "Plain-language reports without unnecessary metrics",
      "Coaching based on real interactions",
    ],
  },
  {
    slug: "digital-solutions",
    title: "Digital solutions",
    capability: "enable",
    summary: "Practical tools that fit how your business already works.",
    intro:
      "Technology should make service easier for customers and for your team. We help you choose, set up and introduce tools that suit your size and workflow, and we keep people at the centre of every customer interaction.",
    offerings: [
      "CRM and ticketing system set-up",
      "Digital workflow improvement",
      "Automation of routine customer service tasks",
      "Exploration of AI-assisted support tools, always alongside our people",
    ],
    benefits: [
      "Tools chosen to fit your needs, not the other way round",
      "Automation limited to routine work, with people handling the rest",
      "Careful introduction so teams and customers are comfortable",
    ],
  },
  {
    slug: "ai-assisted-customer-service",
    title: "AI-assisted customer service",
    capability: "enable",
    summary:
      "Use carefully scoped AI assistance for routine customer support, with people reviewing responses and handling complex needs.",
    intro:
      "AI can help organise repetitive customer service work, but it should use approved information and remain subject to human review. We help teams define suitable workflows, escalation rules and quality checks before using them with customers.",
    offerings: [
      "AI-assisted reply drafting and suggested responses",
      "Frequently asked question and message categorisation support",
      "Human review and escalation procedures",
      "Testing and quality reviews for approved workflows",
    ],
    benefits: [
      "Less repetitive work for customer support teams",
      "More organised enquiries and follow-up",
      "Human attention for complex or sensitive customer needs",
    ],
  },
  {
    slug: "technical-support",
    title: "Technical support and IT helpdesk",
    capability: "engage",
    summary: "First-level user assistance and helpdesk coordination for agreed products and processes.",
    intro:
      "Where scope is agreed, Quozira can coordinate first-level technical enquiries, collect useful information and route issues to the organisation responsible for resolution.",
    offerings: [
      "First-level user and account assistance",
      "Ticket creation and status coordination",
      "Common issue triage and approved guidance",
      "Escalation to the client's technical team",
    ],
    benefits: [
      "Organised handling of routine technical enquiries",
      "Clearer ticket information for specialist teams",
      "A defined route for issues outside agreed scope",
    ],
  },
  {
    slug: "virtual-assistant-services",
    title: "Virtual assistant services",
    capability: "operate",
    summary: "Reliable administrative support for email, calendars, documents and recurring coordination.",
    intro:
      "Quozira can discuss practical virtual-assistant support for approved administrative tasks, with access and responsibilities confirmed before work begins.",
    offerings: [
      "Email and calendar management",
      "Appointment coordination",
      "Document preparation and data entry",
      "Business research and follow-up",
    ],
    benefits: [
      "Less administrative pressure on internal staff",
      "More consistent follow-up",
      "Clear records of completed work",
    ],
  },
  {
    slug: "sales-support",
    title: "Sales support and lead generation",
    capability: "operate",
    summary: "Structured lead, appointment, follow-up and CRM administration within approved sales guidance.",
    intro:
      "Sales support can be shaped around approved target criteria, scripts and communication rules. Quozira does not imply a guaranteed pipeline or sales result.",
    offerings: [
      "Lead research and qualification",
      "Appointment setting",
      "Outbound follow-up",
      "CRM record administration",
    ],
    benefits: [
      "More organised sales activity",
      "Consistent use of approved information",
      "Clear follow-up records",
    ],
  },
  {
    slug: "ecommerce-operations",
    title: "E-commerce operations",
    capability: "operate",
    summary: "Administrative support for orders, tracking, returns and agreed e-commerce workflows.",
    intro:
      "Quozira can help organise routine e-commerce administration according to client-approved processes and system access.",
    offerings: [
      "Order and shipment enquiry handling",
      "Returns and refund coordination",
      "Product listing administration",
      "E-commerce customer communication",
    ],
    benefits: [
      "More organised order enquiries",
      "Consistent customer communication",
      "Clear handover of exceptions",
    ],
  },
  {
    slug: "multilingual-support",
    title: "Multilingual customer support",
    capability: "engage",
    summary: "Customer communication in languages agreed with Quozira, subject to availability and capability.",
    intro:
      "Language support will only be offered for languages and channels where appropriately capable resources are confirmed for the engagement.",
    offerings: [
      "English and French support subject to availability",
      "Approved multichannel communication",
      "International enquiry coordination",
      "Translation escalation for specialist matters",
    ],
    benefits: [
      "Consistent approved information across languages",
      "Clear language expectations from the start",
      "Human escalation for complex cases",
    ],
  },
  {
    slug: "finance-back-office",
    title: "Finance and back-office support",
    capability: "operate",
    summary: "Administrative finance support for invoices, records and agreed bookkeeping workflows.",
    intro:
      "Quozira can support document organisation and administrative finance processes. Regulated accounting, tax and financial advice requires appropriately qualified professionals.",
    offerings: [
      "Invoice administration",
      "Accounts payable and receivable coordination",
      "Expense and financial record organisation",
      "Bookkeeping assistance and financial data entry",
    ],
    benefits: [
      "More organised financial information",
      "Better tracking of administrative tasks",
      "Clear handover to qualified reviewers",
    ],
  },
];

/* ----------------------------- Scenarios -----------------------------
   These are ILLUSTRATIVE scenarios, not real client results. Replace them
   with real case studies as your projects complete.
---------------------------------------------------------------------- */

export type Scenario = {
  title: string;
  sector: string;
  challenge: string;
  approach: string[];
  expect: string[];
};

export const scenarios: Scenario[] = [
  {
    title: "Launching multichannel support for a growing online retailer",
    sector: "Retail and e-commerce",
    challenge:
      "Customer questions arrive by email, chat and social media and are handled by a small team that cannot keep up at peak times.",
    approach: [
      "Map the most common contact reasons and agree answers and escalation rules",
      "Brief and train a dedicated support team on products and tone of voice",
      "Start with email and chat, then add telephone and messaging",
    ],
    expect: ["Faster first responses", "More consistent answers across channels", "A monthly view of what customers ask about most"],
  },
  {
    title: "Bringing order to complaint handling in a financial services firm",
    sector: "Banking and finance",
    challenge:
      "Complaints are logged in different places, follow different routes and are hard to report on.",
    approach: [
      "Agree a single complaint procedure with the client's compliance team",
      "Set up a shared ticketing process with clear ownership and deadlines",
      "Review a sample of cases every month against agreed standards",
    ],
    expect: ["One clear route for every complaint", "Better visibility for managers", "Lessons that feed back into the service"],
  },
  {
    title: "Setting up back-office support for a travel company's busy season",
    sector: "Travel and tourism",
    challenge:
      "Booking changes and document processing pile up each season, slowing responses to travellers.",
    approach: [
      "Document the booking-change process step by step",
      "Plan staffing around the expected peaks",
      "Agree daily check-ins during the busiest weeks",
    ],
    expect: ["Booking changes processed within agreed times", "Less pressure on the client's own team", "A written process that can be reused each year"],
  },
];

/* ----------------------------- Insights ----------------------------- */

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  sections: { heading: string; text: string }[];
};

export const articles: Article[] = [
  {
    slug: "questions-before-outsourcing-customer-care",
    title: "Four questions to answer before you outsource customer care",
    category: "Customer care",
    date: "2026-11-04",
    readTime: "3 min read",
    excerpt: "A little preparation makes the first months with a service partner far smoother.",
    sections: [
      {
        heading: "What should customers feel?",
        text: "Before comparing providers, describe the experience you want. Is it speed, warmth, precision, or a mix? A partner can only follow standards that have been put into words, so write down your tone of voice, your rules for refunds and exceptions, and the moments when a customer should always reach someone on your own team.",
      },
      {
        heading: "Which work should be handed over?",
        text: "Not every contact needs to be outsourced. Many companies begin with routine enquiries and keep sensitive or high-value cases in-house. A clear boundary makes training easier and protects your most important relationships.",
      },
      {
        heading: "How will you measure service?",
        text: "Choose a small number of measures that matter to you, such as response time, first-contact resolution and customer satisfaction, and agree how they will be reported. Too many measures hide what is important.",
      },
      {
        heading: "What does the first ninety days look like?",
        text: "Expect a learning period. Agree who answers questions during launch, how feedback is shared and when you will review the plan together. A written plan avoids surprises on both sides.",
      },
    ],
  },
  {
    slug: "measuring-service-quality",
    title: "Measuring service quality without drowning in metrics",
    category: "Quality",
    date: "2026-11-11",
    readTime: "3 min read",
    excerpt: "The best quality programmes track a few things well and act on what they find.",
    sections: [
      {
        heading: "Pick measures linked to customer outcomes",
        text: "Response time, resolution and satisfaction tell you whether customers got what they needed. Measures such as call length can be useful for planning, but they say little about quality on their own.",
      },
      {
        heading: "Read real conversations",
        text: "Numbers show that something is wrong, not what. Reviewing a sample of real interactions against a clear checklist shows how agents handle difficult moments and where guidance is unclear.",
      },
      {
        heading: "Share results with the people doing the work",
        text: "Agents improve fastest when feedback is specific, timely and kind. Regular coaching conversations, based on real examples, do more than a monthly score.",
      },
      {
        heading: "Change something each cycle",
        text: "Every review should lead to at least one concrete action, such as updating an answer, clarifying a policy or retraining on a topic. Reports that change nothing soon lose their audience.",
      },
    ],
  },
  {
    slug: "what-a-good-service-plan-includes",
    title: "What a good service plan includes",
    category: "Operations",
    date: "2026-11-18",
    readTime: "3 min read",
    excerpt: "Agreeing the basics in writing is the cheapest way to avoid misunderstandings later.",
    sections: [
      {
        heading: "Scope and channels",
        text: "State exactly which enquiries and processes are covered and through which channels. Include what is out of scope, so nobody assumes otherwise.",
      },
      {
        heading: "Hours and expected volumes",
        text: "Record opening hours, expected volumes and known busy periods. This allows coverage to be planned properly and revisited when reality differs from the estimate.",
      },
      {
        heading: "Escalation and approvals",
        text: "Decide who can approve refunds, exceptions and special cases, and how quickly they will respond. Agents should never have to improvise on sensitive decisions.",
      },
      {
        heading: "Reporting and review",
        text: "Agree what will be reported, how often and who will attend the review. A short regular meeting keeps both sides informed and makes changes easy to agree.",
      },
    ],
  },
  {
    slug: "automation-and-people-in-customer-support",
    title: "Automation and people in customer support: finding the balance",
    category: "Technology",
    date: "2026-11-25",
    readTime: "3 min read",
    excerpt: "Technology works best on routine tasks, and people matter most when customers are worried.",
    sections: [
      {
        heading: "Where automation helps",
        text: "Routine, repetitive questions such as order status, opening hours or password resets are good candidates. Automating them can shorten waiting times and free agents for more demanding conversations.",
      },
      {
        heading: "Where people matter",
        text: "Complaints, emotional situations and complex problems need judgement and empathy. Customers should be able to reach a person without difficulty whenever they ask.",
      },
      {
        heading: "Introduce it carefully",
        text: "Test new tools with a small group, listen to feedback and always provide a clear route to a person. Customers forgive limits in technology, but not being trapped by it.",
      },
      {
        heading: "Keep reviewing",
        text: "Look at where customers abandon automated flows or ask for an agent, and use that to improve the tool or decide that a task is better handled by people.",
      },
    ],
  },
];

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}