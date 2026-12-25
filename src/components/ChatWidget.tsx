"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type SenderType = "visitor" | "agent" | "assistant";

type ChatMessage = {
  id?: string | number;
  content?: string;
  sender_type?: SenderType;
  created_at?: string;
};

type WorkspaceMessages = {
  messages?: ChatMessage[];
  agentTyping?: boolean;
  aiState?: "AI_ACTIVE" | "WAITING_FOR_AGENT" | "AGENT_ACTIVE" | "HUMAN_QUEUE";
};

function formatTimestamp(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [invitationVisible, setInvitationVisible] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [agentTyping, setAgentTyping] = useState(false);
  const [aiState, setAiState] = useState<WorkspaceMessages["aiState"]>("AI_ACTIVE");
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [language, setLanguage] = useState<"en" | "fr">("en");
  const [followBottom, setFollowBottom] = useState(true);
  const messagesRef = useRef<HTMLDivElement>(null);

  const copy =
    language === "en"
      ? {
          title: "QUOZIRA support",
          ai: "AI customer-support assistant",
          welcome: "Hello. I’m QUOZIRA’s virtual assistant. How can I help?",
          invitationTitle: "How can we help?",
          invitationText: "Questions about our services or need support? Let’s start a conversation.",
          invitationAction: "Start chat",
          placeholder: "Write your message...",
          send: "Send",
          human: "Request a human agent",
          humanSent:
            "Your request will be sent to the support team through QUOZIRA Connect.",
          unavailable:
            "The chat is temporarily unavailable. Please try again.",
          waiting:
            "Your request for a human agent has been received. Waiting for an available agent.",
          agent:
            "A human agent has joined the conversation.",
          queue:
            "No agent is currently available. Your request has been left in the support queue.",
          close: "Close chat",
          open: "Open QUOZIRA chat",
          typing: "The assistant is typing",
        }
      : {
          title: "Assistance QUOZIRA",
          ai: "Assistant virtuel du service client",
          welcome:
            "Bonjour. Je suis l’assistant virtuel de QUOZIRA. Comment puis-je vous aider ?",
          invitationTitle: "Comment pouvons-nous vous aider ?",
          invitationText: "Une question sur nos services ou besoin d’assistance ? Commençons la conversation.",
          invitationAction: "Démarrer le chat",
          placeholder: "Écrivez votre message...",
          send: "Envoyer",
          human: "Demander un agent humain",
          humanSent:
            "Votre demande sera envoyée à l’équipe d’assistance via QUOZIRA Connect.",
          unavailable:
            "Le chat est temporairement indisponible. Veuillez réessayer.",
          waiting:
            "Votre demande d’agent humain a été reçue. En attente d’un agent disponible.",
          agent:
            "Un agent humain a rejoint la conversation.",
          queue:
            "Aucun agent n’est actuellement disponible. Votre demande reste dans la file d’attente.",
          close: "Fermer le chat",
          open: "Ouvrir le chat QUOZIRA",
          typing: "L’assistant écrit",
        };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (window.sessionStorage.getItem("quozira-chat-invitation-dismissed") !== "true") {
          setInvitationVisible(true);
        }
      } catch {
        setInvitationVisible(true);
      }
    }, 2800);

    return () => window.clearTimeout(timer);
  }, []);

  function dismissInvitation() {
    setInvitationVisible(false);
    try {
      window.sessionStorage.setItem("quozira-chat-invitation-dismissed", "true");
    } catch {
      // The invitation remains hidden for the current component session.
    }
  }

  function openChat() {
    dismissInvitation();
    setFollowBottom(true);
    setOpen(true);
  }

  async function refresh() {
    try {
      const response = await fetch("/api/connect/messages", {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("messages");
      const data = (await response.json()) as WorkspaceMessages;
      setMessages(
        (data.messages ?? []).filter(
          (message): message is ChatMessage =>
            Boolean(message.content) &&
            (message.sender_type === "visitor" ||
              message.sender_type === "agent" ||
              message.sender_type === "assistant"),
        ),
      );
      setAgentTyping(data.agentTyping === true);
      setAiState(data.aiState);
    } catch {
      setStatus(copy.unavailable);
    }
  }

  useEffect(() => {
    if (!open) return;
    fetch("/api/connect/session", { method: "POST" }).catch(() => undefined);
    const initialRefresh = window.setTimeout(() => {
      void refresh();
    }, 0);
    const interval = window.setInterval(refresh, 2000);
    return () => {
      window.clearTimeout(initialRefresh);
      window.clearInterval(interval);
    };
    // refresh reads the current language only for status copy.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open || !followBottom) return;
    const target = messagesRef.current;
    if (target) target.scrollTop = target.scrollHeight;
  }, [open, messages, agentTyping, followBottom]);

  function handleMessagesScroll() {
    const target = messagesRef.current;
    if (!target) return;
    const distanceFromBottom =
      target.scrollHeight - target.scrollTop - target.clientHeight;
    setFollowBottom(distanceFromBottom < 80);
  }

  function scrollToLatest() {
    const target = messagesRef.current;
    if (!target) return;
    target.scrollTo({ top: target.scrollHeight, behavior: "smooth" });
    setFollowBottom(true);
  }

  async function sendMessage(event: FormEvent) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || sending) return;
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/connect/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      if (!response.ok) throw new Error("send");
      setDraft("");
      await refresh();
    } catch {
      setStatus(copy.unavailable);
    } finally {
      setSending(false);
    }
  }

  async function requestHuman() {
    setStatus(copy.waiting);
    try {
      const response = await fetch("/api/connect/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content:
            language === "en"
              ? "I would like to speak with a human agent."
              : "Je souhaite parler à un agent humain.",
        }),
      });
      if (!response.ok) throw new Error("handover");
      await refresh();
    } catch {
      setStatus(copy.unavailable);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-[2147483000] sm:bottom-6 sm:right-6">
      {open && (
        <section
          role="dialog"
          aria-label={copy.title}
          className="relative mb-3 flex h-[min(620px,calc(100vh-100px))] w-[calc(100vw-32px)] max-w-[390px] flex-col overflow-hidden rounded-lg border border-silver-300 bg-white shadow-[0_24px_70px_rgba(8,26,44,.28)]"
        >
          <header className="flex items-start justify-between bg-navy-950 px-5 py-4 text-white">
            <div>
              <h2 className="text-base font-bold">{copy.title}</h2>
              <p className="mt-1 text-xs text-white/65">{copy.ai}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLanguage(language === "en" ? "fr" : "en")}
                className="rounded border border-white/25 px-2 py-1 text-xs font-semibold"
                aria-label={language === "en" ? "Passer en français" : "Switch to English"}
              >
                {language === "en" ? "FR" : "EN"}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-8 w-8 place-items-center rounded text-xl"
                aria-label={copy.close}
              >
                ×
              </button>
            </div>
          </header>

          <div
            ref={messagesRef}
            className="flex-1 overflow-y-auto bg-silver-50 px-4 py-4"
            aria-live="polite"
            onScroll={handleMessagesScroll}
          >
            {aiState === "WAITING_FOR_AGENT" && (
              <p className="mb-3 rounded-md border border-brand/20 bg-brand-pale px-3 py-2 text-xs leading-5 text-navy-950">
                {copy.waiting}
              </p>
            )}
            {aiState === "AGENT_ACTIVE" && (
              <p className="mb-3 rounded-md border border-brand/20 bg-brand-pale px-3 py-2 text-xs leading-5 text-navy-950">
                {copy.agent}
              </p>
            )}
            {aiState === "HUMAN_QUEUE" && (
              <p className="mb-3 rounded-md border border-silver-300 bg-white px-3 py-2 text-xs leading-5 text-navy-950">
                {copy.queue}
              </p>
            )}
            {messages.length === 0 && (
              <div className="max-w-[85%] rounded-md rounded-bl-sm border border-silver-200 bg-white px-3.5 py-3 text-sm leading-6 text-navy-950">
                {copy.welcome}
              </div>
            )}
            {messages.map((message, index) => {
              const visitor = message.sender_type === "visitor";
              return (
                <div
                  key={message.id ?? index}
                  className={`mt-3 flex ${visitor ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-md px-3.5 py-2.5 text-sm leading-6 ${
                      visitor
                        ? "rounded-br-sm bg-brand text-white"
                        : "rounded-bl-sm border border-silver-200 bg-white text-navy-950"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{message.content}</p>
                    {formatTimestamp(message.created_at) && (
                      <time className={`mt-1 block text-[10px] ${visitor ? "text-white/65" : "text-ink-soft"}`}>
                        {formatTimestamp(message.created_at)}
                      </time>
                    )}
                  </div>
                </div>
              );
            })}
            {agentTyping && (
              <div className="mt-3 text-xs text-ink-soft" role="status">
                {copy.typing}...
              </div>
            )}
          </div>

          {!followBottom && (
            <button
              type="button"
              onClick={scrollToLatest}
              className="absolute bottom-[92px] left-1/2 -translate-x-1/2 rounded-full border border-silver-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-950 shadow-md"
            >
              {language === "en" ? "Jump to latest" : "Voir les derniers"}
            </button>
          )}

          <div className="border-t border-silver-200 bg-white p-3">
            <button
              type="button"
              onClick={requestHuman}
              className="mb-3 text-xs font-semibold text-brand hover:text-brand-dark"
            >
              {copy.human}
            </button>
            {status && <p className="mb-2 text-xs text-ink-soft" role="status">{status}</p>}
            <form onSubmit={sendMessage} className="flex gap-2">
              <label htmlFor="quozira-chat-message" className="sr-only">
                {copy.placeholder}
              </label>
              <input
                id="quozira-chat-message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={copy.placeholder}
                maxLength={4000}
                className="min-w-0 flex-1 rounded-md border border-silver-300 px-3 py-2.5 text-sm text-navy-950 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                {copy.send}
              </button>
            </form>
          </div>
        </section>
      )}

      {!open && invitationVisible && (
        <div className="absolute bottom-[72px] right-0 w-[calc(100vw-32px)] max-w-[320px] rounded-lg border border-silver-200 bg-white p-4 shadow-[0_18px_50px_rgba(8,26,44,.22)]">
          <button
            type="button"
            onClick={dismissInvitation}
            className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded text-lg text-ink-soft hover:bg-silver-50 hover:text-navy-950"
            aria-label={language === "en" ? "Dismiss chat invitation" : "Fermer l’invitation"}
          >
            ×
          </button>
          <p className="pr-7 text-sm font-bold text-navy-950">{copy.invitationTitle}</p>
          <p className="mt-1.5 pr-2 text-sm leading-5 text-ink-soft">{copy.invitationText}</p>
          <button
            type="button"
            onClick={openChat}
            className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark"
          >
            {copy.invitationAction}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-expanded={open}
        aria-label={open ? copy.close : copy.open}
        className="ml-auto flex h-14 items-center gap-2.5 rounded-full bg-navy-950 px-5 text-sm font-bold text-white shadow-[0_12px_35px_rgba(8,26,44,.28)] transition-transform hover:-translate-y-0.5"
      >
        {open ? (
          <span aria-hidden="true" className="text-xl leading-none">×</span>
        ) : (
          <>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{language === "en" ? "Chat with us" : "Parlons-nous"}</span>
          </>
        )}
      </button>
    </div>
  );
}
