"use client";

import { useEffect, useRef, useState } from "react";

type Language = "en" | "fr" | "de" | "es";
type Msg = { role: "customer" | "ai"; text: string };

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
    placeholder: string;
    send: string;
    open: string;
    close: string;
    error: string;
    wait: string;
    human: string;
  }
> = {
  en: {
    title: "Quozira AI",
    subtitle: "Online 24/7",
    greeting: "Hello! I'm Quozira AI. How can I help you today?",
    placeholder: "Type your message...",
    send: "Send",
    open: "Open chat",
    close: "Close chat",
    error: "Sorry, something went wrong. Please try again in a moment.",
    wait: "Too many messages. Please wait a moment.",
    human: "A team member will reply to you here soon.",
  },
  fr: {
    title: "Quozira AI",
    subtitle: "En ligne 24h/24, 7j/7",
    greeting: "Bonjour ! Je suis Quozira AI. Comment puis-je vous aider ?",
    placeholder: "Écrivez votre message...",
    send: "Envoyer",
    open: "Ouvrir le chat",
    close: "Fermer le chat",
    error: "Désolé, une erreur est survenue. Veuillez réessayer.",
    wait: "Trop de messages. Veuillez patienter un instant.",
    human: "Un membre de l'équipe vous répondra bientôt ici.",
  },
  de: {
    title: "Quozira AI",
    subtitle: "Rund um die Uhr online",
    greeting: "Hallo! Ich bin Quozira AI. Wie kann ich Ihnen helfen?",
    placeholder: "Nachricht eingeben...",
    send: "Senden",
    open: "Chat öffnen",
    close: "Chat schließen",
    error: "Entschuldigung, etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    wait: "Zu viele Nachrichten. Bitte warten Sie einen Moment.",
    human: "Ein Teammitglied antwortet Ihnen hier in Kürze.",
  },
  es: {
    title: "Quozira AI",
    subtitle: "En línea 24/7",
    greeting: "¡Hola! Soy Quozira AI. ¿En qué puedo ayudarte?",
    placeholder: "Escribe tu mensaje...",
    send: "Enviar",
    open: "Abrir chat",
    close: "Cerrar chat",
    error: "Lo siento, algo salió mal. Inténtalo de nuevo en un momento.",
    wait: "Demasiados mensajes. Espera un momento.",
    human: "Un miembro del equipo te responderá aquí pronto.",
  },
};

const TOKEN_KEY = "quozira_chat_token";
const MESSAGES_KEY = "quozira_chat_messages";
const LANG_KEY = "quozira_chat_lang";

const CSS = `
.qz-button{position:fixed;right:20px;bottom:20px;z-index:2147483000;width:60px;height:60px;border-radius:50%;border:none;background:#1e3a5f;color:#fff;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;transition:transform .15s ease}
.qz-button:hover{transform:scale(1.07)}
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
.qz-ai{align-self:flex-start;background:#fff;border:1px solid #e3e7ee;border-bottom-left-radius:4px}
.qz-customer{align-self:flex-end;background:#1e3a5f;color:#fff;border-bottom-right-radius:4px}
.qz-typing{color:#6b7280;font-style:italic}
.qz-footer{display:flex;gap:8px;padding:10px;border-top:1px solid #e3e7ee;background:#fff}
.qz-input{flex:1;border:1px solid #cfd6e0;border-radius:10px;padding:10px 12px;font-size:14px;outline:none;font-family:inherit}
.qz-input:focus{border-color:#1e3a5f}
.qz-send{background:#1e3a5f;color:#fff;border:none;border-radius:10px;padding:0 16px;font-size:14px;font-weight:600;cursor:pointer}
.qz-send:disabled{opacity:.5;cursor:not-allowed}
`;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const tokenRef = useRef<string>("");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Load saved token, messages and language
  useEffect(() => {
    try {
      tokenRef.current = localStorage.getItem(TOKEN_KEY) || "";
      const saved = localStorage.getItem(MESSAGES_KEY);
      if (saved) setMessages(JSON.parse(saved) as Msg[]);
      const savedLang = localStorage.getItem(LANG_KEY) as Language | null;
      if (savedLang && LANGS.some((l) => l.code === savedLang)) {
        setLanguage(savedLang);
      } else {
        const browser = (navigator.language || "en").slice(0, 2) as Language;
        if (LANGS.some((l) => l.code === browser)) setLanguage(browser);
      }
    } catch {
      // storage not available, ignore
    }
  }, []);

  // Save messages
  useEffect(() => {
    try {
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages.slice(-50)));
    } catch {
      // ignore
    }
  }, [messages]);

  // Scroll down on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending, open]);

  const t = UI[language];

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
                key={i}
                className={`qz-msg ${m.role === "customer" ? "qz-customer" : "qz-ai"}`}
              >
                {m.text}
              </div>
            ))}
            {sending && <div className="qz-msg qz-ai qz-typing">...</div>}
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
          </div>
        </div>
      )}

      <button
        className="qz-button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t.close : t.open}
      >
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