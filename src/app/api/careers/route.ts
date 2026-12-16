import { NextResponse } from "next/server";

const MAX_BODY_BYTES = 5 * 1024 * 1024;
const MAX_REQUESTS = 3;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const requestCounts = new Map<string, { count: number; expiresAt: number }>();

function isRateLimited(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const current = requestCounts.get(clientIp);

  if (!current || current.expiresAt <= now) {
    requestCounts.set(clientIp, { count: 1, expiresAt: now + RATE_WINDOW_MS });
    return false;
  }

  if (current.count >= MAX_REQUESTS) return true;
  current.count += 1;
  return false;
}

function cleanText(value: FormDataEntryValue | null, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function isValidEmail(value: string) {
  return value.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ message: "This request could not be verified." }, { status: 403 });
  }

  if (!request.headers.get("content-type")?.includes("multipart/form-data")) {
    return NextResponse.json({ message: "A multipart application is required." }, { status: 415 });
  }

  if (isRateLimited(request)) {
    return NextResponse.json({ message: "Too many applications have been submitted. Please try again later." }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ message: "The application data could not be read." }, { status: 400 });
  }

  if (cleanText(form.get("website"), 100)) {
    return NextResponse.json({ message: "Your application could not be submitted." }, { status: 400 });
  }

  const name = cleanText(form.get("name"), 120);
  const email = cleanText(form.get("email"), 254);
  const phone = cleanText(form.get("phone"), 40);
  const position = cleanText(form.get("position"), 120);
  const message = cleanText(form.get("message"), 4000);
  const cv = form.get("cv");

  if (
    !name ||
    !isValidEmail(email) ||
    !position ||
    message.length < 20 ||
    !(cv instanceof File)
  ) {
    return NextResponse.json({ message: "Please complete all required fields and attach your CV." }, { status: 400 });
  }

  const lowerName = cv.name.toLowerCase();
  const allowedExtension = [".pdf", ".doc", ".docx"].some((extension) => lowerName.endsWith(extension));
  if (!allowedExtension || cv.size > MAX_BODY_BYTES) {
    return NextResponse.json({ message: "Please attach a PDF, DOC or DOCX file smaller than 5 MB." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  const devMode = !apiKey || !from;

  if (devMode) {
    console.log("[DEV MODE] Careers application received (email not configured):", {
      name, email, phone, position, cvName: cv.name, cvSize: cv.size,
      message: message.slice(0, 200),
    });
    return NextResponse.json({
      message: "Thank you. Your application has been received (development mode).",
    });
  }

  const recipient =
    process.env.CAREERS_TO_EMAIL?.trim() ||
    process.env.CHAT_INQUIRY_TO_EMAIL?.trim() ||
    "careers@quozira.com";
  const cvBytes = Buffer.from(await cv.arrayBuffer());

  const internalText = [
    "New Quozira careers application",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Position: ${position}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const internalHtml = `
    <h2>New Quozira careers application</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
    <p><strong>Position:</strong> ${escapeHtml(position)}</p>
    <p><strong>Message:</strong><br>${escapeHtml(message).replace(/\r?\n/g, "<br>")}</p>
  `;

  const payload = {
    from,
    to: [recipient],
    reply_to: email,
    subject: `Careers application: ${position}`,
    text: internalText,
    html: internalHtml,
    attachments: [
      {
        filename: cv.name,
        content: cvBytes.toString("base64"),
      },
    ],
  };

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Resend rejected a career application:", response.status);
      return NextResponse.json({ message: "We could not submit your application. Please try again." }, { status: 502 });
    }
  } catch (error) {
    console.error(
      "Career application email delivery failed:",
      error instanceof Error ? error.message : "Unknown email delivery error.",
    );
    return NextResponse.json({ message: "We could not submit your application. Please try again." }, { status: 502 });
  }

  return NextResponse.json({
    message: "Thank you. Your application has been received.",
  });
}
