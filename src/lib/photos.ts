/* All imagery is served from local files in /public/images.
   Sources and licences are recorded in IMAGE-CREDITS.md. */

export type SitePhoto = { src: string; alt: string };

export const PHOTOS = {
  hero: {
    src: "/images/hero/contact-centre.jpg",
    alt: "Customer support agents wearing headsets in a modern contact centre",
  },
  team: {
    src: "/images/about/team-meeting.jpg",
    alt: "Business professionals collaborating in a meeting",
  },
  band: {
    src: "/images/customer-support/team-collaboration.jpg",
    alt: "A customer support team collaborating at their workstations",
  },
  contact: {
    src: "/images/contact/meeting.jpg",
    alt: "Business professionals meeting to discuss a project",
  },
  collab: {
    src: "/images/hero/team-collaboration.jpg",
    alt: "Colleagues collaborating around a table in a bright office",
  },
  editorial: [
    {
      src: "/images/editorial/article-1.jpg",
      alt: "Colleagues planning a customer support workflow",
    },
    {
      src: "/images/editorial/article-2.jpg",
      alt: "A team reviewing information together",
    },
    {
      src: "/images/editorial/article-3.jpg",
      alt: "A team in a collaborative planning session",
    },
  ] as SitePhoto[],
};

/* One photograph per service, keyed by the public service slug
   (see serviceRouteAliases in src/lib/service-routes.ts). */
export const SERVICE_IMAGES: Record<string, SitePhoto> = {
  "customer-care": {
    src: "/images/services/customer-care.jpg",
    alt: "A customer care agent speaking on a headset in a support team",
  },
  "customer-experience": {
    src: "/images/services/customer-experience.jpg",
    alt: "A customer support professional handling an enquiry by phone",
  },
  "business-process-outsourcing": {
    src: "/images/services/business-process-outsourcing.jpg",
    alt: "A professional processing documents and data at a desk",
  },
  "workforce-operations": {
    src: "/images/services/workforce-operations.jpg",
    alt: "A team planning and reviewing work together in a meeting",
  },
  "quality-reporting": {
    src: "/images/services/quality-reporting.jpg",
    alt: "A professional analysing performance data on a monitor",
  },
  "digital-solutions": {
    src: "/images/services/digital-solutions.jpg",
    alt: "Software professionals working together on computers",
  },
  "ai-assisted-customer-service": {
    src: "/images/services/ai-assisted-customer-service.jpg",
    alt: "A human hand reaching toward a robotic hand, representing human-centred technology",
  },
  "technical-support": {
    src: "/images/services/technical-support.jpg",
    alt: "Two IT support professionals reviewing a screen together",
  },
  "virtual-assistant-services": {
    src: "/images/services/virtual-assistant-services.jpg",
    alt: "Hands typing on a laptop keyboard at a workspace",
  },
  "sales-support": {
    src: "/images/services/sales-support.jpg",
    alt: "A team handling customer calls at a support desk",
  },
  "ecommerce-operations": {
    src: "/images/services/ecommerce-operations.jpg",
    alt: "A worker packing an order into a cardboard box",
  },
  "multilingual-support": {
    src: "/images/services/multilingual-support.jpg",
    alt: "A diverse team of colleagues working together in an office",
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
