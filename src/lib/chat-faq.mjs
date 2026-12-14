/**
 * @typedef {"en" | "fr" | "de" | "es"} ChatLanguage
 * @typedef {
 *   "general" |
 *   "customer_care" |
 *   "social_messaging" |
 *   "business_operations" |
 *   "accounting_bookkeeping" |
 *   "digital_solutions" |
 *   "other"
 * } InquiryService
 * @typedef {
 *   "greeting" |
 *   "services" |
 *   "customer_care" |
 *   "social_messaging" |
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
    value: "social_messaging",
    labels: {
      en: "WhatsApp and social media support",
      fr: "Assistance WhatsApp et réseaux sociaux",
      de: "WhatsApp- und Social-Media-Unterstützung",
      es: "Atención por WhatsApp y redes sociales",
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
      "Hello! I’m Quozira’s virtual assistant. Ask me about our services, WhatsApp support, business operations or accounting.",
    services:
      "Quozira supports organisations with customer care, customer experience, back-office and business operations, accounting administration, quality reporting and practical digital solutions. The scope is agreed around each organisation’s needs.",
    customer_care:
      "Quozira can support customer enquiries, requests, complaints and follow-ups across agreed channels such as telephone, email, live chat and messaging. Teams work to your service guidelines and escalation procedures.",
    social_messaging:
      "Yes. Quozira can help businesses manage customer conversations on WhatsApp Business and agreed social channels. Our team can respond using approved information, organise requests and escalate complex questions. This describes a service for businesses, not a public Quozira WhatsApp contact number.",
    business_operations:
      "Quozira helps organise day-to-day operations through workflow coordination, administrative support, documentation, task follow-up and management reporting.",
    accounting_bookkeeping:
      "Accounting and bookkeeping support can include organising invoices and receipts, transaction records, payables and receivables, reconciliation support and management summaries. The exact scope depends on your needs; regulated filings and professional accounting judgements must be handled by appropriately qualified professionals.",
    business_support:
      "Business support can include back-office administration, data and document processing, order or request processing, workflow coordination and workforce administration.",
    digital_solutions:
      "Quozira can help organisations set up practical CRM or ticketing tools, improve digital workflows and organise customer-service processes around the tools they already use.",
    pricing:
      "Quozira publishes indicative prices at /pricing. Final quotes depend on the service scope, channels, hours, volumes and complexity. The team can review your requirements and confirm a written quote.",
    contact:
      "I can help you send your question directly to the Quozira team. Use the inquiry form and the team will reply to your email address.",
    unknown:
      "Quozira supports organisations with customer care, WhatsApp and social-media messaging, business operations, accounting support and practical digital solutions. If you’re asking about a specific certificate, requirement or company detail, I can pass your question to the team.",
  },
  fr: {
    greeting:
      "Bonjour ! Je suis l’assistant virtuel de Quozira. Posez-moi vos questions sur nos services, l’assistance WhatsApp, les opérations ou la comptabilité.",
    services:
      "Quozira accompagne les organisations dans le service client, l’expérience client, les opérations et les tâches administratives, le soutien comptable, le suivi qualité et les solutions numériques pratiques. Le périmètre est défini selon les besoins de chaque organisation.",
    customer_care:
      "Quozira peut gérer les demandes, réclamations et suivis clients sur les canaux convenus, comme le téléphone, l’e-mail, le chat en direct et la messagerie. Les équipes suivent vos consignes de service et procédures d’escalade.",
    social_messaging:
      "Oui. Quozira peut aider les entreprises à gérer les conversations clients sur WhatsApp Business et les réseaux sociaux convenus. Notre équipe peut répondre avec des informations approuvées, organiser les demandes et transmettre les questions complexes. Il s’agit d’un service pour les entreprises, pas d’un numéro WhatsApp public de Quozira.",
    business_operations:
      "Quozira aide à organiser les opérations quotidiennes grâce à la coordination des processus, au soutien administratif, à la documentation, au suivi des tâches et au reporting de gestion.",
    accounting_bookkeeping:
      "Le soutien comptable peut inclure le classement des factures et reçus, le suivi des opérations, des dettes et créances, l’aide au rapprochement et des synthèses de gestion. Le périmètre dépend de vos besoins ; les déclarations réglementées et avis comptables professionnels doivent être traités par des professionnels qualifiés.",
    business_support:
      "L’assistance aux entreprises peut inclure l’administration du back-office, le traitement de données et de documents, le traitement des commandes ou demandes, la coordination des processus et l’administration des équipes.",
    digital_solutions:
      "Quozira peut aider les organisations à configurer des outils CRM ou de gestion des demandes, à améliorer leurs processus numériques et à organiser le service client autour de leurs outils existants.",
    pricing:
      "Quozira publie des prix indicatifs sur /pricing. Le devis définitif dépend du périmètre, des canaux, des horaires, des volumes et de la complexité. L’équipe peut examiner vos besoins et confirmer un devis écrit.",
    contact:
      "Je peux transmettre votre question directement à l’équipe Quozira. Utilisez le formulaire de demande et l’équipe vous répondra par e-mail.",
    unknown:
      "Quozira accompagne les organisations dans le service client, les échanges sur WhatsApp et les réseaux sociaux, les opérations, le soutien comptable et les solutions numériques. Pour une question sur un certificat, une exigence ou un détail précis, je peux transmettre votre demande à l’équipe.",
  },
  de: {
    greeting:
      "Hallo! Ich bin der virtuelle Assistent von Quozira. Fragen Sie mich nach unseren Dienstleistungen, WhatsApp-Support, Geschäftsabläufen oder Buchhaltung.",
    services:
      "Quozira unterstützt Unternehmen mit Kundenservice, Kundenerlebnis, Backoffice und Geschäftsabläufen, Buchhaltungsverwaltung, Qualitätsberichten und praktischen digitalen Lösungen. Der Umfang wird an den Bedarf des jeweiligen Unternehmens angepasst.",
    customer_care:
      "Quozira kann Kundenanfragen, Wünsche, Beschwerden und Nachfassaktionen über vereinbarte Kanäle wie Telefon, E-Mail, Live-Chat und Nachrichten bearbeiten. Die Teams richten sich nach Ihren Servicevorgaben und Eskalationsverfahren.",
    social_messaging:
      "Ja. Quozira kann Unternehmen dabei unterstützen, Kundengespräche über WhatsApp Business und vereinbarte soziale Kanäle zu betreuen. Unser Team antwortet mit freigegebenen Informationen, organisiert Anfragen und leitet komplexe Fragen weiter. Das ist eine Dienstleistung für Unternehmen, keine veröffentlichte WhatsApp-Nummer von Quozira.",
    business_operations:
      "Quozira hilft bei der Organisation des Tagesgeschäfts durch Prozesskoordination, administrative Unterstützung, Dokumentation, Aufgabenverfolgung und Managementberichte.",
    accounting_bookkeeping:
      "Buchhaltungsunterstützung kann das Ordnen von Rechnungen und Belegen, die Erfassung von Transaktionen, Verbindlichkeiten und Forderungen, Unterstützung bei Abstimmungen sowie Managementübersichten umfassen. Der genaue Umfang richtet sich nach Ihrem Bedarf; regulierte Einreichungen und fachliche Beurteilungen müssen entsprechend qualifizierte Fachkräfte übernehmen.",
    business_support:
      "Geschäftsunterstützung kann Backoffice-Verwaltung, Daten- und Dokumentenverarbeitung, Auftrags- und Anfragebearbeitung, Prozesskoordination und Personalverwaltung umfassen.",
    digital_solutions:
      "Quozira kann Unternehmen bei der Einrichtung praktischer CRM- oder Ticketsysteme, der Verbesserung digitaler Abläufe und der Organisation von Kundenserviceprozessen mit vorhandenen Tools unterstützen.",
    pricing:
      "Quozira veröffentlicht Richtpreise unter /pricing. Das endgültige Angebot hängt von Leistungsumfang, Kanälen, Zeiten, Mengen und Komplexität ab. Das Team kann Ihre Anforderungen prüfen und ein schriftliches Angebot bestätigen.",
    contact:
      "Ich kann Ihre Frage direkt an das Quozira-Team weiterleiten. Nutzen Sie das Anfrageformular; das Team antwortet Ihnen per E-Mail.",
    unknown:
      "Quozira unterstützt Unternehmen mit Kundenservice, WhatsApp- und Social-Media-Nachrichten, Geschäftsabläufen, Buchhaltungsunterstützung und praktischen digitalen Lösungen. Bei Fragen zu einem bestimmten Zertifikat, einer Anforderung oder einem Unternehmensdetail kann ich Ihre Nachricht an das Team weitergeben.",
  },
  es: {
    greeting:
      "¡Hola! Soy el asistente virtual de Quozira. Pregúntame sobre nuestros servicios, atención por WhatsApp, operaciones o contabilidad.",
    services:
      "Quozira apoya a organizaciones con atención y experiencia del cliente, operaciones y tareas administrativas, apoyo contable, informes de calidad y soluciones digitales prácticas. El alcance se acuerda según las necesidades de cada organización.",
    customer_care:
      "Quozira puede gestionar consultas, solicitudes, reclamaciones y seguimientos de clientes en los canales acordados, como teléfono, correo electrónico, chat en vivo y mensajería. Los equipos siguen sus pautas de servicio y procedimientos de escalamiento.",
    social_messaging:
      "Sí. Quozira puede ayudar a las empresas a gestionar conversaciones con clientes por WhatsApp Business y las redes sociales acordadas. El equipo puede responder con información aprobada, organizar solicitudes y escalar preguntas complejas. Es un servicio para empresas, no un número público de WhatsApp de Quozira.",
    business_operations:
      "Quozira ayuda a organizar las operaciones diarias mediante coordinación de procesos, apoyo administrativo, documentación, seguimiento de tareas e informes de gestión.",
    accounting_bookkeeping:
      "El apoyo contable puede incluir organizar facturas y recibos, registrar transacciones, cuentas por pagar y cobrar, apoyo para conciliaciones y resúmenes de gestión. El alcance depende de sus necesidades; las declaraciones reguladas y los juicios contables profesionales deben estar a cargo de profesionales cualificados.",
    business_support:
      "El apoyo empresarial puede incluir administración de oficina, procesamiento de datos y documentos, gestión de pedidos o solicitudes, coordinación de flujos de trabajo y administración de personal.",
    digital_solutions:
      "Quozira puede ayudar a las organizaciones a configurar herramientas prácticas de CRM o gestión de tickets, mejorar flujos digitales y organizar procesos de atención al cliente con las herramientas que ya utilizan.",
    pricing:
      "Quozira publica precios orientativos en /pricing. El presupuesto definitivo depende del alcance, los canales, los horarios, los volúmenes y la complejidad. El equipo puede revisar tus requisitos y confirmar un presupuesto por escrito.",
    contact:
      "Puedo enviar su pregunta directamente al equipo de Quozira. Use el formulario de consulta y el equipo le responderá por correo electrónico.",
    unknown:
      "Quozira apoya a organizaciones con atención al cliente, mensajería por WhatsApp y redes sociales, operaciones empresariales, apoyo contable y soluciones digitales prácticas. Si preguntas por un certificado, requisito o dato específico de la empresa, puedo enviar tu consulta al equipo.",
  },
};

const DETAILS = {
  en: {
    services:
      "Quozira is a business services company focused on dependable customer care, customer experience and business operations. Support can include phone, email, live chat and messaging, back-office administration, bookkeeping assistance, quality reporting and practical digital tools. Each engagement starts with an agreed scope, working arrangements and escalation process.",
    customer_care:
      "Customer-care support can cover phone, email, live chat and messaging enquiries, complaint handling, follow-ups and customer feedback. Teams learn the organisation’s approved information and tone, resolve routine requests and pass complex or sensitive cases to the right people.",
    social_messaging:
      "For WhatsApp Business and social channels, Quozira can help organise incoming conversations, prepare approved answers, respond during agreed service hours, track follow-ups and escalate sensitive cases. Channels and responsibilities are agreed with each client; this is a service Quozira provides to businesses, not a public Quozira WhatsApp contact number.",
    business_operations:
      "Operations and management support can include mapping workflows, documenting procedures, coordinating routine tasks, organising records, tracking follow-ups and preparing clear management summaries. The exact responsibilities and reporting are agreed with each organisation.",
    accounting_bookkeeping:
      "The agreed work may include organising invoices and receipts, transaction-record support, accounts-payable and receivable administration, reconciliation schedules and management summaries. Scope depends on the client’s systems and needs. Regulated filings and professional accounting judgements belong with appropriately qualified professionals.",
    business_support:
      "Back-office support can include data entry, document processing, order and request processing, workflow coordination and workforce administration. Quozira agrees the process, quality checks, access and escalation rules with each client before work begins.",
    digital_solutions:
      "Digital support focuses on practical tools such as CRM or ticketing setup, workflow improvements and customer-service automation for routine tasks. The tools and safeguards are chosen for the organisation, with people handling complex customer needs.",
    pricing:
      "A tailored quote depends on the service scope, contact channels, operating hours, expected volumes and complexity. Share those details in the inquiry form and the Quozira team can review them before discussing a suitable proposal.",
    contact:
      "The inquiry form sends your question to the Quozira team at the configured business email and sends a receipt to your email address. Include the service you’re interested in and any useful context so the team can respond more specifically.",
  },
  fr: {
    services:
      "Quozira est une société de services aux entreprises axée sur le service client, l’expérience client et les opérations. L’accompagnement peut inclure le téléphone, l’e-mail, le chat et la messagerie, l’administration, le soutien comptable, le suivi qualité et des outils numériques pratiques. Chaque mission commence par un périmètre, des modalités et des procédures d’escalade convenus.",
    customer_care:
      "Le service client peut couvrir les demandes par téléphone, e-mail, chat et messagerie, la gestion des réclamations, les suivis et les retours clients. Les équipes apprennent les informations et le ton approuvés, traitent les demandes courantes et transmettent les cas complexes ou sensibles aux personnes compétentes.",
    social_messaging:
      "Pour WhatsApp Business et les réseaux sociaux, Quozira peut organiser les conversations entrantes, préparer des réponses approuvées, répondre pendant les horaires convenus, suivre les demandes et transmettre les cas sensibles. Les canaux et responsabilités sont définis avec chaque client ; il s’agit d’un service aux entreprises, pas d’un numéro WhatsApp public de Quozira.",
    business_operations:
      "Le soutien aux opérations et à la gestion peut inclure la cartographie des processus, la documentation des procédures, la coordination des tâches, l’organisation des dossiers, le suivi et la préparation de synthèses de gestion. Les responsabilités et rapports sont convenus avec chaque organisation.",
    accounting_bookkeeping:
      "Selon le périmètre convenu, le soutien peut inclure le classement des factures et reçus, le suivi des opérations, l’administration des dettes et créances, des tableaux de rapprochement et des synthèses de gestion. Les déclarations réglementées et avis comptables professionnels doivent être confiés à des professionnels qualifiés.",
    business_support:
      "Le soutien administratif peut inclure la saisie de données, le traitement de documents, le suivi des commandes et demandes, la coordination des processus et l’administration des équipes. Les procédures, contrôles qualité, accès et escalades sont définis avec chaque client.",
    digital_solutions:
      "Le soutien numérique concerne des outils pratiques comme la configuration CRM ou ticketing, l’amélioration des processus et l’automatisation de tâches courantes. Les outils et contrôles sont adaptés à l’organisation, avec une intervention humaine pour les besoins complexes.",
    pricing:
      "Un devis personnalisé dépend du périmètre, des canaux, des horaires, des volumes et de la complexité. Indiquez ces éléments dans le formulaire afin que l’équipe Quozira puisse les examiner et proposer une réponse adaptée.",
    contact:
      "Le formulaire transmet votre demande à l’adresse professionnelle configurée de Quozira et envoie un accusé de réception à votre adresse e-mail. Précisez le service concerné et le contexte utile pour aider l’équipe à vous répondre.",
  },
  de: {
    services:
      "Quozira ist ein Dienstleistungsunternehmen mit Schwerpunkt auf Kundenservice, Kundenerlebnis und Geschäftsabläufen. Dazu können Telefon, E-Mail, Live-Chat und Nachrichten, Backoffice-Verwaltung, Buchhaltungsunterstützung, Qualitätsberichte und praktische digitale Tools gehören. Umfang, Arbeitsweise und Eskalationswege werden je Auftrag vereinbart.",
    customer_care:
      "Kundenservice kann Anfragen per Telefon, E-Mail, Live-Chat und Nachricht, Beschwerdebearbeitung, Nachfassaktionen und Kundenfeedback umfassen. Teams arbeiten mit freigegebenen Informationen und dem gewünschten Ton, lösen Routineanfragen und leiten komplexe oder sensible Fälle weiter.",
    social_messaging:
      "Für WhatsApp Business und soziale Kanäle kann Quozira eingehende Gespräche organisieren, freigegebene Antworten vorbereiten, während vereinbarter Zeiten reagieren, Nachfassaktionen verfolgen und sensible Fälle weiterleiten. Kanäle und Aufgaben werden mit dem Kunden abgestimmt; es handelt sich um eine Dienstleistung für Unternehmen, nicht um eine öffentliche WhatsApp-Kontaktnummer von Quozira.",
    business_operations:
      "Unterstützung für Betrieb und Management kann Prozessübersichten, Verfahrensdokumentation, Aufgabenkoordination, Aktenorganisation, Nachverfolgung und klare Managementübersichten umfassen. Zuständigkeiten und Berichte werden mit jedem Unternehmen vereinbart.",
    accounting_bookkeeping:
      "Je nach vereinbartem Umfang kann die Unterstützung das Ordnen von Rechnungen und Belegen, Transaktionserfassung, Debitoren- und Kreditorenverwaltung, Abstimmungsübersichten und Managementberichte umfassen. Regulierte Einreichungen und fachliche Beurteilungen müssen qualifizierte Fachkräfte übernehmen.",
    business_support:
      "Backoffice-Unterstützung kann Dateneingabe, Dokumentenbearbeitung, Auftrags- und Anfragebearbeitung, Prozesskoordination und Personalverwaltung umfassen. Abläufe, Qualitätskontrollen, Zugriffe und Eskalationen werden vorab abgestimmt.",
    digital_solutions:
      "Digitale Unterstützung umfasst praktische Tools wie CRM- oder Ticketsystem-Einrichtung, Prozessverbesserungen und Automatisierung von Routineaufgaben. Tools und Schutzmaßnahmen werden passend zum Unternehmen ausgewählt; komplexe Kundenanliegen bleiben in menschlicher Betreuung.",
    pricing:
      "Ein individuelles Angebot hängt von Umfang, Kanälen, Betriebszeiten, erwarteten Mengen und Komplexität ab. Tragen Sie diese Angaben in das Anfrageformular ein, damit das Quozira-Team sie prüfen und eine passende Rückmeldung geben kann.",
    contact:
      "Das Anfrageformular sendet Ihre Nachricht an die konfigurierte Geschäftsadresse von Quozira und eine Eingangsbestätigung an Ihre E-Mail-Adresse. Nennen Sie den gewünschten Service und hilfreichen Kontext, damit das Team gezielter antworten kann.",
  },
  es: {
    services:
      "Quozira es una empresa de servicios empresariales centrada en atención al cliente, experiencia del cliente y operaciones. El apoyo puede incluir teléfono, correo, chat y mensajería, administración, apoyo contable, informes de calidad y herramientas digitales prácticas. Cada servicio comienza con un alcance, unas condiciones y unas reglas de escalamiento acordadas.",
    customer_care:
      "La atención al cliente puede incluir consultas por teléfono, correo, chat y mensajería, gestión de reclamaciones, seguimientos y comentarios de clientes. Los equipos utilizan información y tono aprobados, resuelven solicitudes rutinarias y escalan casos complejos o sensibles.",
    social_messaging:
      "Para WhatsApp Business y redes sociales, Quozira puede organizar conversaciones entrantes, preparar respuestas aprobadas, responder durante los horarios acordados, hacer seguimiento y escalar casos sensibles. Los canales y responsabilidades se acuerdan con cada cliente; es un servicio para empresas, no un número público de WhatsApp de Quozira.",
    business_operations:
      "El apoyo operativo y de gestión puede incluir mapear flujos de trabajo, documentar procedimientos, coordinar tareas, organizar registros, hacer seguimiento y preparar resúmenes para la dirección. Las responsabilidades y los informes se acuerdan con cada organización.",
    accounting_bookkeeping:
      "Según el alcance acordado, el apoyo puede incluir organizar facturas y recibos, registrar transacciones, administrar cuentas por pagar y cobrar, preparar conciliaciones y resúmenes de gestión. Las declaraciones reguladas y los juicios contables profesionales deben estar a cargo de profesionales cualificados.",
    business_support:
      "El apoyo administrativo puede incluir entrada de datos, procesamiento de documentos, gestión de pedidos y solicitudes, coordinación de flujos y administración de personal. Los procesos, controles de calidad, accesos y escalamiento se acuerdan con cada cliente.",
    digital_solutions:
      "El apoyo digital se centra en herramientas prácticas como configurar CRM o sistemas de tickets, mejorar flujos de trabajo y automatizar tareas rutinarias. Las herramientas y protecciones se adaptan a cada organización, y las necesidades complejas siguen contando con atención humana.",
    pricing:
      "Un presupuesto personalizado depende del alcance, los canales, los horarios, los volúmenes previstos y la complejidad. Incluye estos datos en el formulario para que el equipo de Quozira pueda revisarlos y responderte con una propuesta adecuada.",
    contact:
      "El formulario envía tu consulta al correo empresarial configurado de Quozira y una confirmación a tu dirección de correo. Indica el servicio que te interesa y el contexto útil para que el equipo pueda responderte mejor.",
  },
};

const FAQS = [
  {
    intent: "pricing",
    service: "general",
    priority: 100,
    keywords: {
      en: ["price", "prices", "pricing", "cost", "costs", "quote", "quotation", "estimate", "how much", "how much does it cost", "how much does customer service cost", "how much does outsourcing cost", "what does customer support cost", "rates", "price list", "fixed prices", "fees", "budget"],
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
      en: ["accounting", "bookkeeping", "book keeping", "can you help with bookkeeping", "do you offer bookkeeping", "invoice", "invoices", "accounts payable", "accounts receivable", "financial records", "tax administration"],
      fr: ["comptabilité", "comptabilite", "tenue des comptes", "facture", "factures", "comptes fournisseurs", "comptes clients", "documents fiscaux"],
      de: ["buchhaltung", "rechnungswesen", "buchführung", "buchfuhrung", "rechnung", "rechnungen", "kreditoren", "debitoren", "steuerunterlagen"],
      es: ["contabilidad", "contable", "libros contables", "factura", "facturas", "cuentas por pagar", "cuentas por cobrar", "documentos fiscales"],
    },
    answer: "accounting_bookkeeping",
  },
  {
    intent: "social_messaging",
    service: "social_messaging",
    priority: 85,
    keywords: {
      en: ["whatsapp", "whatsapp business", "do you support whatsapp", "can you help with whatsapp", "whatsapp customer service", "whatsapp customer enquiries", "whatsapp customer inquiries", "manage whatsapp messages", "answer whatsapp messages", "social media messaging", "social media customer service", "social messaging", "instagram messages", "facebook messenger"],
      fr: ["whatsapp", "whatsapp business", "messagerie sur les réseaux sociaux", "messagerie sociale", "messages instagram", "facebook messenger"],
      de: ["whatsapp", "whatsapp business", "social media nachrichten", "nachrichten in sozialen medien", "instagram nachrichten", "facebook messenger"],
      es: ["whatsapp", "whatsapp business", "mensajería en redes sociales", "mensajeria en redes sociales", "mensajería social", "mensajeria social", "mensajes de instagram", "facebook messenger"],
    },
    answer: "social_messaging",
  },
  {
    intent: "customer_care",
    service: "customer_care",
    priority: 80,
    keywords: {
      en: ["customer care", "customer service", "customer support", "customer experience", "customer", "customers", "what does customer service include", "how does customer support work", "how do you handle complaints", "complaint handling", "manage customer enquiries", "manage customer inquiries", "customer queries", "outsource customer service", "customer service outsourcing", "answer customer calls", "call centre", "call center", "contact centre", "contact center", "live chat support"],
      fr: ["service client", "service clientèle", "assistance client", "expérience client", "experience client", "comment gérer les réclamations", "comment gerer les reclamations", "traitement des réclamations", "traitement des reclamations", "demandes des clients", "centre d'appel", "centre d appels"],
      de: ["kundenservice", "kundendienst", "kundenbetreuung", "kundenerlebnis", "wie gehen sie mit beschwerden um", "beschwerden bearbeiten", "kundenanfragen", "kundensupport"],
      es: ["atención al cliente", "atencion al cliente", "servicio al cliente", "soporte al cliente", "experiencia del cliente", "cómo gestionan las quejas", "como gestionan las quejas", "gestión de reclamaciones", "gestion de reclamaciones", "consultas de clientes"],
    },
    answer: "customer_care",
  },
  {
    intent: "business_operations",
    service: "business_operations",
    priority: 70,
    keywords: {
      en: ["business operations", "operations management", "management support", "business administration", "business process outsourcing", "what is business process outsourcing", "what tasks can you take over", "back office operations", "operations support", "process management", "workflow management", "manage operations", "management", "operations"],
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
      en: ["business support", "back office", "back-office", "what back office tasks can you handle", "what can be outsourced", "administrative support", "admin outsourcing", "data entry", "document processing", "workforce administration"],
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
      en: ["services", "what services do you provide", "what do you do", "what does quozira do", "what do you offer", "service offering", "about quozira", "company", "your company", "organization", "organisation", "who are you", "who is quozira", "what is quozira", "your plan", "company plan", "company overview"],
      fr: ["services", "que faites-vous", "que fait quozira", "que proposez-vous", "présentation de quozira", "presentation de quozira", "entreprise", "votre entreprise", "qui êtes-vous", "qui etes vous", "qu'est-ce que quozira", "votre plan"],
      de: ["dienstleistungen", "was macht quozira", "was bieten sie an", "was bietet quozira", "über quozira", "uber quozira", "unternehmen", "ihr unternehmen", "wer sind sie", "was ist quozira", "ihr plan"],
      es: ["servicios", "qué hacen", "que hacen", "qué ofrece quozira", "que ofrece quozira", "a qué se dedica quozira", "a que se dedica quozira", "empresa", "su empresa", "quién eres", "quien eres", "qué es quozira", "que es quozira", "su plan"],
    },
    answer: "services",
  },
  {
    intent: "contact",
    service: "general",
    priority: 40,
    keywords: {
      en: ["contact", "contact you", "how can i get in touch", "email you", "speak to someone", "talk to a person", "talk to your team", "human help", "person"],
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

const FOLLOW_UPS = {
  en: ["tell me more", "more", "more details", "more information", "explain more", "what else", "go on", "continue", "tell me about it", "how does that work"],
  fr: ["dites m'en plus", "dis m'en plus", "plus", "plus de détails", "plus de details", "plus d'informations", "plus d informations", "expliquez davantage", "et ensuite"],
  de: ["erzählen sie mir mehr", "erzaehl mir mehr", "mehr", "mehr details", "mehr informationen", "mehr dazu", "erklären sie mehr", "erklaeren sie mehr", "und weiter"],
  es: ["cuéntame más", "cuentame mas", "más", "mas", "más detalles", "mas detalles", "más información", "mas informacion", "explícame más", "explicame mas", "qué más", "que mas"],
};

const FOLLOW_UP_FILLERS = {
  en: new Set(["about", "answer", "can", "details", "do", "does", "else", "explain", "go", "how", "i", "information", "info", "is", "it", "me", "more", "on", "please", "previous", "tell", "that", "the", "there", "this", "what", "work", "works", "you"]),
  fr: new Set(["a", "davantage", "de", "details", "dites", "dis", "d", "en", "et", "expliquez", "informations", "m", "moi", "plus", "precedente", "reponse", "sur", "vous"]),
  de: new Set(["antwort", "bitte", "das", "dazu", "erzahlen", "erzahl", "erklaren", "erklaeren", "koennen", "mehr", "mir", "sie", "und", "weiter", "vorherige", "wie"]),
  es: new Set(["acerca", "algo", "anterior", "cuentame", "de", "detalles", "el", "explícame", "explicame", "informacion", "información", "mas", "más", "me", "sobre", "que", "qué", "respuesta", "la", "lo", "eso", "esto", "dime", "por", "favor"]),
};

const STOP_WORDS = {
  en: new Set(["a", "an", "and", "are", "can", "could", "do", "does", "for", "how", "i", "is", "it", "me", "my", "of", "on", "or", "our", "please", "the", "to", "we", "what", "when", "where", "who", "with", "you", "your"]),
  fr: new Set(["a", "au", "aux", "avec", "de", "des", "du", "elle", "en", "est", "et", "il", "je", "la", "le", "les", "moi", "nous", "ou", "par", "pour", "que", "qui", "quoi", "sur", "un", "une", "vous", "votre"]),
  de: new Set(["aber", "als", "am", "an", "auf", "aus", "bei", "das", "dem", "den", "der", "des", "die", "ein", "eine", "einer", "eines", "für", "fur", "mit", "oder", "und", "was", "wer", "wie", "wir", "zu", "zum", "zur", "sie", "ihr"]),
  es: new Set(["a", "al", "con", "de", "del", "el", "ella", "en", "es", "la", "las", "lo", "los", "mi", "para", "por", "que", "quien", "se", "su", "un", "una", "y", "yo", "tu", "usted"]),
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

function scoreFaq(query, phrases, language) {
  const paddedQuery = ` ${query} `;
  const queryWords = new Set(query.split(" "));
  let score = 0;

  for (const phrase of phrases) {
    const normalizedPhrase = normalizeText(phrase);
    if (!normalizedPhrase) continue;

    if (paddedQuery.includes(` ${normalizedPhrase} `)) {
      score = Math.max(score, 1000);
      continue;
    }

    const meaningfulWords = normalizedPhrase
      .split(" ")
      .filter((word) => word.length > 2 && !STOP_WORDS[language].has(word));
    const overlap = meaningfulWords.filter((word) => queryWords.has(word));
    if (overlap.length > 0) {
      score = Math.max(
        score,
        overlap.length * 5 + (meaningfulWords.length === 1 ? 2 : 0),
      );
    }
  }
  return score;
}

function isContextOnlyFollowUp(query, language) {
  return query
    .split(" ")
    .every((word) => FOLLOW_UP_FILLERS[language].has(word));
}

/**
 * @param {string} input
 * @param {ChatLanguage} language
 * @param {{ intent: FaqIntent, service: InquiryService } | undefined} previousContext
 * @returns {FaqReply}
 */
export function getFaqReply(input, language, previousContext) {
  const query = normalizeText(input);
  if (!query) {
    return {
      intent: "unknown",
      answer: FALLBACK[language],
      service: "general",
      offerInquiry: true,
    };
  }

  const rankedFaqs = FAQS
    .map((faq) => ({
      faq,
      score: scoreFaq(query, faq.keywords[language], language),
    }))
    .filter((result) => result.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || b.faq.priority - a.faq.priority,
    );
  const matched = rankedFaqs[0]?.faq;
  const followUp = matchesAnyPhrase(query, FOLLOW_UPS[language]);

  if (
    followUp &&
    /\b(certificat|certifications|credential|credentials)\b/i.test(query) &&
    previousContext
  ) {
    return {
      intent: "unknown",
      answer: FALLBACK[language],
      service: "general",
      offerInquiry: true,
    };
  }

  if (followUp) {
    const explicitTopic =
      matched && matched.intent !== "greeting" ? matched : undefined;
    if (!explicitTopic && !isContextOnlyFollowUp(query, language)) {
      return {
        intent: "unknown",
        answer: FALLBACK[language],
        service: "general",
        offerInquiry: true,
      };
    }
    const contextFaq =
      previousContext &&
      !["greeting", "unknown"].includes(previousContext.intent)
        ? FAQS.find((faq) => faq.intent === previousContext.intent)
        : undefined;
    const topic = explicitTopic ?? contextFaq;
    const intent = topic?.intent ?? "services";
    return {
      intent,
      answer: DETAILS[language][intent] ?? DETAILS[language].services,
      service:
        explicitTopic?.service ??
        previousContext?.service ??
        topic?.service ??
        "general",
      offerInquiry: true,
    };
  }

  const inferredService = rankedFaqs
    .map((result) => result.faq)
    .find((faq) =>
      !["pricing", "services", "contact", "greeting"].includes(faq.intent),
    );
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
