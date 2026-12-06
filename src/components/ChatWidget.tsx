"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import "./chat-widget.css";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const INITIAL_MESSAGE: ChatMessage = {
  role: "assistant",
  content: "Hi! 👋 How can I help you today?",
};
const UNAVAILABLE_MESSAGE =
  "Sorry, I'm unable to reply right now. Please try again shortly or email us.";
const FREE_PILOT_QUICK_REPLY = "Ask about the free pilot";
const GREETING_KEY = "quozira-chat-greeting-shown";
const OPENED_KEY = "quozira-chat-opened";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export default function ChatWidget() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [greetingVisible, setGreetingVisible] = useState(false);
  const [greetingReady, setGreetingReady] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const pendingRef = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const initializeSessionState = () => {
      try {
        setHasOpened(window.sessionStorage.getItem(OPENED_KEY) === "true");
        setGreetingReady(window.sessionStorage.getItem(GREETING_KEY) !== "true");
      } catch (error) {
        console.warn("Chat greeting session storage is unavailable:", error);
        setGreetingReady(true);
      }
    };
    const timer = window.setTimeout(initializeSessionState, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!greetingReady || hasOpened) return;

    const greetingTimer = window.setTimeout(() => {
      setGreetingVisible(true);
      try {
        window.sessionStorage.setItem(GREETING_KEY, "true");
      } catch (error) {
        console.warn("Could not save chat greeting state:", error);
      }
    }, 4000);

    return () => window.clearTimeout(greetingTimer);
  }, [greetingReady, hasOpened]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, isTyping, messages]);

  function openChat() {
    setHasOpened(true);
    setGreetingVisible(false);
    setIsOpen(true);
    try {
      window.sessionStorage.setItem(OPENED_KEY, "true");
    } catch (error) {
      console.warn("Could not save chat open state:", error);
    }
  }

  async function submitMessage(content: string) {
    if (!content || pendingRef.current) return;

    const userMessage: ChatMessage = { role: "user", content };
    const conversation = [...messages, userMessage];
    setMessages(conversation);
    setInput("");
    setIsTyping(true);
    pendingRef.current = true;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation.slice(-24) }),
      });
      const result: unknown = await response.json();

      if (
        !response.ok ||
        !isRecord(result) ||
        typeof result.reply !== "string"
      ) {
        throw new Error("The assistant returned an invalid response.");
      }

      const reply = result.reply;
      setMessages((current) => [
        ...current,
        { role: "assistant", content: reply },
      ]);
    } catch (error) {
      console.error("Chat message request failed:", error);
      setMessages((current) => [
        ...current,
        { role: "assistant", content: UNAVAILABLE_MESSAGE },
      ]);
    } finally {
      pendingRef.current = false;
      setIsTyping(false);
    }
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitMessage(input.trim());
  }

  return (
    <div className="qz-assistant">
      {greetingVisible && !isOpen && (
        <div className="qz-assistant-greeting">
          <button
            type="button"
            className="qz-assistant-greeting-close"
            onClick={() => setGreetingVisible(false)}
            aria-label="Close greeting"
          >
            ×
          </button>
          <p>👋 Hi! Need help? Ask our AI assistant, available 24/7.</p>
        </div>
      )}

      {isOpen && (
        <section
          className="qz-assistant-window"
          role="dialog"
          aria-modal="false"
          aria-labelledby="qz-assistant-title"
        >
          <header className="qz-assistant-header">
            <span className="qz-assistant-mark" aria-hidden="true">
              Q
            </span>
            <h2 id="qz-assistant-title">Quozira Assistant</h2>
            <button
              type="button"
              className="qz-assistant-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </header>

          <div className="qz-assistant-messages" role="log" aria-live="polite">
            {messages.map((message, index) => (
              <div
                className={`qz-assistant-message qz-assistant-message-${message.role}`}
                key={`${message.role}-${index}`}
              >
                {message.content}
              </div>
            ))}
            {messages.length === 1 && !isTyping && (
              <button
                type="button"
                className="qz-assistant-quick-reply"
                onClick={() => void submitMessage(FREE_PILOT_QUICK_REPLY)}
              >
                {FREE_PILOT_QUICK_REPLY}
              </button>
            )}
            {isTyping && (
              <div
                className="qz-assistant-message qz-assistant-message-assistant qz-assistant-typing"
                role="status"
                aria-label="Assistant is typing"
              >
                ...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="qz-assistant-composer" onSubmit={sendMessage}>
            <label className="qz-assistant-sr-only" htmlFor="qz-assistant-input">
              Message Quozira Assistant
            </label>
            <input
              id="qz-assistant-input"
              type="text"
              value={input}
              maxLength={1000}
              placeholder="Type your message..."
              onChange={(event) => setInput(event.target.value)}
              disabled={isTyping}
            />
            <button type="submit" disabled={!input.trim() || isTyping}>
              Send
            </button>
          </form>

          <p className="qz-assistant-footer">Powered by Quozira</p>
        </section>
      )}

      <button
        type="button"
        className={`qz-assistant-launcher${hasOpened ? "" : " qz-assistant-pulse"}`}
        onClick={() => (isOpen ? setIsOpen(false) : openChat())}
        aria-label={isOpen ? "Close Quozira Assistant" : "Open Quozira Assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <span className="qz-assistant-launcher-close" aria-hidden="true">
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
        {!hasOpened && !isOpen && (
          <span className="qz-assistant-notification" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
