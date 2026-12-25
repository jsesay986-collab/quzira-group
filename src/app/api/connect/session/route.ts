import { NextResponse } from "next/server";

const API_BASE =
  process.env.QUOZIRA_CONNECT_API_BASE_URL?.replace(/\/$/, "") ||
  "https://workspace.quozira.com";
const WIDGET_ID =
  process.env.QUOZIRA_CONNECT_WIDGET_ID ||
  "20d16252-955a-4562-865e-a85051351a0a";
const PUBLIC_SITE_URL =
  process.env.QUOZIRA_PUBLIC_SITE_URL || "https://www.quozira.com";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
    }
  }

  const response = await fetch(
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

  if (!response.ok) {
    return NextResponse.json(
      { error: "Chat service is temporarily unavailable." },
      { status: 502 },
    );
  }

  const data = (await response.json()) as { token?: string };
  if (!data.token) {
    return NextResponse.json(
      { error: "Chat session could not be created." },
      { status: 502 },
    );
  }

  const result = NextResponse.json({ ok: true });
  result.cookies.set("quozira_connect_session", data.token, {
    httpOnly: true,
    secure: new URL(request.url).protocol === "https:",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return result;
}
