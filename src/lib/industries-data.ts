
export type Industry = {
  slug: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  introduction: string;
  services: string[];
  challenges: string[];
  solutions: string[];
};

export const industries: Industry[] = [
  {
    slug: "retail-ecommerce",
    title: "Retail and e-commerce",
    description:
      "Customer support and business operations for retail brands and online stores.",
    image: {
      src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
      alt: "A welcoming, well-organised retail store",
    },
    introduction:
      "Quozira helps retail and e-commerce businesses deliver reliable customer service, manage customer requests, and support smooth daily operations.",
    services: [
      "Customer care and order enquiries",
      "Order tracking and delivery support",
      "Returns and exchange assistance",
      "Customer experience management",
      "Back-office administration",
      "Quality monitoring and reporting",
    ],
    challenges: [
      "High volumes of customer enquiries",
      "Delayed responses to customers",
      "Order and delivery questions",
      "Maintaining consistent service quality",
    ],
    solutions: [
      "Organised customer support workflows",
      "Clear communication across channels",
      "Structured customer request handling",
      "Regular quality and performance reporting",
    ],
  },
  {
    slug: "banking-finance",
    title: "Banking and finance",
    description:
      "Administrative and customer support solutions for financial organisations.",
    image: {
      src: "https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=1000&q=85",
      alt: "A professional working at a desk with financial information",
    },
    introduction:
      "Quozira supports banking and financial service teams with customer communication, administrative processes, documentation, and operational assistance.",
    services: [
      "Customer account enquiries",
      "Customer service and complaint handling",
      "Administrative support",
      "Document organisation",
      "Appointment and request management",
      "Quality assurance and reporting",
    ],
    challenges: [
      "Managing customer requests efficiently",
      "Maintaining accurate documentation",
      "Supporting consistent communication",
      "Organising administrative workloads",
    ],
    solutions: [
      "Structured customer service processes",
      "Careful documentation management",
      "Clear escalation procedures",
      "Operational tracking and reporting",
    ],
  },
  {
    slug: "telecoms-media",
    title: "Telecoms and media",
    description:
      "Customer communication and operational support for telecoms and media companies.",
    image: {
      src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
      alt: "A person using a laptop for digital communication",
    },
    introduction:
      "Quozira helps telecoms and media businesses manage customer enquiries, service requests, communication workflows, and quality monitoring.",
    services: [
      "Customer care",
      "Technical enquiry coordination",
      "Service request management",
      "Complaint handling",
      "Customer retention support",
      "Performance reporting",
    ],
    challenges: [
      "Large volumes of customer enquiries",
      "Service and connectivity questions",
      "Customer complaints",
      "Keeping communication consistent",
    ],
    solutions: [
      "Organised enquiry management",
      "Customer-focused communication",
      "Clear request escalation",
      "Quality monitoring and feedback",
    ],
  },
  {
    slug: "travel-tourism",
    title: "Travel and tourism",
    description:
      "Customer assistance and administrative support for travel and tourism businesses.",
    image: {
      src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=85",
      alt: "An aircraft flying above the clouds",
    },
    introduction:
      "Quozira supports travel and tourism organisations with customer enquiries, booking-related communication, information requests, and administrative coordination.",
    services: [
      "Travel information support",
      "Booking enquiry assistance",
      "Customer communication",
      "Reservation request coordination",
      "Administrative support",
      "Customer feedback management",
    ],
    challenges: [
      "Managing changing travel requests",
      "Responding to customer questions",
      "Coordinating booking information",
      "Providing timely assistance",
    ],
    solutions: [
      "Organised customer communication",
      "Accurate request tracking",
      "Clear information workflows",
      "Consistent service standards",
    ],
  },
  {
    slug: "technology",
    title: "Technology",
    description:
      "Customer support and digital operations for technology businesses.",
    image: {
      src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85",
      alt: "A technology team collaborating around computers",
    },
    introduction:
      "Quozira helps technology companies support their users, manage enquiries, coordinate service requests, and improve everyday business operations.",
    services: [
      "Customer and user support",
      "Product enquiry assistance",
      "Technical request coordination",
      "Digital business support",
      "Data organisation",
      "Quality and performance reporting",
    ],
    challenges: [
      "Managing user questions",
      "Coordinating technical requests",
      "Supporting product users",
      "Keeping information organised",
    ],
    solutions: [
      "Structured user support",
      "Clear technical escalation",
      "Digital workflow organisation",
      "Service performance tracking",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    description:
      "Administrative and communication support for healthcare organisations.",
    image: {
      src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85",
      alt: "Healthcare professionals reviewing information on a tablet",
    },
    introduction:
      "Quozira provides administrative and customer communication support to healthcare organisations while respecting confidentiality and the importance of accurate information.",
    services: [
      "Appointment enquiry assistance",
      "Administrative coordination",
      "Patient communication support",
      "Information request management",
      "Document organisation",
      "Service quality reporting",
    ],
    challenges: [
      "Managing appointment enquiries",
      "Organising administrative requests",
      "Communicating information clearly",
      "Maintaining confidentiality",
    ],
    solutions: [
      "Structured administrative workflows",
      "Careful handling of information",
      "Clear communication procedures",
      "Organised request tracking",
    ],
  },
  {
    slug: "utilities",
    title: "Utilities",
    description:
      "Customer communication and administrative support for energy, water and essential service providers.",
    image: {
      src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=85",
      alt: "Electricity pylons against an evening sky",
    },
    introduction:
      "Quozira helps utility providers manage customer enquiries, service updates and routine administrative requests with clear, consistent communication.",
    services: [
      "Billing and account enquiries",
      "Service interruption communication",
      "Payment and account support",
      "Customer request coordination",
      "Complaint handling and escalation",
      "Enquiry trend reporting",
    ],
    challenges: [
      "High contact volumes during service interruptions",
      "Billing and payment questions",
      "Keeping customers informed during changing situations",
      "Maintaining consistent responses across channels",
    ],
    solutions: [
      "Prepared customer communication workflows",
      "Clear escalation paths for urgent cases",
      "Consistent account and service information",
      "Reporting on recurring questions and contact volumes",
    ],
  },
  {
    slug: "public-services",
    title: "Public services",
    description:
      "Accessible customer communication and administrative support for public service organisations.",
    image: {
      src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85",
      alt: "People gathered together in a community setting",
    },
    introduction:
      "Quozira supports public service teams with clear information workflows and respectful assistance, helping people navigate routine enquiries and requests.",
    services: [
      "General information enquiries",
      "Appointment and request coordination",
      "Administrative support",
      "Accessible customer communication",
      "Multilingual assistance where agreed",
      "Service quality reporting",
    ],
    challenges: [
      "Large volumes of routine enquiries",
      "Making information clear and accessible",
      "Maintaining accuracy across teams and channels",
      "Managing requests consistently and transparently",
    ],
    solutions: [
      "Plain-language responses based on approved guidance",
      "Organised request tracking and escalation",
      "Consistent procedures across communication channels",
      "Quality reviews against agreed service standards",
    ],
  },
];
