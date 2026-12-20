/* All imagery is served from local files in /public/images.
   Sources and licences are recorded in IMAGE-CREDITS.md. */

export type SitePhoto = { src: string; alt: string };

export const PHOTOS = {
  hero: {
    src: "/images/hero/quozira-homepage-team.webp",
    alt: "Illustrative QUOZIRA customer support team working together in a modern contact centre",
  },
  team: {
    src: "/images/quozira/leadership-team.webp",
    alt: "Illustrative QUOZIRA team discussing plans around a conference table",
  },
  careers: {
    src: "/images/quozira/careers-professional.webp",
    alt: "Illustrative professional working at a laptop in a modern office",
  },
  band: {
    src: "/images/customer-support/team-collaboration.jpg",
    alt: "A customer support team collaborating at their workstations",
  },
  contact: {
    src: "/images/contact/meeting.jpg",
    alt: "Black colleagues discussing work around a meeting table",
  },
  collab: {
    src: "/images/hero/team-collaboration.jpg",
    alt: "Colleagues working together on a laptop in a bright office",
  },
  editorial: [
    {
      src: "/images/editorial/article-1.jpg",
      alt: "Professionals taking part in a meeting in a conference room",
    },
    {
      src: "/images/editorial/article-2.jpg",
      alt: "A professional using a laptop in a bright shared workspace",
    },
    {
      src: "/images/editorial/article-3.jpg",
      alt: "Professionals discussing a project around a meeting table",
    },
  ] as SitePhoto[],
};

/* One photograph per service, keyed by the public service slug
   (see serviceRouteAliases in src/lib/service-routes.ts). */
export const SERVICE_IMAGES: Record<string, SitePhoto> = {
  "customer-care": {
    src: "/images/quozira/customer-care-phone.webp",
    alt: "Illustrative QUOZIRA customer support professional using a phone and laptop",
  },
  "customer-experience": {
    src: "/images/quozira/customer-experience-collaboration.webp",
    alt: "Illustrative colleagues collaborating on a customer experience project",
  },
  "business-process-outsourcing": {
    src: "/images/customer-support/quozira-contact-centre-team.webp",
    alt: "Illustrative QUOZIRA contact centre team assisting customers at their workstations",
  },
  "workforce-operations": {
    src: "/images/quozira/team-presentation.webp",
    alt: "Illustrative QUOZIRA team reviewing service performance during a presentation",
  },
  "quality-reporting": {
    src: "/images/quozira/analytics-reporting.webp",
    alt: "Illustrative QUOZIRA analyst reviewing service performance dashboards",
  },
  "digital-solutions": {
    src: "/images/quozira/digital-workflow-tablet.webp",
    alt: "Illustrative professional using a digital workflow on a tablet",
  },
  "ai-assisted-customer-service": {
    src: "/images/quozira/ai-assisted-service.webp",
    alt: "A human hand reaching toward a robotic hand, representing AI-assisted service",
  },
  "technical-support": {
    src: "/images/quozira/technical-support.webp",
    alt: "Illustrative technical-support professional pointing out information on a laptop",
  },
  "virtual-assistant-services": {
    src: "/images/quozira/virtual-assistant.webp",
    alt: "Illustrative QUOZIRA professional working at a desktop computer",
  },
  "sales-support": {
    src: "/images/services/sales-support.jpg",
    alt: "A professional speaking on the phone in a bright office",
  },
  "ecommerce-operations": {
    src: "/images/quozira/ecommerce-fulfilment.webp",
    alt: "Illustrative e-commerce worker preparing an order for dispatch",
  },
  "multilingual-support": {
    src: "/images/services/multilingual-support.jpg",
    alt: "Professionals collaborating during an office meeting",
  },
  "finance-back-office": {
    src: "/images/services/finance-back-office.jpg",
    alt: "Professionals handling accounting and administrative work",
  },
};

/* Representative image for each service capability shown on /services. */
export const CAPABILITY_IMAGES: Record<string, SitePhoto> = {
  engage: SERVICE_IMAGES["customer-care"],
  operate: SERVICE_IMAGES["business-process-outsourcing"],
  assure: SERVICE_IMAGES["quality-reporting"],
  enable: SERVICE_IMAGES["digital-solutions"],
};
