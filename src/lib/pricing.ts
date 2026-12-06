export type PricingItem = {
  name: string;
  price: string;
  details: string;
};

export type PricingCategory = {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  items: PricingItem[];
};

export const FREE_TRIAL = {
  durationDays: 7,
  freeHours: 20,
  channels: "email, chat and messaging",
  onePerCompany: true,
} as const;

export const FREE_PILOT_STEPS = [
  "Tell us about your business and the volume you expect.",
  "We agree the pilot dates and scope in writing (an email is enough).",
  `Our agents handle your customers for up to ${FREE_TRIAL.durationDays} days.`,
  "You decide whether to continue and choose a plan.",
] as const;

export const FREE_PILOT_TERMS = [
  `1. Offer: Quozira offers new business customers a free pilot of up to ${FREE_TRIAL.durationDays} consecutive days and up to ${FREE_TRIAL.freeHours} agent hours, whichever comes first.`,
  `2. Eligibility: ${FREE_TRIAL.onePerCompany ? "One free pilot per company. " : ""}We may ask for the company name, a contact person and a business email before the pilot starts. Quozira may decline a pilot request at its discretion.`,
  `3. Scope: The pilot covers ${FREE_TRIAL.channels} support only. Telephone support, extended cover (evening, weekend and 24/7), reports, and digital or AI projects are not included unless agreed in writing.`,
  "4. Written agreement: Before the pilot starts, we confirm in writing the start date, end date, number of free hours, channels, and the plan and price that would apply if the customer continues.",
  "5. Hours: Hours beyond the free hours are not provided unless agreed in writing and billed at the agreed price. Unused free hours do not carry over or convert to credit.",
  "6. Customer responsibilities: The customer provides access to the tools, information and guidance our agents need, and a contact person who can answer questions during the pilot.",
  "7. Software and third-party costs: Software licences (such as a helpdesk or telephone system) and third-party costs are not included unless agreed in writing.",
  "8. After the pilot: There is no automatic charge. If the customer wants to continue, it confirms the chosen plan in writing and the service continues from the agreed date at the agreed price (billed monthly in advance, with a one-month minimum). If we do not receive written confirmation by the end of the pilot, the service stops.",
  "9. Confidentiality and data: Quozira handles customer information confidentially and only to deliver the service. The customer remains responsible for having the right to share its customers' information with us.",
  "10. Fair use: Quozira may end the pilot early if the service is misused, if the scope is exceeded, or if we cannot deliver the service as agreed. We will inform the customer in writing.",
  "11. No guarantee: The pilot is a trial of our service. We do not guarantee specific results, response volumes or customer outcomes during the pilot.",
  "12. Prices and taxes: Prices for continued service are indicative, exclude taxes, and are confirmed in the written quote.",
  "13. Changes: Quozira may update these terms. The terms agreed in writing for your pilot apply.",
  "14. Contact: info@quozira.com, available 24 hours a day, 7 days a week.",
] as const;

export const PRICING_OVERVIEW = {
  welcome:
    "Welcome to Quozira. This price list explains our services, what each one costs and how the price is built, so you can plan with confidence. All prices are in US dollars (USD).",
  approaches: [
    {
      title: "Pay-as-you-go (hourly)",
      text: "You pay for the agent hours worked, with a minimum of 40 hours per month. Best when your volume changes from month to month.",
    },
    {
      title: "Dedicated agent (monthly)",
      text: "A fixed monthly fee for one full-time agent (about 160 hours) working only for your business. Best for steady, predictable volume.",
    },
    {
      title: "Per resolved ticket",
      text: "You pay for each customer enquiry we fully resolve. Best for simple, repeatable enquiries.",
    },
    {
      title: "Projects and packages",
      text: "One-off fees or monthly packages for reviews, reports and digital work, with the scope agreed in writing.",
    },
  ],
  priceFactors: [
    {
      title: "Agent time:",
      text: "the hours our trained team spends on your customers or tasks.",
    },
    {
      title: "Supervision and quality:",
      text: "coaching, monitoring and reporting.",
    },
    {
      title: "Onboarding and training:",
      text: "learning your business, your standards and your tone.",
    },
    {
      title: "Channel and language:",
      text: "telephone costs more than chat, and French and English service is priced for bilingual agents.",
    },
    {
      title: "Hours and volume:",
      text: "out-of-hours cover and larger volumes change the number of agents needed.",
    },
  ],
  goodToKnow: [
    {
      label: "Onboarding fee:",
      text: "$150 to $300 for dedicated teams (we may waive it for a first pilot).",
    },
    {
      label: "Discount:",
      text: "5% to 10% for contracts of six months or more.",
    },
    {
      label: "Billing:",
      text: "monthly in advance, with a one-month minimum.",
    },
    {
      label: "Software licences:",
      text: "helpdesk and telephone system licences are extra unless agreed.",
    },
    {
      label: "Free pilot:",
      text: `up to ${FREE_TRIAL.durationDays} days and ${FREE_TRIAL.freeHours} hours of ${FREE_TRIAL.channels} support for new customers`,
    },
    {
      label: "",
      text: "Prices are indicative. We confirm a written quote after a short conversation about your needs.",
    },
  ],
} as const;

export const PRICE_LIST: PricingCategory[] = [
  {
    id: "customer-care",
    title: "1. CUSTOMER CARE",
    description:
      "Trained agents handling your customers by email, chat, messaging and telephone.",
    image: "/images/pricing/customer-care.jpg",
    alt: "Quozira agents handling customer chat",
    items: [
      {
        name: "Pay-as-you-go: email, chat and messaging",
        price: "$3 per agent hour",
        details:
          "Minimum 40 hours per month. Priced on agent time plus coordination and quality checks.",
      },
      {
        name: "Pay-as-you-go: telephone",
        price: "$5 per agent hour",
        details:
          "Minimum 40 hours per month. Higher than chat because voice needs more training, call monitoring and telephone costs.",
      },
      {
        name: "Starter package",
        price: "$120 per month",
        details: "40 hours of email, chat and messaging. Works out at $3 per hour.",
      },
      {
        name: "Growth package",
        price: "$285 per month",
        details:
          "100 hours of email, chat and messaging. Works out at $2.85 per hour.",
      },
      {
        name: "Dedicated agent: email and chat",
        price: "$435 per month",
        details:
          "One full-time agent (about 160 hours), with quality checks and a monthly report.",
      },
      {
        name: "Dedicated agent: with telephone",
        price: "$690 per month",
        details: "As above, including telephone support.",
      },
      {
        name: "Per resolved ticket",
        price: "$1 to $2.50 per ticket",
        details:
          "Counted when an enquiry is closed. The price depends on how complex the enquiry is.",
      },
      {
        name: "Evening, weekend and 24/7 cover",
        price: "Add 10% to 15%",
        details: "Extra staffing and out-of-hours work. Priced on the number of extra agents needed.",
      },
    ],
  },
  {
    id: "customer-experience",
    title: "2. CUSTOMER EXPERIENCE",
    description:
      "Understand how your customers see your service and improve it step by step.",
    image: "/images/pricing/customer-experience.jpg",
    alt: "Customer experience team reviewing service feedback",
    items: [
      {
        name: "Customer experience review (one-off)",
        price: "$200 to $450",
        details:
          "A review of your customer journey, with recommendations. Priced on the number of channels and the volume reviewed.",
      },
      {
        name: "Monthly surveys and insights report",
        price: "$125 to $250 per month",
        details:
          "Customer surveys, satisfaction scores and a short monthly report of what to improve.",
      },
    ],
  },
  {
    id: "business-operations",
    title: "3. BUSINESS OPERATIONS",
    description:
      "Reliable back-office and administrative work, so your team can focus.",
    image: "/images/pricing/business-operations.jpg",
    alt: "Quozira team coordinating business operations",
    items: [
      {
        name: "Administrative support (hourly)",
        price: "$4.50 per hour",
        details: "Data entry, document handling, scheduling and similar tasks.",
      },
      {
        name: "Part-time administrative assistant",
        price: "$375 per month",
        details: "About 80 hours per month.",
      },
      {
        name: "Full-time administrative assistant",
        price: "$650 per month",
        details: "About 160 hours per month, working only for you.",
      },
      {
        name: "Team leader or supervisor",
        price: "$600 to $900 per month",
        details: "For teams of five or more. Covers planning, coaching and day-to-day supervision.",
      },
    ],
  },
  {
    id: "quality-assurance",
    title: "4. QUALITY ASSURANCE AND REPORTING",
    description:
      "Clear information on how your service performs, and what to do about it.",
    image: "/images/pricing/quality-reporting.jpg",
    alt: "Quality assurance report being reviewed by a team",
    items: [
      {
        name: "Quality assurance and reporting (standalone)",
        price: "$150 to $300 per month",
        details:
          "Scoring of conversations, performance tracking and a monthly report. Included in dedicated team packages.",
      },
    ],
  },
  {
    id: "digital-solutions",
    title: "5. DIGITAL SOLUTIONS AND AI",
    description: "Practical tools that fit the way your business already works.",
    image: "/images/pricing/digital-ai.jpg",
    alt: "Digital workflow and AI tools on a computer screen",
    items: [
      {
        name: "Workflow or automation project",
        price: "$150 to $750",
        details: "A one-off project. The price depends on the number of tools and steps to connect.",
      },
      {
        name: "Additional technical work",
        price: "$7.50 to $12.50 per hour",
        details: "For work outside an agreed project.",
      },
      {
        name: "AI-assisted customer service",
        price: "$250 to $1,000 setup, then $75 to $200 per month",
        details:
          "Carefully scoped AI assistance for routine questions, with people reviewing responses and handling complex needs.",
      },
    ],
  },
  {
    id: "bookkeeping",
    title: "6. OPTIONAL: BOOKKEEPING",
    description: "Basic bookkeeping for small businesses, offered on request.",
    image: "/images/pricing/bookkeeping.jpg",
    alt: "Bookkeeping records organized for review",
    items: [
      {
        name: "Basic bookkeeping",
        price: "$75 to $200 per month",
        details: "Depends on the number of transactions. Tax filing is not included.",
      },
    ],
  },
];

export type QuoteService =
  | "customer_care"
  | "administrative_support"
  | "per_resolved_ticket";
export type QuoteChannel = "email_chat_messaging" | "telephone";

export type CalculateQuoteInput = {
  service: QuoteService;
  hours?: number;
  tickets?: number;
  channel?: QuoteChannel;
  extendedCover?: boolean;
  contractMonths?: number;
};

export type MoneyRange = {
  low: number;
  high: number;
};

export type QuoteOption = {
  name: string;
  monthlyCost: MoneyRange;
  billableHours?: number;
  agents?: number;
};

export type QuoteCalculation = {
  service: QuoteService;
  channel?: QuoteChannel;
  requestedHours?: number;
  billableHours?: number;
  requestedTickets?: number;
  options: QuoteOption[];
  recommended: QuoteOption;
  extendedCover: {
    percentage: { low: number; high: number };
    monthlyCost: MoneyRange;
  } | null;
  discount: {
    percentage: { low: number; high: number };
    monthlyCost: MoneyRange;
  } | null;
  onboardingNote: string | null;
  notes: string[];
};

const MAX_QUOTE_HOURS = 10_000;
const MAX_QUOTE_TICKETS = 1_000_000;
const MAX_CONTRACT_MONTHS = 120;
const ONBOARDING_NOTE =
  "Dedicated teams have a one-off onboarding fee of $150 to $300; it may be waived for a first pilot.";
const QUOTE_NOTES = [
  "Prices are indicative and exclude taxes.",
  "Software licences are extra unless agreed.",
  "A written quote is confirmed after a short conversation.",
];

function roundMoney(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

function readPositiveNumber(
  value: number | undefined,
  label: string,
  maximum: number,
): number {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value <= 0 ||
    value > maximum
  ) {
    throw new Error(
      `${label} must be a positive number no greater than ${maximum}.`,
    );
  }

  return Math.ceil(value);
}

function makeOption(
  name: string,
  monthlyCost: number,
  extra: Pick<QuoteOption, "billableHours" | "agents"> = {},
): QuoteOption {
  const cost = roundMoney(monthlyCost);
  return {
    name,
    monthlyCost: { low: cost, high: cost },
    ...extra,
  };
}

function addPercentRange(
  cost: MoneyRange,
  percentage: { low: number; high: number },
): MoneyRange {
  return {
    low: roundMoney(cost.low * (1 + percentage.low / 100)),
    high: roundMoney(cost.high * (1 + percentage.high / 100)),
  };
}

function discountRange(
  cost: MoneyRange,
  percentage: { low: number; high: number },
): MoneyRange {
  return {
    low: roundMoney(cost.low * (1 - percentage.high / 100)),
    high: roundMoney(cost.high * (1 - percentage.low / 100)),
  };
}

export function calculateQuote(input: CalculateQuoteInput): QuoteCalculation {
  if (
    !input ||
    !["customer_care", "administrative_support", "per_resolved_ticket"].includes(
      input.service,
    )
  ) {
    throw new Error("Choose a supported Quozira service.");
  }

  if (
    input.extendedCover !== undefined &&
    typeof input.extendedCover !== "boolean"
  ) {
    throw new Error("Extended cover must be true or false.");
  }

  let contractMonths: number | undefined;
  if (input.contractMonths !== undefined) {
    if (
      typeof input.contractMonths !== "number" ||
      !Number.isFinite(input.contractMonths) ||
      input.contractMonths <= 0 ||
      input.contractMonths > MAX_CONTRACT_MONTHS
    ) {
      throw new Error(
        `Contract months must be a positive number no greater than ${MAX_CONTRACT_MONTHS}.`,
      );
    }
    contractMonths = input.contractMonths;
  }

  const options: QuoteOption[] = [];
  let channel: QuoteChannel | undefined;
  let requestedHours: number | undefined;
  let billableHours: number | undefined;
  let requestedTickets: number | undefined;

  if (input.service === "customer_care") {
    channel = input.channel ?? "email_chat_messaging";
    if (channel !== "email_chat_messaging" && channel !== "telephone") {
      throw new Error("Choose email, chat and messaging or telephone.");
    }

    requestedHours = readPositiveNumber(
      input.hours,
      "Monthly hours",
      MAX_QUOTE_HOURS,
    );
    billableHours = Math.max(40, requestedHours);
    const hourlyRate = channel === "telephone" ? 5 : 3;
    const channelLabel =
      channel === "telephone" ? "telephone" : "email, chat and messaging";

    options.push(
      makeOption(
        `Pay-as-you-go: ${channelLabel}`,
        billableHours * hourlyRate,
        { billableHours },
      ),
    );

    if (channel === "email_chat_messaging") {
      if (requestedHours <= 40) {
        options.push(
          makeOption("Starter package (40 hours)", 120, { billableHours: 40 }),
        );
      } else if (requestedHours <= 100) {
        options.push(
          makeOption("Growth package (100 hours)", 285, {
            billableHours: 100,
          }),
        );
      }
    }

    if (requestedHours > 100) {
      const agents = Math.ceil(requestedHours / 160);
      const dedicatedRate = channel === "telephone" ? 690 : 435;
      options.push(
        makeOption(
          channel === "telephone"
            ? "Dedicated agent with telephone"
            : "Dedicated agent: email and chat",
          agents * dedicatedRate,
          { agents, billableHours: agents * 160 },
        ),
      );
    }
  } else if (input.service === "administrative_support") {
    requestedHours = readPositiveNumber(
      input.hours,
      "Monthly hours",
      MAX_QUOTE_HOURS,
    );
    billableHours = requestedHours;
    options.push(
      makeOption("Hourly administrative support", billableHours * 4.5, {
        billableHours,
      }),
    );

    if (requestedHours <= 80) {
      options.push(
        makeOption("Part-time administrative assistant (about 80 hours)", 375, {
          billableHours: 80,
        }),
      );
    } else {
      const agents = Math.ceil(requestedHours / 160);
      options.push(
        makeOption(
          `Full-time administrative assistant${agents > 1 ? `s (${agents})` : ""}`,
          agents * 650,
          { agents, billableHours: agents * 160 },
        ),
      );
    }
  } else {
    requestedTickets = readPositiveNumber(
      input.tickets,
      "Monthly tickets",
      MAX_QUOTE_TICKETS,
    );
    options.push({
      name: "Per resolved ticket",
      monthlyCost: {
        low: roundMoney(requestedTickets),
        high: roundMoney(requestedTickets * 2.5),
      },
    });
  }

  const recommended = [...options].sort(
    (left, right) =>
      left.monthlyCost.low - right.monthlyCost.low ||
      left.monthlyCost.high - right.monthlyCost.high,
  )[0];

  if (!recommended) {
    throw new Error("No quote option is available for this request.");
  }

  const extendedCover =
    input.service === "customer_care" && input.extendedCover
      ? {
          percentage: { low: 10, high: 15 },
          monthlyCost: addPercentRange(recommended.monthlyCost, {
            low: 10,
            high: 15,
          }),
        }
      : null;
  const costBeforeDiscount =
    extendedCover?.monthlyCost ?? recommended.monthlyCost;
  const discount =
    contractMonths !== undefined && contractMonths >= 6
      ? {
          percentage: { low: 5, high: 10 },
          monthlyCost: discountRange(costBeforeDiscount, {
            low: 5,
            high: 10,
          }),
        }
      : null;
  const isDedicatedOption = options.some((option) =>
    option.name.toLowerCase().includes("dedicated") ||
    option.name.toLowerCase().includes("full-time"),
  );

  return {
    service: input.service,
    ...(channel ? { channel } : {}),
    ...(requestedHours !== undefined ? { requestedHours } : {}),
    ...(billableHours !== undefined ? { billableHours } : {}),
    ...(requestedTickets !== undefined ? { requestedTickets } : {}),
    options,
    recommended,
    extendedCover,
    discount,
    onboardingNote: isDedicatedOption ? ONBOARDING_NOTE : null,
    notes: QUOTE_NOTES,
  };
}
