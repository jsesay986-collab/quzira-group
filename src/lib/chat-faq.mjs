/**
 * @typedef {"en" | "fr" | "de" | "es"} ChatLanguage
 * @typedef {
 *   "general" |
 *   "customer_care" |
 *   "business_operations" |
 *   "accounting_bookkeeping" |
 *   "digital_solutions" |
 *   "other"
 * } InquiryService
 * @typedef {
 *   "greeting" |
 *   "services" |
 *   "customer_care" |
 *   "business_operations" |
 *   "accounting_bookkeeping" |
 *   "business_support" |
 *   "digital_solutions" |
 *   "pricing" |
 *   "contact" |
 *   "unknown"
 * } FaqIntent
 * @typedef {{
 *   intent: FaqIntent,
 *   answer: string,
 *   service: InquiryService,
 *   offerInquiry: boolean
 * }} FaqReply
 */

/** @type {{ value: InquiryService, labels: Record<ChatLanguage, string> }[]} */
export const INQUIRY_SERVICES = [
  {
    value: "general",
    labels: {
      en: "General question",
      fr: "Question générale",
      de: "Allgemeine Anfrage",
      es: "Consulta general",
    },
  },
  {
    value: "customer_care",
    labels: {
      en: "Customer care and customer experience",
      fr: "Service client et expérience client",
      de: "Kundenservice und Kundenerlebnis",
      es: "Atención y experiencia del cliente",
    },
  },
  {
    value: "business_operations",
    labels: {
      en: "Business operations and management",
      fr: "Opérations et gestion d'entreprise",
      de: "Geschäftsbetrieb und Management",
      es: "Operaciones y gestión empresarial",
    },
  },
  {
    value: "accounting_bookkeeping",
    labels: {
      en: "Accounting and bookkeeping support",
      fr: "Comptabilité et tenue des comptes",
      de: "Buchhaltung und Rechnungswesen",
      es: "Contabilidad y apoyo contable",
    },
  },
  {
    value: "digital_solutions",
    labels: {
      en: "Digital solutions",
      fr: "Solutions numériques",
      de: "Digitale Lösungen",
      es: "Soluciones digitales",
    },
  },
  {
    value: "other",
    labels: {
      en: "Other service",
      fr: "Autre service",
      de: "Andere Dienstleistung",
      es: "Otro servicio",
    },
  },
];

const ANSWERS = {
  en: {
    greeting:
      "Hello! I’m Quozira’s virtual assistant. Ask me about our services, business support or accounting and bookkeeping.",
    services:
      "Quozira supports organisations with customer care, customer experience, back-office and business operations, accounting administration, quality reporting and practical digital solutions. The scope is agreed around each organisation’s needs.",
    customer_care:
      "Quozira can support customer enquiries, requests, complaints and follow-ups across agreed channels such as telephone, email, live chat and messaging. Teams work to your service guidelines and escalation procedures.",
    business_operations:
      "Quozira helps organise day-to-day operations through workflow coordination, administrative support, documentation, task follow-up and management reporting.",
    accounting_bookkeeping:
      "Accounting and bookkeeping support can include organising invoices and receipts, transaction records, payables and receivables, reconciliation support and management summaries. The exact scope depends on your needs; regulated filings and professional accounting judgements must be handled by appropriately qualified professionals.",
    business_support:
      "Business support can include back-office administration, data and document processing, order or request processing, workflow coordination and workforce administration.",
    digital_solutions:
      "Quozira can help organisations set up practical CRM or ticketing tools, improve digital workflows and organise customer-service processes around the tools they already use.",
    pricing:
      "Quozira does not publish fixed prices. A quote depends on the service scope, channels, hours, volumes and complexity. I can send your requirements to the team for a tailored response.",
    contact:
      "I can help you send your question directly to the Quozira team. Use the inquiry form and the team will reply to your email address.",
    unknown:
      "I don’t have a confirmed answer to that question. I can send it to the Quozira team so they can follow up with you by email.",
  },
  fr: {
    greeting:
      "Bonjour ! Je suis l’assistant virtuel de Quozira. Posez-moi vos questions sur nos services, l’assistance aux entreprises ou la comptabilité.",
    services:
      "Quozira accompagne les organisations dans le service client, l’expérience client, les opérations et les tâches administratives, le soutien comptable, le suivi qualité et les solutions numériques pratiques. Le périmètre est défini selon les besoins de chaque organisation.",
    customer_care:
      "Quozira peut gérer les demandes, réclamations et suivis clients sur les canaux convenus, comme le téléphone, l’e-mail, le chat en direct et la messagerie. Les équipes suivent vos consignes de service et procédures d’escalade.",
    business_operations:
      "Quozira aide à organiser les opérations quotidiennes grâce à la coordination des processus, au soutien administratif, à la documentation, au suivi des tâches et au reporting de gestion.",
    accounting_bookkeeping:
      "Le soutien comptable peut inclure le classement des factures et reçus, le suivi des opérations, des dettes et créances, l’aide au rapprochement et des synthèses de gestion. Le périmètre dépend de vos besoins ; les déclarations réglementées et avis comptables professionnels doivent être traités par des professionnels qualifiés.",
    business_support:
      "L’assistance aux entreprises peut inclure l’administration du back-office, le traitement de données et de documents, le traitement des commandes ou demandes, la coordination des processus et l’administration des équipes.",
    digital_solutions:
      "Quozira peut aider les organisations à configurer des outils CRM ou de gestion des demandes, à améliorer leurs processus numériques et à organiser le service client autour de leurs outils existants.",
    pricing:
      "Quozira ne publie pas de tarifs fixes. Le devis dépend du périmètre, des canaux, des horaires, des volumes et de la complexité. Je peux transmettre vos besoins à l’équipe pour une réponse personnalisée.",
    contact:
      "Je peux transmettre votre question directement à l’équipe Quozira. Utilisez le formulaire de demande et l’équipe vous répondra par e-mail.",
    unknown:
      "Je n’ai pas de réponse confirmée à cette question. Je peux la transmettre à l’équipe Quozira afin qu’elle vous réponde par e-mail.",
  },
  de: {
    greeting:
      "Hallo! Ich bin der virtuelle Assistent von Quozira. Fragen Sie mich nach unseren Dienstleistungen, Geschäftsunterstützung oder Buchhaltung.",
    services:
      "Quozira unterstützt Unternehmen mit Kundenservice, Kundenerlebnis, Backoffice und Geschäftsabläufen, Buchhaltungsverwaltung, Qualitätsberichten und praktischen digitalen Lösungen. Der Umfang wird an den Bedarf des jeweiligen Unternehmens angepasst.",
    customer_care:
      "Quozira kann Kundenanfragen, Wünsche, Beschwerden und Nachfassaktionen über vereinbarte Kanäle wie Telefon, E-Mail, Live-Chat und Nachrichten bearbeiten. Die Teams richten sich nach Ihren Servicevorgaben und Eskalationsverfahren.",
    business_operations:
      "Quozira hilft bei der Organisation des Tagesgeschäfts durch Prozesskoordination, administrative Unterstützung, Dokumentation, Aufgabenverfolgung und Managementberichte.",
    accounting_bookkeeping:
      "Buchhaltungsunterstützung kann das Ordnen von Rechnungen und Belegen, die Erfassung von Transaktionen, Verbindlichkeiten und Forderungen, Unterstützung bei Abstimmungen sowie Managementübersichten umfassen. Der genaue Umfang richtet sich nach Ihrem Bedarf; regulierte Einreichungen und fachliche Beurteilungen müssen entsprechend qualifizierte Fachkräfte übernehmen.",
    business_support:
      "Geschäftsunterstützung kann Backoffice-Verwaltung, Daten- und Dokumentenverarbeitung, Auftrags- und Anfragebearbeitung, Prozesskoordination und Personalverwaltung umfassen.",
    digital_solutions:
      "Quozira kann Unternehmen bei der Einrichtung praktischer CRM- oder Ticketsysteme, der Verbesserung digitaler Abläufe und der Organisation von Kundenserviceprozessen mit vorhandenen Tools unterstützen.",
    pricing:
      "Quozira veröffentlicht keine Festpreise. Ein Angebot hängt von Leistungsumfang, Kanälen, Zeiten, Mengen und Komplexität ab. Ich kann Ihre Anforderungen an das Team für eine individuelle Rückmeldung senden.",
    contact:
      "Ich kann Ihre Frage direkt an das Quozira-Team weiterleiten. Nutzen Sie das Anfrageformular; das Team antwortet Ihnen per E-Mail.",
    unknown:
      "Dazu habe ich keine bestätigte Antwort. Ich kann Ihre Frage an das Quozira-Team senden, damit es sich per E-Mail bei Ihnen meldet.",
  },
  es: {
    greeting:
      "¡Hola! Soy el asistente virtual de Quozira. Pregúntame sobre nuestros servicios, apoyo empresarial o contabilidad.",
    services:
      "Quozira apoya a organizaciones con atención y experiencia del cliente, operaciones y tareas administrativas, apoyo contable, informes de calidad y soluciones digitales prácticas. El alcance se acuerda según las necesidades de cada organización.",
    customer_care:
      "Quozira puede gestionar consultas, solicitudes, reclamaciones y seguimientos de clientes en los canales acordados, como teléfono, correo electrónico, chat en vivo y mensajería. Los equipos siguen sus pautas de servicio y procedimientos de escalamiento.",
    business_operations:
      "Quozira ayuda a organizar las operaciones diarias mediante coordinación de procesos, apoyo administrativo, documentación, seguimiento de tareas e informes de gestión.",
    accounting_bookkeeping:
      "El apoyo contable puede incluir organizar facturas y recibos, registrar transacciones, cuentas por pagar y cobrar, apoyo para conciliaciones y resúmenes de gestión. El alcance depende de sus necesidades; las declaraciones reguladas y los juicios contables profesionales deben estar a cargo de profesionales cualificados.",
    business_support:
      "El apoyo empresarial puede incluir administración de oficina, procesamiento de datos y documentos, gestión de pedidos o solicitudes, coordinación de flujos de trabajo y administración de personal.",
    digital_solutions:
      "Quozira puede ayudar a las organizaciones a configurar herramientas prácticas de CRM o gestión de tickets, mejorar flujos digitales y organizar procesos de atención al cliente con las herramientas que ya utilizan.",
    pricing:
      "Quozira no publica precios fijos. El presupuesto depende del alcance, los canales, los horarios, los volúmenes y la complejidad. Puedo enviar sus requisitos al equipo para recibir una respuesta personalizada.",
    contact:
      "Puedo enviar su pregunta directamente al equipo de Quozira. Use el formulario de consulta y el equipo le responderá por correo electrónico.",
    unknown:
      "No tengo una respuesta confirmada para esa pregunta. Puedo enviarla al equipo de Quozira para que se comunique con usted por correo electrónico.",
  },
};

const FAQS = [
  {
    intent: "pricing",
    service: "general",
    priority: 100,
    keywords: {
      en: ["price", "prices", "pricing", "cost", "costs", "quote", "quotation", "estimate", "how much", "rates", "fees", "budget"],
      fr: ["prix", "tarif", "tarifs", "coût", "cout", "devis", "combien", "budget"],
      de: ["preis", "preise", "kosten", "kostet", "angebot", "kostenvoranschlag", "gebühr", "gebuhren"],
      es: ["precio", "precios", "coste", "costo", "cotización", "cotizacion", "presupuesto", "tarifa", "cuánto", "cuanto"],
    },
    answer: "pricing",
  },
  {
    intent: "accounting_bookkeeping",
    service: "accounting_bookkeeping",
    priority: 90,
    keywords: {
      en: ["accounting", "bookkeeping", "book keeping", "invoice", "invoices", "accounts payable", "accounts receivable", "financial records", "tax administration"],
      fr: ["comptabilité", "comptabilite", "tenue des comptes", "facture", "factures", "comptes fournisseurs", "comptes clients", "documents fiscaux"],
      de: ["buchhaltung", "rechnungswesen", "buchführung", "buchfuhrung", "rechnung", "rechnungen", "kreditoren", "debitoren", "steuerunterlagen"],
      es: ["contabilidad", "contable", "libros contables", "factura", "facturas", "cuentas por pagar", "cuentas por cobrar", "documentos fiscales"],
    },
    answer: "accounting_bookkeeping",
  },
  {
    intent: "customer_care",
    service: "customer_care",
    priority: 80,
    keywords: {
      en: ["customer care", "customer service", "customer support", "customer experience", "call centre", "call center", "contact centre", "contact center", "complaint handling", "live chat support"],
      fr: ["service client", "service clientèle", "assistance client", "expérience client", "experience client", "centre d'appel", "centre d appels", "gestion des réclamations"],
      de: ["kundenservice", "kundendienst", "kundenbetreuung", "kundenerlebnis", "beschwerdemanagement", "kundensupport"],
      es: ["atención al cliente", "atencion al cliente", "servicio al cliente", "soporte al cliente", "experiencia del cliente", "gestión de reclamaciones", "gestion de reclamaciones"],
    },
    answer: "customer_care",
  },
  {
    intent: "business_operations",
    service: "business_operations",
    priority: 70,
    keywords: {
      en: ["business operations", "operations management", "management support", "business administration", "process management", "workflow management", "manage operations"],
      fr: ["opérations commerciales", "operations commerciales", "gestion des opérations", "gestion des operations", "soutien à la gestion", "soutien a la gestion", "administration d'entreprise"],
      de: ["geschäftsabläufe", "geschaftsablaufe", "betriebsmanagement", "managementunterstützung", "managementunterstutzung", "geschäftsverwaltung", "geschaftsverwaltung"],
      es: ["operaciones empresariales", "gestión de operaciones", "gestion de operaciones", "apoyo a la gestión", "apoyo a la gestion", "administración empresarial", "administracion empresarial"],
    },
    answer: "business_operations",
  },
  {
    intent: "digital_solutions",
    service: "digital_solutions",
    priority: 65,
    keywords: {
      en: ["digital solutions", "crm setup", "ticketing system", "digital workflow", "customer service tools"],
      fr: ["solutions numériques", "solutions numeriques", "configuration crm", "outils numériques"],
      de: ["digitale lösungen", "digitale losungen", "crm einrichtung", "ticketsystem"],
      es: ["soluciones digitales", "configuración crm", "configuracion crm", "flujo de trabajo digital"],
    },
    answer: "digital_solutions",
  },
  {
    intent: "business_support",
    service: "business_operations",
    priority: 60,
    keywords: {
      en: ["business support", "back office", "back-office", "administrative support", "business process outsourcing", "data entry", "document processing", "workforce administration"],
      fr: ["soutien aux entreprises", "assistance administrative", "externalisation des processus", "saisie de données", "traitement de documents"],
      de: ["geschäftsunterstützung", "geschaftsunterstutzung", "backoffice", "administrative unterstützung", "administrative unterstutzung", "datenverarbeitung", "dokumentenbearbeitung"],
      es: ["apoyo empresarial", "apoyo administrativo", "externalización de procesos", "externalizacion de procesos", "entrada de datos", "procesamiento de documentos"],
    },
    answer: "business_support",
  },
  {
    intent: "services",
    service: "general",
    priority: 50,
    keywords: {
      en: ["services", "what do you do", "what does quozira do", "what do you offer", "service offering", "about quozira"],
      fr: ["services", "que faites-vous", "que fait quozira", "que proposez-vous", "présentation de quozira", "presentation de quozira"],
      de: ["dienstleistungen", "was macht quozira", "was bieten sie an", "was bietet quozira", "über quozira", "uber quozira"],
      es: ["servicios", "qué hacen", "que hacen", "qué ofrece quozira", "que ofrece quozira", "a qué se dedica quozira", "a que se dedica quozira"],
    },
    answer: "services",
  },
  {
    intent: "contact",
    service: "general",
    priority: 40,
    keywords: {
      en: ["contact", "contact you", "email you", "speak to someone", "talk to a person", "talk to your team", "human help", "person"],
      fr: ["contacter", "vous contacter", "écrire à l'équipe", "ecrire a l'equipe", "parler à quelqu'un", "parler a quelqu'un", "parler à une personne"],
      de: ["kontakt", "kontaktieren", "eine email schreiben", "mit jemandem sprechen", "mit einem menschen sprechen", "mit ihrem team sprechen"],
      es: ["contactar", "contactarlos", "escribirles", "hablar con alguien", "hablar con una persona", "hablar con su equipo"],
    },
    answer: "contact",
  },
  {
    intent: "greeting",
    service: "general",
    priority: 10,
    keywords: {
      en: ["hello", "hi", "hey", "good morning", "good afternoon"],
      fr: ["bonjour", "salut", "bonsoir"],
      de: ["hallo", "guten tag", "guten morgen", "guten abend"],
      es: ["hola", "buenos días", "buenos dias", "buenas tardes"],
    },
    answer: "greeting",
  },
];

const FALLBACK = {
  en: ANSWERS.en.unknown,
  fr: ANSWERS.fr.unknown,
  de: ANSWERS.de.unknown,
  es: ANSWERS.es.unknown,
};

/**
 * @param {ChatLanguage} language
 */
export function getWelcomeMessage(language) {
  return ANSWERS[language].greeting;
}

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchesAnyPhrase(query, phrases) {
  const paddedQuery = ` ${query} `;
  return phrases.some((phrase) => {
    const normalizedPhrase = normalizeText(phrase);
    return normalizedPhrase && paddedQuery.includes(` ${normalizedPhrase} `);
  });
}

/**
 * @param {string} input
 * @param {ChatLanguage} language
 * @returns {FaqReply}
 */
export function getFaqReply(input, language) {
  const query = normalizeText(input);
  if (!query) {
    return {
      intent: "unknown",
      answer: FALLBACK[language],
      service: "general",
      offerInquiry: true,
    };
  }

  const matchedFaqs = FAQS
    .filter((faq) => matchesAnyPhrase(query, faq.keywords[language]))
    .sort((a, b) => b.priority - a.priority);
  const matched = matchedFaqs[0];
  const inferredService = FAQS
    .filter((faq) => !["pricing", "services", "contact", "greeting"].includes(faq.intent))
    .sort((a, b) => b.priority - a.priority)
    .find((faq) => matchesAnyPhrase(query, faq.keywords[language]));

  const intent = matched?.intent ?? "unknown";
  return {
    intent,
    answer: matched ? ANSWERS[language][matched.answer] : FALLBACK[language],
    service: inferredService?.service ?? matched?.service ?? "general",
    offerInquiry: intent !== "greeting",
  };
}

/**
 * @param {unknown} value
 * @returns {value is InquiryService}
 */
export function isInquiryService(value) {
  return INQUIRY_SERVICES.some((service) => service.value === value);
}
