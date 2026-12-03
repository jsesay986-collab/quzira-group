export interface InsightArticle {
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

export const insightArticles: InsightArticle[] = [
  {
    slug: "four-questions-before-you-outsource-customer-care",
    title: "Four questions to answer before you outsource customer care",
    category: "Customer care",
    date: "4 November 2026",
    readTime: "4 min read",
    summary:
      "Outsourcing customer support works best when expectations, channels, and escalation rules are clear before day one.",
    sections: [
      {
        heading: "1. Which channels actually need coverage right now?",
        paragraphs: [
          "Many organisations try to launch phone, email, live chat, and social messaging all at once. Starting with the channels your customers use most keeps quality high and costs predictable.",
        ],
        bullets: [
          "Map where enquiries come from today and which ones are urgent.",
          "Define clear response-time targets for each channel.",
        ],
      },
      {
        heading: "2. Where does support end and escalation begin?",
        paragraphs: [
          "Frontline teams should resolve routine requests quickly while knowing exact triggers for billing, technical, or policy escalations.",
        ],
        bullets: [
          "Document approval limits and refund/credit rules in plain language.",
          "Assign a clear owner on your team for escalated cases.",
        ],
      },
      {
        heading: "3. How will your team and Quozira stay aligned?",
        paragraphs: [
          "Shared notes, weekly check-ins, and a named point of contact prevent mixed messages and help new specialists ramp up smoothly.",
        ],
      },
      {
        heading: "4. What does good look like after the first 30 days?",
        paragraphs: [
          "Agree early on practical indicators—such as resolution quality, response speed, and recurring customer issues—so reviews stay focused on improvement.",
        ],
      },
    ],
  },
  {
    slug: "measuring-service-quality-without-drowning-in-metrics",
    title: "Measuring service quality without drowning in metrics",
    category: "Quality",
    date: "11 November 2026",
    readTime: "4 min read",
    summary:
      "Tracking dozens of charts rarely improves customer care. A small set of clear signals gives leaders what they actually need.",
    sections: [
      {
        heading: "Focus on signals tied to customer trust",
        paragraphs: [
          "Speed matters, but a fast answer that doesn't solve the problem creates repeat contact. Pair turnaround times with resolution accuracy and tone.",
        ],
        bullets: [
          "Review a sample of real interactions regularly rather than relying on averages alone.",
          "Look for root causes behind repeat tickets or complaints.",
        ],
      },
      {
        heading: "Turn reviews into coaching, not blame",
        paragraphs: [
          "Quality assurance works best when feedback helps team members handle edge cases with confidence and updates shared playbooks.",
        ],
      },
      {
        heading: "Keep reporting readable for busy decision-makers",
        paragraphs: [
          "Short, plain-language summaries highlighting wins, bottlenecks, and next actions are far easier to act on than dense spreadsheets.",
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
      "A strong service plan puts scope, hours, workflows, and accountability in writing before operations scale.",
    sections: [
      {
        heading: "Clear scope, hours, and responsibilities",
        paragraphs: [
          "Everyone should know what is in scope, what requires approval, and how peak periods or holidays are handled.",
        ],
        bullets: [
          "Operating hours, time zones, and coverage expectations.",
          "Standard operating procedures (SOPs) and knowledge-base links.",
          "Communication cadence and reporting schedule.",
        ],
      },
      {
        heading: "Room to adapt as your business grows",
        paragraphs: [
          "Customer volume and product workflows change over time. A good service plan includes regular reviews so processes stay practical and up to date.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): InsightArticle | undefined {
  return insightArticles.find((article) => article.slug === slug);
}