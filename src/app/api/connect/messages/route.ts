import { NextRequest, NextResponse } from "next/server";

const API_BASE =
  process.env.QUOZIRA_CONNECT_API_BASE_URL?.replace(/\/$/, "") ||
  "https://workspace.quozira.com";
const WIDGET_ID =
  process.env.QUOZIRA_CONNECT_WIDGET_ID ||
  "20d16252-955a-4562-865e-a85051351a0a";
const PUBLIC_SITE_URL =
  process.env.QUOZIRA_PUBLIC_SITE_URL || "https://www.quozira.com";

async function ensureToken(request: NextRequest) {
  const token = request.cookies.get("quozira_connect_session")?.value;
  if (token) return token;

  const sessionResponse = await fetch(
    `${API_BASE}/api/connect/widgets/${WIDGET_ID}/session`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: PUBLIC_SITE_URL,
      },
      body: "{}",
      cache: "no-store",
    },
  );
  if (!sessionResponse.ok) return null;
  const data = (await sessionResponse.json()) as { token?: string };
  return data.token ?? null;
}

function workspaceHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    Origin: PUBLIC_SITE_URL,
  };
}

function setTokenCookie(response: NextResponse, request: NextRequest, token: string) {
  response.cookies.set("quozira_connect_session", token, {
    httpOnly: true,
    secure: new URL(request.url).protocol === "https:",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return response;
}

export async function GET(request: NextRequest) {
  const token = await ensureToken(request);
  if (!token) {
    return NextResponse.json(
      { error: "Chat service is temporarily unavailable." },
      { status: 502 },
    );
  }

  const response = await fetch(
    `${API_BASE}/api/connect/widgets/${WIDGET_ID}/messages`,
    {
      headers: workspaceHeaders(token),
      cache: "no-store",
    },
  );
  if (!response.ok) {
    return NextResponse.json(
      { error: "Messages could not be loaded." },
      { status: 502 },
    );
  }

  const data = await response.json();
  const result = NextResponse.json(data);
  if (!request.cookies.get("quozira_connect_session")?.value) {
    return setTokenCookie(result, request, token);
  }
  return result;
}

export async function POST(request: NextRequest) {
  const token = await ensureToken(request);
  if (!token) {
    return NextResponse.json(
      { error: "Chat service is temporarily unavailable." },
      { status: 502 },
    );
  }

  const body = await request.text();
  if (body.length > 5000) {
    return NextResponse.json({ error: "Message is too long." }, { status: 413 });
  }

  const response = await fetch(
    `${API_BASE}/api/connect/widgets/${WIDGET_ID}/messages`,
    {
      method: "POST",
      headers: workspaceHeaders(token),
      body,
      cache: "no-store",
    },
  );
  if (!response.ok) {
    return NextResponse.json(
      { error: "Message could not be sent." },
      { status: 502 },
    );
  }

  const result = NextResponse.json({ ok: true });
  if (!request.cookies.get("quozira_connect_session")?.value) {
    return setTokenCookie(result, request, token);
  }
  return result;
}
