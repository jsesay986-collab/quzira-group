/* All imagery is served from local files in /public/images.
   Sources and licences are recorded in IMAGE-CREDITS.md. */

export type SitePhoto = { src: string; alt: string };

export const PHOTOS = {
  hero: {
    src: "/images/services/business-process-outsourcing.jpg",
    alt: "Black African business professional reviewing back-office documents at work",
  },
  team: {
    src: "/images/about/team-meeting.jpg",
    alt: "Professionals sharing ideas in a modern conference room",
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
    src: "/images/services/customer-care.jpg",
    alt: "A customer care agent speaking on a headset in a support team",
  },
  "customer-experience": {
    src: "/images/services/customer-experience.jpg",
    alt: "A customer support professional handling an enquiry by phone",
  },
  "business-process-outsourcing": {
    src: "/images/hero/contact-centre.jpg",
    alt: "Customer support agents working together in a modern contact centre",
  },
  "workforce-operations": {
    src: "/images/services/workforce-operations.jpg",
    alt: "Colleagues collaborating in a modern meeting room",
  },
  "quality-reporting": {
    src: "/images/services/quality-reporting.jpg",
    alt: "A professional analysing performance data on a monitor",
  },
  "digital-solutions": {
    src: "/images/services/digital-solutions.jpg",
    alt: "Hands typing on a laptop displaying code",
  },
  "ai-assisted-customer-service": {
    src: "/images/services/ai-assisted-customer-service.jpg",
    alt: "A human hand reaching toward a robotic hand, representing human-centred technology",
  },
  "technical-support": {
    src: "/images/services/technical-support.jpg",
    alt: "A professional working at a computer in a modern office",
  },
  "virtual-assistant-services": {
    src: "/images/services/virtual-assistant-services.jpg",
    alt: "Hands typing on a laptop keyboard at a workspace",
  },
  "sales-support": {
    src: "/images/services/sales-support.jpg",
    alt: "A professional speaking on the phone in a bright office",
  },
  "ecommerce-operations": {
    src: "/images/services/ecommerce-operations.jpg",
    alt: "A worker packing an order into a cardboard box",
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
