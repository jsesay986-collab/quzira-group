import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { COMPANY_INFO } from "@/lib/company-info";
import {
  calculateQuote,
  type CalculateQuoteInput,
  type QuoteChannel,
} from "@/lib/pricing";

const SYSTEM_PROMPT =
  `You are the Quozira website assistant. Be friendly, brief and professional. Only answer questions about Quozira. If you don't know something, say so honestly. Use the calculate_quote tool for supported pricing estimates; do not calculate those prices yourself.\n\n${COMPANY_INFO}`;
const UNAVAILABLE_MESSAGE =
  "Sorry, I'm unable to reply right now. Please try again shortly or email us.";
const MAX_BODY_LENGTH = 30_000;
const MAX_MESSAGES = 30;
const MAX_MESSAGE_LENGTH = 4_000;
const MAX_TOOL_ROUNDS = 3;

const CALCULATE_QUOTE_TOOL = {
  name: "calculate_quote",
  description:
    "Calculate an indicative Quozira quote for customer care, administrative support, or per resolved tickets. Use only after the visitor provides monthly hours or ticket count, the customer-care channel if relevant, and any extended-cover or contract-duration preferences.",
  input_schema: {
    type: "object",
    properties: {
      service: {
        type: "string",
        enum: [
          "customer_care",
          "administrative_support",
          "per_resolved_ticket",
        ],
        description: "The service category being estimated.",
      },
      channel: {
        type: "string",
        enum: ["email_chat_messaging", "telephone"],
        description:
          "Customer-care channel. Defaults to email, chat and messaging.",
      },
      hours: {
        type: "number",
        description: "Expected monthly agent or administrative hours.",
      },
      tickets: {
        type: "number",
        description: "Expected number of resolved tickets per month.",
      },
      extendedCover: {
        type: "boolean",
        description:
          "Whether to include the 10% to 15% evening, weekend and 24/7 cover range.",
      },
      contractMonths: {
        type: "number",
        description:
          "Contract duration in months. A 5% to 10% discount is available for six months or more.",
      },
    },
    required: ["service"],
  },
} satisfies Anthropic.Tool;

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

function parseQuoteInput(value: unknown): CalculateQuoteInput {
  if (
    !isRecord(value) ||
    (value.service !== "customer_care" &&
      value.service !== "administrative_support" &&
      value.service !== "per_resolved_ticket")
  ) {
    throw new Error("Choose a supported Quozira service.");
  }

  const optionalNumber = (key: string): number | undefined => {
    const field = value[key];
    if (field === undefined) {
      return undefined;
    }
    if (typeof field !== "number") {
      throw new Error(`${key} must be a number.`);
    }
    return field;
  };

  let channel: QuoteChannel | undefined;
  if (value.channel !== undefined) {
    if (
      value.channel !== "email_chat_messaging" &&
      value.channel !== "telephone"
    ) {
      throw new Error("Choose a supported customer-care channel.");
    }
    channel = value.channel;
  }

  let extendedCover: boolean | undefined;
  if (value.extendedCover !== undefined) {
    if (typeof value.extendedCover !== "boolean") {
      throw new Error("Extended cover must be true or false.");
    }
    extendedCover = value.extendedCover;
  }

  const hours = optionalNumber("hours");
  const tickets = optionalNumber("tickets");
  const contractMonths = optionalNumber("contractMonths");

  return {
    service: value.service,
    ...(channel ? { channel } : {}),
    ...(hours !== undefined ? { hours } : {}),
    ...(tickets !== undefined ? { tickets } : {}),
    ...(extendedCover !== undefined ? { extendedCover } : {}),
    ...(contractMonths !== undefined ? { contractMonths } : {}),
  };
}

function runQuoteTool(name: string, input: unknown) {
  if (name !== CALCULATE_QUOTE_TOOL.name) {
    throw new Error("The assistant requested an unsupported tool.");
  }

  try {
    return {
      content: JSON.stringify(calculateQuote(parseQuoteInput(input))),
    };
  } catch (error) {
    return {
      content: JSON.stringify({
        error:
          error instanceof Error
            ? error.message
            : "The quote could not be calculated.",
      }),
      is_error: true,
    };
  }
}

function getTextReply(response: Anthropic.Message): string {
  return response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();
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
    const conversation: Anthropic.MessageParam[] = messages.map(
      ({ role, content }) => ({ role, content }),
    );

    for (let round = 0; round < MAX_TOOL_ROUNDS; round += 1) {
      const response = await anthropic.messages.create({
        model: "claude-sonnet-5-5",
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        tools: [CALCULATE_QUOTE_TOOL],
        messages: conversation,
      });
      const toolUses = response.content.filter(
        (block) => block.type === "tool_use",
      );

      if (toolUses.length === 0) {
        const reply = getTextReply(response);
        if (!reply) {
          throw new Error("Anthropic returned no text.");
        }

        return NextResponse.json(
          { reply },
          { status: 200, headers: { "Cache-Control": "no-store" } },
        );
      }

      if (round === MAX_TOOL_ROUNDS - 1) {
        throw new Error("The quote tool exceeded the maximum number of rounds.");
      }

      conversation.push({ role: "assistant", content: response.content });
      conversation.push({
        role: "user",
        content: toolUses.map((toolUse): Anthropic.ToolResultBlockParam => ({
          type: "tool_result",
          tool_use_id: toolUse.id,
          ...runQuoteTool(toolUse.name, toolUse.input),
        })),
      });
    }

    throw new Error("The assistant did not return a response.");
  } catch (error) {
    console.error("Quozira assistant request failed:", error);
    return NextResponse.json(
      { reply: UNAVAILABLE_MESSAGE },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }
}
