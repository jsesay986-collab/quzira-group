import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

const SYSTEM_PROMPT =
  "You are the Quozira website assistant. Be friendly, brief and professional. Only answer questions about Quozira. If you don't know something, say so honestly.";
const UNAVAILABLE_MESSAGE =
  "Sorry, I'm unable to reply right now. Please try again shortly or email us.";
const MAX_BODY_LENGTH = 30_000;
const MAX_MESSAGES = 30;
const MAX_MESSAGE_LENGTH = 4_000;

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseMessages(value: unknown): ChatMessage[] {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_MESSAGES) {
    throw new Error("Invalid chat message list.");
  }

  const messages = value.map((message): ChatMessage => {
    if (
      !isRecord(message) ||
      (message.role !== "user" && message.role !== "assistant") ||
      typeof message.content !== "string" ||
      !message.content.trim() ||
      message.content.length > MAX_MESSAGE_LENGTH
    ) {
      throw new Error("Invalid chat message.");
    }

    return {
      role: message.role,
      content: message.content.trim(),
    };
  });

  if (messages[messages.length - 1]?.role !== "user") {
    throw new Error("The latest chat message must be from the visitor.");
  }

  return messages;
}

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_LENGTH) {
      throw new Error("Chat request is too large.");
    }

    const body: unknown = JSON.parse(rawBody);
    if (!isRecord(body)) {
      throw new Error("Invalid chat request.");
    }

    const messages = parseMessages(body.messages);
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error("Anthropic API key is not configured.");
    }

    const anthropic = new Anthropic({ apiKey });
    const response = await anthropic.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: 500,
      system: SYSTEM_PROMPT,
      messages,
    });
    const reply = response.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n")
      .trim();

    if (!reply) {
      throw new Error("Anthropic returned no text.");
    }

    return NextResponse.json(
      { reply },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Quozira assistant request failed:", error);
    return NextResponse.json(
      { reply: UNAVAILABLE_MESSAGE },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }
}
