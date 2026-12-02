export interface Article {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const articles: Article[] = [
  {
    slug: "questions-before-outsourcing-customer-care",
    title: "Four questions to answer before you outsource customer care",
    category: "Customer care",
    date: "4 November 2026",
    readTime: "4 min read",
    summary:
      "Outsourcing customer support works best when expectations, channels, escalation paths, and service standards are clear from day one.",
    sections: [
      {
        heading: "Why preparation matters before handing over customer conversations",
        paragraphs: [
          "Customer care is often the most visible part of a business. When customers reach out by phone, email, live chat, or messaging, they expect clear answers and respectful follow-through without feeling passed around.",
          "Before bringing on an external support team, leadership should align on what success looks like so new agents can represent the brand accurately from week one.",
        ],
      },
      {
        heading: "Four practical questions to settle early",
        paragraphs: [
          "Use these four questions as a checklist before launching outsourced customer care:",
        ],
        bullets: [
          "Which channels matter most right now? Define whether customers mainly use phone, email, live chat, or messaging apps, and set realistic response expectations for each.",
          "What can be resolved on the first contact vs. escalated? Give support teams clear boundaries and fast escalation paths for billing, technical, or policy exceptions.",
          "How should tone and brand voice sound? Document real examples of helpful replies—and common mistakes to avoid—so every interaction feels consistent.",
          "How will quality and customer sentiment be reviewed? Agree on weekly review habits rather than waiting for complaints to pile up.",
        ],
      },
      {
        heading: "Starting with clarity",
        paragraphs: [
          "A strong support partnership does not require overcomplicating day one. Start with a focused scope, clear playbooks, and regular feedback loops, then expand coverage as your volume and workflows mature.",
        ],
      },
    ],
  },
  {
    slug: "measuring-service-quality",
    title: "Measuring service quality without drowning in metrics",
    category: "Quality",
    date: "11 November 2026",
    readTime: "4 min read",
    summary:
      "Tracking dozens of charts rarely improves customer experience. A small set of practical indicators keeps teams focused on real resolution.",
    sections: [
      {
        heading: "When too many numbers hide what customers actually experience",
        paragraphs: [
          "It is easy to build dashboards full of average handle times, ticket counts, and secondary ratios that look busy on paper while missing whether a customer actually got their problem solved.",
          "Effective quality assurance balances speed and efficiency with empathy, accuracy, and clear communication.",
        ],
      },
      {
        heading: "Keep your core scorecard focused",
        paragraphs: [
          "Instead of tracking every possible metric at once, anchor reviews around a few high-signal areas:",
        ],
        bullets: [
          "Resolution quality: Did the customer leave with a complete, accurate answer or a clear next step?",
          "Responsiveness within agreed windows: Are urgent requests and time-sensitive queues handled promptly?",
          "Repeat contact patterns: Are the same issues coming back multiple times because of root-cause gaps?",
          "Actionable coaching notes: Convert scorecards into specific examples teams can practice—not just numbers on a slide.",
        ],
      },
      {
        heading: "Turning reviews into steady improvement",
        paragraphs: [
          "Plain-language weekly reviews help managers spot friction early, update help guides or workflows, and keep service standards steady as the business grows.",
        ],
      },
    ],
  },
  {
    slug: "what-a-good-service-plan-includes",
    title: "What a good service plan includes",
    category: "Operations",
    date: "18 November 2026",
    readTime: "4 min read",
    summary:
      "A written service plan turns good intentions into day-to-day reliability by spelling out scope, hours, ownership, and reporting.",
    sections: [
      {
        heading: "Putting day-to-day operations in writing",
        paragraphs: [
          "Most service misunderstandings do not come from bad intent—they happen when assumptions go unspoken. A clear service plan gives both the client and the delivery team a shared reference point.",
        ],
      },
      {
        heading: "Essential elements of a practical service plan",
        paragraphs: [
          "Whether you are setting up customer support, back-office operations, or business administration, a solid plan covers:",
        ],
        bullets: [
          "Defined scope and workflows: Exactly which tasks, queues, or administrative processes are included—and which stay internal.",
          "Operating hours and coverage: Clear schedules, time zones, and peak-period plans so nothing slips through the cracks.",
          "Clear ownership and escalation rules: Named points of contact and exact steps when an issue needs urgent attention.",
          "Cadence for reporting and check-ins: Predictable summaries highlighting volume, completed work, bottlenecks, and upcoming priorities.",
        ],
      },
      {
        heading: "A living agreement that adapts with you",
        paragraphs: [
          "A good service plan is not locked away in a folder. Revisiting it periodically ensures your workflows, staffing, and reporting stay aligned with how your business actually operates.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}