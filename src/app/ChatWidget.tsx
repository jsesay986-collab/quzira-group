"use client";

import { useEffect, useRef, useState } from "react";

type Language = "en" | "fr" | "de" | "es";
type Msg = { id?: string; role: "customer" | "ai" | "agent"; text: string };

const LANGS: { code: Language; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "es", label: "Español" },
];

const UI: Record<
  Language,
  {
    title: string;
    subtitle: string;
    greeting: string;
    teaser: string;
    placeholder: string;
    send: string;
    open: string;
    close: string;
    error: string;
    pollError: string;
    wait: string;
    human: string;
  }
> = {
  en: {
    title: "Ben",
    subtitle: "Quozira · Online 24/7",
    greeting: "Hello! I'm Ben from Quozira. How can I help you today?",
    teaser: "👋 Hi, I'm Ben! I'm here if you'd like to chat.",
    placeholder: "Type your message...",
    send: "Send",
    open: "Open chat",
    close: "Close chat",
    error: "Sorry, something went wrong. Please try again in a moment.",
    pollError: "New replies could not be loaded. Please check your connection.",
    wait: "Too many messages. Please wait a moment.",
    human: "A team member will reply here when available.",
  },
  fr: {
    title: "Ben",
    subtitle: "Quozira · En ligne 24h/24, 7j/7",
    greeting: "Bonjour ! Je suis Ben de Quozira. Comment puis-je vous aider ?",
    teaser: "👋 Bonjour, je suis Ben ! Je suis là si vous voulez discuter.",
    placeholder: "Écrivez votre message...",
    send: "Envoyer",
    open: "Ouvrir le chat",
    close: "Fermer le chat",
    error: "Désolé, une erreur est survenue. Veuillez réessayer.",
    pollError: "Les nouvelles réponses n'ont pas pu être chargées. Vérifiez votre connexion.",
    wait: "Trop de messages. Veuillez patienter un instant.",
    human: "Un membre de l'équipe vous répondra ici dès qu'il sera disponible.",
  },
  de: {
    title: "Ben",
    subtitle: "Quozira · Rund um die Uhr online",
    greeting: "Hallo! Ich bin Ben von Quozira. Wie kann ich Ihnen helfen?",
    teaser: "👋 Hallo, ich bin Ben! Ich bin da, wenn Sie chatten möchten.",
    placeholder: "Nachricht eingeben...",
    send: "Senden",
    open: "Chat öffnen",
    close: "Chat schließen",
    error: "Entschuldigung, etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    pollError: "Neue Antworten konnten nicht geladen werden. Bitte prüfen Sie Ihre Verbindung.",
    wait: "Zu viele Nachrichten. Bitte warten Sie einen Moment.",
    human: "Ein Teammitglied antwortet Ihnen hier, sobald es verfügbar ist.",
  },
  es: {
    title: "Ben",
    subtitle: "Quozira · En línea 24/7",
    greeting: "¡Hola! Soy Ben de Quozira. ¿En qué puedo ayudarte?",
    teaser: "👋 ¡Hola, soy Ben! Estoy aquí si quieres charlar.",
    placeholder: "Escribe tu mensaje...",
    send: "Enviar",
    open: "Abrir chat",
    close: "Cerrar chat",
    error: "Lo siento, algo salió mal. Inténtalo de nuevo en un momento.",
    pollError: "No se pudieron cargar las respuestas nuevas. Comprueba tu conexión.",
    wait: "Demasiados mensajes. Espera un momento.",
    human: "Un miembro del equipo te responderá aquí cuando esté disponible.",
  },
};

const TOKEN_KEY = "quozira_chat_token";
const MESSAGES_KEY = "quozira_chat_messages";
const LANG_KEY = "quozira_chat_lang";
const SEEN_KEY = "quozira_chat_seen";
const TEASER_DELAY_MS = 3000;

const CSS = `
.qz-button{position:fixed;right:20px;bottom:20px;z-index:2147483000;width:60px;height:60px;border-radius:50%;border:none;background:#1e3a5f;color:#fff;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;transition:transform .15s ease}
.qz-button:hover{transform:scale(1.07)}
.qz-pulse::before{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid #1e3a5f;animation:qz-pulse 1.8s ease-out infinite;pointer-events:none}
@keyframes qz-pulse{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.7);opacity:0}}
.qz-badge{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;border-radius:10px;background:#e11d48;color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;border:2px solid #fff;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
.qz-teaser{position:fixed;right:20px;bottom:92px;z-index:2147483000;max-width:250px;background:#fff;color:#1a1a1a;border-radius:16px 16px 4px 16px;box-shadow:0 8px 30px rgba(0,0,0,.22);padding:12px 30px 12px 14px;font-size:14px;line-height:1.4;cursor:pointer;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;animation:qz-pop .35s ease-out}
@keyframes qz-pop{0%{transform:translateY(10px) scale(.95);opacity:0}100%{transform:translateY(0) scale(1);opacity:1}}
.qz-teaser-x{position:absolute;top:4px;right:6px;background:none;border:none;color:#6b7280;font-size:18px;line-height:1;cursor:pointer;padding:2px 4px}
.qz-panel{position:fixed;right:20px;bottom:92px;z-index:2147483000;width:370px;max-width:calc(100vw - 32px);height:540px;max-height:calc(100vh - 120px);background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.28);display:flex;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1a1a1a}
.qz-header{background:#1e3a5f;color:#fff;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:8px}
.qz-title{font-weight:700;font-size:16px;line-height:1.2}
.qz-sub{font-size:12px;opacity:.85;margin-top:2px}
.qz-header-right{display:flex;align-items:center;gap:8px}
.qz-select{background:rgba(255,255,255,.15);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:6px;padding:4px 6px;font-size:12px;cursor:pointer}
.qz-select option{color:#1a1a1a}
.qz-x{background:none;border:none;color:#fff;font-size:22px;line-height:1;cursor:pointer;padding:0 4px}
.qz-body{flex:1;overflow-y:auto;padding:14px;background:#f5f7fa;display:flex;flex-direction:column;gap:10px}
.qz-msg{max-width:82%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.45;white-space:pre-wrap;word-wrap:break-word}
.qz-ai,.qz-agent{align-self:flex-start;background:#fff;border:1px solid #e3e7ee;border-bottom-left-radius:4px}
.qz-agent{background:#edf4ff;border-color:#c8d8ee}
.qz-customer{align-self:flex-end;background:#1e3a5f;color:#fff;border-bottom-right-radius:4px}
.qz-typing{color:#6b7280;font-style:italic}
.qz-footer{display:flex;flex-wrap:wrap;gap:8px;padding:10px;border-top:1px solid #e3e7ee;background:#fff}
.qz-powered{flex-basis:100%;margin:0;text-align:center;color:#64748b;font-size:10px;line-height:1.2}
.qz-input{flex:1;border:1px solid #cfd6e0;border-radius:10px;padding:10px 12px;font-size:14px;outline:none;font-family:inherit}
.qz-input:focus{border-color:#1e3a5f}
.qz-send{background:#1e3a5f;color:#fff;border:none;border-radius:10px;padding:0 16px;font-size:14px;font-weight:600;cursor:pointer}
.qz-send:disabled{opacity:.5;cursor:not-allowed}
`;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [messagesLoaded, setMessagesLoaded] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [seen, setSeen] = useState(false);
  const [pollError, setPollError] = useState(false);
  const tokenRef = useRef<string>("");
  const messagesLoadedRef = useRef(false);
  const knownMessageIds = useRef(new Set<string>());
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Load saved token, messages and language
  useEffect(() => {
    let active = true;
    let savedMessages: Msg[] = [];
    let savedLanguage: Language | undefined;
    let savedSeen = false;

    try {
      tokenRef.current = localStorage.getItem(TOKEN_KEY) || "";
      const saved = localStorage.getItem(MESSAGES_KEY);
      if (saved) {
        const parsedMessages = JSON.parse(saved) as Msg[];
        if (Array.isArray(parsedMessages)) {
          savedMessages = parsedMessages;
          for (const message of parsedMessages) {
            if (message.id) knownMessageIds.current.add(message.id);
          }
        }
      }
      const savedLang = localStorage.getItem(LANG_KEY) as Language | null;
      if (savedLang && LANGS.some((l) => l.code === savedLang)) {
        savedLanguage = savedLang;
      } else {
        const browser = (navigator.language || "en").slice(0, 2) as Language;
        if (LANGS.some((l) => l.code === browser)) savedLanguage = browser;
      }
      savedSeen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // storage not available, ignore
    }

    queueMicrotask(() => {
      if (!active) return;
      setMessages(savedMessages);
      if (savedLanguage) setLanguage(savedLanguage);
      setSeen(savedSeen);
      messagesLoadedRef.current = true;
      setMessagesLoaded(true);
    });

    return () => {
      active = false;
    };
  }, []);

  // Show the small "I'm here" bubble after a few seconds (once per visit)
  useEffect(() => {
    if (seen || open) return;
    const timer = setTimeout(() => setShowTeaser(true), TEASER_DELAY_MS);
    return () => clearTimeout(timer);
  }, [seen, open]);

  // Save messages
  useEffect(() => {
    if (!messagesLoadedRef.current) return;
    try {
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages.slice(-50)));
    } catch {
      // ignore
    }
  }, [messages, messagesLoaded]);

  // Scroll down on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending, open]);

  useEffect(() => {
    if (!open) return;

    async function pollAgentReplies() {
      const token = tokenRef.current;
      if (!token) return;

      try {
        const response = await fetch(
          "/api/chat",
          {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
          },
        );
        if (!response.ok) throw new Error("Chat replies could not be loaded.");
        const data: unknown = await response.json();
        if (
          !data ||
          typeof data !== "object" ||
          !("messages" in data) ||
          !Array.isArray(data.messages)
        ) {
          throw new Error("The chat reply response was invalid.");
        }

        const newMessages: Msg[] = [];
        for (const item of data.messages) {
          if (
            !item ||
            typeof item !== "object" ||
            !("id" in item) ||
            typeof item.id !== "string" ||
            !("content" in item) ||
            typeof item.content !== "string" ||
            knownMessageIds.current.has(item.id)
          ) {
            continue;
          }
          knownMessageIds.current.add(item.id);
          newMessages.push({ id: item.id, role: "agent", text: item.content });
        }
        if (newMessages.length > 0) {
          setMessages((previous) => [...previous, ...newMessages]);
        }
        setPollError(false);
      } catch (error) {
        console.error("Chat reply polling failed:", error);
        setPollError(true);
      }
    }

    void pollAgentReplies();
    const timer = window.setInterval(() => void pollAgentReplies(), 2000);
    return () => window.clearInterval(timer);
  }, [open]);

  const t = UI[language];

  function markSeen() {
    setSeen(true);
    setShowTeaser(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // ignore
    }
  }

  function openChat() {
    setOpen(true);
    markSeen();
  }

  function changeLanguage(code: Language) {
    setLanguage(code);
    try {
      localStorage.setItem(LANG_KEY, code);
    } catch {
      // ignore
    }
  }

  function addMessage(role: Msg["role"], text: string) {
    setMessages((prev) => [...prev, { role, text }]);
  }

  async function send() {
    const text = input.trim();
    if (!text || sending) return;

    setInput("");
    addMessage("customer", text);
    setSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          language,
          page: window.location.pathname,
          visitorToken: tokenRef.current,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (data && typeof data.visitorToken === "string") {
        tokenRef.current = data.visitorToken;
        try {
          localStorage.setItem(TOKEN_KEY, data.visitorToken);
        } catch {
          // ignore
        }
      }

      if (!res.ok) {
        addMessage("ai", res.status === 429 ? t.wait : t.error);
      } else if (typeof data.reply === "string" && data.reply) {
        addMessage("ai", data.reply);
      } else if (data.reply === null) {
        addMessage("ai", t.human);
      }
    } catch {
      addMessage("ai", t.error);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <style>{CSS}</style>

      {showTeaser && !open && (
        <div className="qz-teaser" onClick={openChat} role="button">
          <button
            className="qz-teaser-x"
            onClick={(e) => {
              e.stopPropagation();
              markSeen();
            }}
            aria-label={t.close}
          >
            ×
          </button>
          {t.teaser}
        </div>
      )}

      {open && (
        <div className="qz-panel" role="dialog" aria-label={t.title}>
          <div className="qz-header">
            <div>
              <div className="qz-title">{t.title}</div>
              <div className="qz-sub">{t.subtitle}</div>
            </div>
            <div className="qz-header-right">
              <select
                className="qz-select"
                value={language}
                onChange={(e) => changeLanguage(e.target.value as Language)}
                aria-label="Language"
              >
                {LANGS.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
              <button
                className="qz-x"
                onClick={() => setOpen(false)}
                aria-label={t.close}
              >
                ×
              </button>
            </div>
          </div>

          <div className="qz-body">
            <div className="qz-msg qz-ai">{t.greeting}</div>
            {messages.map((m, i) => (
              <div
                key={m.id ?? i}
                className={`qz-msg ${
                  m.role === "customer" ? "qz-customer" : m.role === "agent" ? "qz-agent" : "qz-ai"
                }`}
              >
                {m.text}
              </div>
            ))}
            {sending && <div className="qz-msg qz-ai qz-typing">...</div>}
            {pollError && <p role="status" className="text-xs text-red-700">{t.pollError}</p>}
            <div ref={bottomRef} />
          </div>

          <div className="qz-footer">
            <input
              className="qz-input"
              value={input}
              maxLength={1000}
              placeholder={t.placeholder}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
            />
            <button
              className="qz-send"
              onClick={send}
              disabled={sending || !input.trim()}
            >
              {t.send}
            </button>
            <p className="qz-powered">Powered by Quozira</p>
          </div>
        </div>
      )}

      <button
        className={`qz-button ${open ? "" : "qz-pulse"}`}
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-label={open ? t.close : t.open}
      >
        {!open && !seen && <span className="qz-badge">1</span>}
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>
    </>
  );
}