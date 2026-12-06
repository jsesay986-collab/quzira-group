"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  getFaqReply,
  getWelcomeMessage,
  INQUIRY_SERVICES,
  type ChatLanguage,
  type FaqIntent,
  type InquiryService,
} from "@/lib/chat-faq.mjs";
import "./chat-widget.css";

type ChatMessage = {
  id: number;
  role: "assistant" | "customer";
  text: string;
  offerInquiry?: boolean;
  service?: InquiryService;
  intent?: FaqIntent;
};

const LANGUAGE_OPTIONS: { value: ChatLanguage; label: string }[] = [
  { value: "en", label: "English" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "es", label: "Español" },
];

const COPY: Record<
  ChatLanguage,
  {
    title: string;
    subtitle: string;
    teaser: string;
    open: string;
    close: string;
    language: string;
    placeholder: string;
    send: string;
    typing: string;
    suggestions: string[];
    inquiryButton: string;
    quoteButton: string;
    formTitle: string;
    name: string;
    optional: string;
    email: string;
    service: string;
    message: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    cancel: string;
    sending: string;
    formError: string;
    confirmation: string;
    honeypot: string;
  }
> = {
  en: {
    title: "Quozira Support",
    subtitle: "How can we help?",
    teaser: "Hello! I’m here to answer questions about Quozira.",
    open: "Open Quozira chat",
    close: "Close chat",
    language: "Chat language",
    placeholder: "Ask a question...",
    send: "Send",
    typing: "Quozira is typing",
    suggestions: [
      "What services does Quozira offer?",
      "Tell me about customer care",
      "Do you support WhatsApp?",
      "Do you offer bookkeeping support?",
      "Can I request a quote?",
    ],
    inquiryButton: "Send an inquiry to our team",
    quoteButton: "Request a tailored quote",
    formTitle: "Contact the Quozira team",
    name: "Your name",
    optional: "optional",
    email: "Email address",
    service: "Service you’re interested in",
    message: "How can we help?",
    namePlaceholder: "Name",
    emailPlaceholder: "you@example.com",
    messagePlaceholder: "Tell us what you’d like to know...",
    submit: "Send inquiry",
    cancel: "Back to chat",
    sending: "Sending...",
    formError: "We couldn’t send your inquiry. Please try again or email info@quozira.com.",
    confirmation:
      "Thank you for contacting Quozira! Your inquiry has been received. Our team will review your message and get back to you by email.",
    honeypot: "Leave this field empty",
  },
  fr: {
    title: "Assistance Quozira",
    subtitle: "Comment pouvons-nous vous aider ?",
    teaser: "Bonjour ! Je peux répondre à vos questions sur Quozira.",
    open: "Ouvrir le chat Quozira",
    close: "Fermer le chat",
    language: "Langue du chat",
    placeholder: "Posez une question...",
    send: "Envoyer",
    typing: "Quozira écrit",
    suggestions: [
      "Quels services Quozira propose-t-elle ?",
      "Parlez-moi du service client",
      "Proposez-vous une assistance WhatsApp ?",
      "Proposez-vous un soutien comptable ?",
      "Puis-je demander un devis ?",
    ],
    inquiryButton: "Transmettre une demande à notre équipe",
    quoteButton: "Demander un devis personnalisé",
    formTitle: "Contacter l’équipe Quozira",
    name: "Votre nom",
    optional: "facultatif",
    email: "Adresse e-mail",
    service: "Service qui vous intéresse",
    message: "Comment pouvons-nous vous aider ?",
    namePlaceholder: "Nom",
    emailPlaceholder: "vous@exemple.com",
    messagePlaceholder: "Dites-nous ce que vous souhaitez savoir...",
    submit: "Envoyer la demande",
    cancel: "Retour au chat",
    sending: "Envoi...",
    formError: "Votre demande n’a pas pu être envoyée. Réessayez ou écrivez à info@quozira.com.",
    confirmation:
      "Merci d’avoir contacté Quozira ! Votre demande a bien été reçue. Notre équipe l’examinera et vous répondra par e-mail.",
    honeypot: "Laissez ce champ vide",
  },
  de: {
    title: "Quozira Support",
    subtitle: "Wie können wir helfen?",
    teaser: "Hallo! Ich beantworte gern Ihre Fragen zu Quozira.",
    open: "Quozira-Chat öffnen",
    close: "Chat schließen",
    language: "Chatsprache",
    placeholder: "Stellen Sie eine Frage...",
    send: "Senden",
    typing: "Quozira schreibt",
    suggestions: [
      "Welche Dienstleistungen bietet Quozira an?",
      "Erzählen Sie mir etwas über Kundenservice",
      "Bieten Sie WhatsApp-Support an?",
      "Bieten Sie Buchhaltungsunterstützung an?",
      "Kann ich ein Angebot anfragen?",
    ],
    inquiryButton: "Anfrage an unser Team senden",
    quoteButton: "Individuelles Angebot anfragen",
    formTitle: "Quozira-Team kontaktieren",
    name: "Ihr Name",
    optional: "optional",
    email: "E-Mail-Adresse",
    service: "Interessante Dienstleistung",
    message: "Wie können wir helfen?",
    namePlaceholder: "Name",
    emailPlaceholder: "sie@beispiel.de",
    messagePlaceholder: "Was möchten Sie wissen?",
    submit: "Anfrage senden",
    cancel: "Zurück zum Chat",
    sending: "Wird gesendet...",
    formError: "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@quozira.com.",
    confirmation:
      "Vielen Dank für Ihre Nachricht an Quozira! Ihre Anfrage ist eingegangen. Unser Team prüft sie und antwortet Ihnen per E-Mail.",
    honeypot: "Dieses Feld leer lassen",
  },
  es: {
    title: "Atención de Quozira",
    subtitle: "¿Cómo podemos ayudarte?",
    teaser: "¡Hola! Puedo responder tus preguntas sobre Quozira.",
    open: "Abrir el chat de Quozira",
    close: "Cerrar el chat",
    language: "Idioma del chat",
    placeholder: "Escribe una pregunta...",
    send: "Enviar",
    typing: "Quozira está escribiendo",
    suggestions: [
      "¿Qué servicios ofrece Quozira?",
      "Cuéntame sobre atención al cliente",
      "¿Ofrecen atención por WhatsApp?",
      "¿Ofrecen apoyo contable?",
      "¿Puedo solicitar un presupuesto?",
    ],
    inquiryButton: "Enviar una consulta al equipo",
    quoteButton: "Solicitar un presupuesto personalizado",
    formTitle: "Contactar con el equipo de Quozira",
    name: "Tu nombre",
    optional: "opcional",
    email: "Correo electrónico",
    service: "Servicio que te interesa",
    message: "¿Cómo podemos ayudarte?",
    namePlaceholder: "Nombre",
    emailPlaceholder: "tu@ejemplo.com",
    messagePlaceholder: "Cuéntanos qué te gustaría saber...",
    submit: "Enviar consulta",
    cancel: "Volver al chat",
    sending: "Enviando...",
    formError: "No pudimos enviar tu consulta. Inténtalo de nuevo o escribe a info@quozira.com.",
    confirmation:
      "¡Gracias por contactar con Quozira! Hemos recibido tu consulta. Nuestro equipo revisará tu mensaje y te responderá por correo electrónico.",
    honeypot: "Deja este campo vacío",
  },
};

function getBrowserLanguage(): ChatLanguage {
  const browserLanguage =
    typeof navigator === "undefined" ? "en" : navigator.language.slice(0, 2);
  return LANGUAGE_OPTIONS.some((option) => option.value === browserLanguage)
    ? (browserLanguage as ChatLanguage)
    : "en";
}

export default function ChatWidget() {
  const [language, setLanguage] = useState<ChatLanguage>("en");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, role: "assistant", text: getWelcomeMessage("en") },
  ]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryService, setInquiryService] =
    useState<InquiryService>("general");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [inquiryError, setInquiryError] = useState("");
  const [sending, setSending] = useState(false);
  const nextId = useRef(0);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);
  const isTypingRef = useRef(false);
  const lastContextRef = useRef<{
    intent: FaqIntent;
    service: InquiryService;
  }>({ intent: "greeting", service: "general" });
  const copy = COPY[language];

  useEffect(() => {
    const detectedLanguage = getBrowserLanguage();
    const languageTimer = window.setTimeout(() => {
      setLanguage(detectedLanguage);
      setMessages((previous) =>
        previous.length === 1 && previous[0].id === 0
          ? [{ ...previous[0], text: getWelcomeMessage(detectedLanguage) }]
          : previous,
      );
    }, 0);
    const greetingTimer = window.setTimeout(() => setShowGreeting(true), 2500);
    return () => {
      window.clearTimeout(languageTimer);
      window.clearTimeout(greetingTimer);
    };
  }, []);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, inquiryOpen, isTyping, open]);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  useEffect(
    () => () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }
    },
    [],
  );

  function createMessage(message: Omit<ChatMessage, "id">): ChatMessage {
    nextId.current += 1;
    return { ...message, id: nextId.current };
  }

  function sendQuestion(text: string) {
    const question = text.trim();
    if (!question || isTypingRef.current) return;
    const reply = getFaqReply(question, language, lastContextRef.current);
    const customerMessage = createMessage({
      role: "customer",
      text: question,
    });
    const assistantMessage = createMessage({
      role: "assistant",
      text: reply.answer,
      offerInquiry: reply.offerInquiry,
      service: reply.service,
      intent: reply.intent,
    });
    setMessages((previous) => [...previous, customerMessage]);
    setInput("");
    isTypingRef.current = true;
    setIsTyping(true);
    const delay = Math.min(1800, Math.max(850, 500 + reply.answer.length * 8));
    typingTimerRef.current = window.setTimeout(() => {
      lastContextRef.current = {
        intent: reply.intent,
        service: reply.service,
      };
      setMessages((previous) => [...previous, assistantMessage]);
      isTypingRef.current = false;
      setIsTyping(false);
      typingTimerRef.current = null;
    }, delay);
  }

  function openInquiry(service: InquiryService = "general", message = "") {
    setInquiryService(service);
    setInquiryMessage(message);
    setInquiryError("");
    setInquiryOpen(true);
    setShowGreeting(false);
    setOpen(true);
  }

  function onChatSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendQuestion(input);
  }

  function onChatKeyDown(event: ReactKeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !isTypingRef.current) {
      event.preventDefault();
      sendQuestion(input);
    }
  }

  async function onInquirySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setInquiryError("");

    try {
      const response = await fetch("/api/chat/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: inquiryName.trim(),
          email: inquiryEmail.trim(),
          service: inquiryService,
          message: inquiryMessage.trim(),
          language,
          company: honeypot,
        }),
      });

      const result: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const errorMessage =
          result &&
          typeof result === "object" &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : copy.formError;
        setInquiryError(errorMessage);
        return;
      }

      if (
        !result ||
        typeof result !== "object" ||
        !("success" in result) ||
        result.success !== true ||
        !("confirmation" in result) ||
        typeof result.confirmation !== "string"
      ) {
        throw new Error(copy.formError);
      }

      setInquiryOpen(false);
      setInquiryName("");
      setInquiryEmail("");
      setInquiryMessage("");
      setHoneypot("");
      const confirmationMessage = createMessage({
        role: "assistant",
        text: result.confirmation,
      });
      setMessages((previous) => [...previous, confirmationMessage]);
    } catch (error) {
      console.error("Chatbot inquiry submission failed:", error);
      setInquiryError(copy.formError);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="qz-chat">
      {showGreeting && !open && (
        <div className="qz-chat-teaser">
          <button
            className="qz-chat-teaser-close"
            type="button"
            onClick={() => setShowGreeting(false)}
            aria-label={copy.close}
          >
            ×
          </button>
          <button
            className="qz-chat-teaser-content"
            type="button"
            onClick={() => {
              setShowGreeting(false);
              setOpen(true);
            }}
          >
            {copy.teaser}
          </button>
        </div>
      )}

      {open && (
        <section
          className="qz-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="qz-chat-title"
        >
          <header className="qz-chat-header">
            <div className="qz-chat-brand">
              <span className="qz-chat-brand-mark" aria-hidden="true">
                Q
              </span>
              <div>
                <h2 id="qz-chat-title">{copy.title}</h2>
                <p>{copy.subtitle}</p>
              </div>
            </div>
            <div className="qz-chat-header-actions">
              <label className="qz-chat-sr-only" htmlFor="qz-chat-language">
                {copy.language}
              </label>
              <select
                id="qz-chat-language"
                className="qz-chat-language"
                value={language}
                onChange={(event) =>
                  setLanguage(event.target.value as ChatLanguage)
                }
              >
                {LANGUAGE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <button
                className="qz-chat-close"
                type="button"
                onClick={() => setOpen(false)}
                aria-label={copy.close}
              >
                ×
              </button>
            </div>
          </header>

          <div className="qz-chat-body" role="log" aria-live="polite">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`qz-chat-message qz-chat-message-${message.role}`}
              >
                <p>{message.text}</p>
                {message.offerInquiry && (
                  <button
                    className="qz-chat-inquiry-link"
                    type="button"
                    onClick={() => {
                      const previous = messages[index - 1];
                      openInquiry(
                        message.service,
                        previous?.role === "customer" ? previous.text : "",
                      );
                    }}
                  >
                    {message.intent === "pricing"
                      ? copy.quoteButton
                      : copy.inquiryButton}
                  </button>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="qz-chat-message qz-chat-message-assistant qz-chat-typing" role="status">
                <span className="qz-chat-typing-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="qz-chat-sr-only">{copy.typing}</span>
              </div>
            )}

            {messages.length === 1 && !inquiryOpen && (
              <div className="qz-chat-suggestions">
                <p>
                  {language === "en"
                    ? "Try asking:"
                    : language === "fr"
                      ? "Essayez :"
                      : language === "de"
                        ? "Fragen Sie zum Beispiel:"
                        : "Prueba a preguntar:"}
                </p>
                {copy.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendQuestion(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {inquiryOpen ? (
            <form
              className="qz-chat-inquiry-form"
              onSubmit={onInquirySubmit}
            >
              <h3>{copy.formTitle}</h3>
              <div className="qz-chat-form-row">
                <label>
                  {copy.name} <span>({copy.optional})</span>
                  <input
                    autoComplete="name"
                    maxLength={120}
                    value={inquiryName}
                    onChange={(event) => setInquiryName(event.target.value)}
                  />
                </label>
                <label>
                  {copy.email}
                  <input
                    autoComplete="email"
                    type="email"
                    required
                    maxLength={254}
                    value={inquiryEmail}
                    onChange={(event) => setInquiryEmail(event.target.value)}
                  />
                </label>
              </div>
              <label>
                {copy.service}
                <select
                  value={inquiryService}
                  onChange={(event) =>
                    setInquiryService(event.target.value as InquiryService)
                  }
                >
                  {INQUIRY_SERVICES.map((service) => (
                    <option key={service.value} value={service.value}>
                      {service.labels[language]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {copy.message}
                <textarea
                  required
                  rows={3}
                  maxLength={4000}
                  value={inquiryMessage}
                  onChange={(event) => setInquiryMessage(event.target.value)}
                />
              </label>
              <label className="qz-chat-honeypot" aria-hidden="true">
                {copy.honeypot}
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </label>
              {inquiryError && (
                <p className="qz-chat-error" role="alert">
                  {inquiryError}
                </p>
              )}
              <div className="qz-chat-form-actions">
                <button
                  className="qz-chat-cancel"
                  type="button"
                  onClick={() => {
                    setInquiryOpen(false);
                    setInquiryError("");
                  }}
                  disabled={sending}
                >
                  {copy.cancel}
                </button>
                <button
                  className="qz-chat-submit"
                  type="submit"
                  disabled={sending || !inquiryEmail.trim() || !inquiryMessage.trim()}
                >
                  {sending ? copy.sending : copy.submit}
                </button>
              </div>
            </form>
          ) : (
            <form className="qz-chat-composer" onSubmit={onChatSubmit}>
              <label className="qz-chat-sr-only" htmlFor="qz-chat-input">
                {copy.placeholder}
              </label>
              <textarea
                id="qz-chat-input"
                rows={1}
                maxLength={1000}
                value={input}
                placeholder={copy.placeholder}
                disabled={isTyping}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onChatKeyDown}
              />
              <button
                type="submit"
                aria-label={copy.send}
                disabled={!input.trim() || isTyping}
              >
                <svg
                  aria-hidden="true"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </form>
          )}
          <p className="qz-chat-powered">Powered by Quozira</p>
        </section>
      )}

      <button
        className="qz-chat-launcher"
        type="button"
        onClick={() => {
          setShowGreeting(false);
          setOpen((current) => !current);
        }}
        aria-label={open ? copy.close : copy.open}
        aria-expanded={open}
      >
        {open ? (
          <span className="qz-chat-launcher-close" aria-hidden="true">
            ×
          </span>
        ) : (
          <svg
            aria-hidden="true"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
          </svg>
        )}
      </button>
    </div>
  );
}
