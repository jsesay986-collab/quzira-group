import { NextResponse } from "next/server";
import { sendEmail, isEmailConfigured } from "@/lib/email";

const MAX_BODY_LENGTH = 12_000;
const MAX_REQUESTS = 5;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const requestCounts = new Map<string, { count: number; expiresAt: number }>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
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

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ message: "This request could not be verified." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ message: "A JSON request is required." }, { status: 415 });
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_LENGTH) {
    return NextResponse.json({ message: "The enquiry is too long." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ message: "The enquiry data is invalid." }, { status: 400 });
  }
  if (!isRecord(body)) {
    return NextResponse.json({ message: "The enquiry data is invalid." }, { status: 400 });
  }
  if (cleanText(body.website, 100)) {
    return NextResponse.json({ message: "The enquiry could not be submitted." }, { status: 400 });
  }

  const type = ["client", "partnership", "careers", "general"].includes(cleanText(body.type, 20))
    ? cleanText(body.type, 20)
    : "general";
  const name = cleanText(body.name, 120);
  const company = cleanText(body.company, 160);
  const email = cleanText(body.email, 254);
  const phone = cleanText(body.phone, 40);
  const country = cleanText(body.country, 100);
  const industry = cleanText(body.industry, 100);
  const service = cleanText(body.service, 160);
  const employees = cleanText(body.employees, 20);
  const preferredContactTime = cleanText(body.preferredContactTime, 50);
  const communicationChannel = cleanText(body.communicationChannel, 50);
  const startDate = cleanText(body.startDate, 20);
  const monthlyVolume = cleanText(body.monthlyVolume, 100);
  const budgetRange = cleanText(body.budgetRange, 100);
  const requirements = cleanText(body.requirements, 4000);
  const comments = cleanText(body.comments, 2000);

  if (
    !name ||
    !isValidEmail(email) ||
    requirements.length < 20 ||
    (type === "client" && !service)
  ) {
    return NextResponse.json({ message: "Please complete the required fields with a valid email address." }, { status: 400 });
  }
  if (isRateLimited(request)) {
    return NextResponse.json({ message: "Too many enquiries have been submitted. Please try again later." }, { status: 429 });
  }

  const devMode = !isEmailConfigured();

  if (devMode) {
    console.log("[DEV MODE] Contact enquiry received (email not configured):", {
      type, name, company, email, phone, country, industry, service, employees, preferredContactTime, communicationChannel, startDate, monthlyVolume, budgetRange,
      requirements: requirements.slice(0, 200),
      comments: comments.slice(0, 200),
    });
    return NextResponse.json({
      message: type === "client"
        ? "Thank you. Your quote request has been received (development mode)."
        : "Thank you. Your enquiry has been received (development mode).",
    });
  }

  const recipient =
    type === "client"
      ? process.env.CHAT_INQUIRY_TO_EMAIL?.trim() || "info@quozira.com"
      : type === "partnership"
        ? process.env.CHAT_INQUIRY_TO_EMAIL?.trim() || "info@quozira.com"
        : type === "careers"
          ? process.env.CAREERS_TO_EMAIL?.trim() || "careers@quozira.com"
          : "info@quozira.com";

  const internalText = [
    type === "client" ? "New Quozira quote request" : "New Quozira website enquiry",
    "",
    `Name: ${name}`,
    `Company: ${company || "Not provided"}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Country: ${country || "Not provided"}`,
    `Type: ${type}`,
    ...(type === "client" ? [
      `Industry: ${industry || "Not provided"}`,
      `Service: ${service || "Not provided"}`,
      `Estimated team size: ${employees || "Not provided"}`,
      `Preferred contact time: ${preferredContactTime || "Not provided"}`,
      `Preferred communication channel: ${communicationChannel || "Not provided"}`,
      `Expected start date: ${startDate || "Not provided"}`,
      `Estimated monthly volume: ${monthlyVolume || "Not provided"}`,
      `Indicative budget range: ${budgetRange || "Not provided"}`,
    ] : []),
    "",
    "Requirements:",
    requirements,
    "",
    "Additional comments:",
    comments || "Not provided",
  ].join("\n");

  const internalHtml = `
    <h2>${escapeHtml(type === "client" ? "New Quozira quote request" : "New Quozira website enquiry")}</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Company:</strong> ${escapeHtml(company || "Not provided")}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
    <p><strong>Country:</strong> ${escapeHtml(country || "Not provided")}</p>
    ${type === "client" ? `
    <p><strong>Industry:</strong> ${escapeHtml(industry || "Not provided")}</p>
    <p><strong>Service:</strong> ${escapeHtml(service || "Not provided")}</p>
    <p><strong>Estimated team size:</strong> ${escapeHtml(employees || "Not provided")}</p>
    <p><strong>Preferred contact time:</strong> ${escapeHtml(preferredContactTime || "Not provided")}</p>
    <p><strong>Preferred communication channel:</strong> ${escapeHtml(communicationChannel || "Not provided")}</p>
    <p><strong>Expected start date:</strong> ${escapeHtml(startDate || "Not provided")}</p>
    <p><strong>Estimated monthly volume:</strong> ${escapeHtml(monthlyVolume || "Not provided")}</p>
    <p><strong>Indicative budget range:</strong> ${escapeHtml(budgetRange || "Not provided")}</p>
    ` : ""}
    <p><strong>Requirements:</strong><br>${escapeHtml(requirements).replace(/\r?\n/g, "<br>")}</p>
    <p><strong>Additional comments:</strong><br>${escapeHtml(comments || "Not provided").replace(/\r?\n/g, "<br>")}</p>
  `;

  const customerText = [
    `Hello${name ? ` ${name}` : ""},`,
    "",
    "Thank you for contacting Quozira. We have received your enquiry.",
    "Our team will review the information and reply to you by email.",
    "",
    "This confirmation is not a quotation or service commitment.",
    "",
    "Kind regards,",
    "Quozira",
  ].join("\n");

  try {
    const [internalResult, customerResult] = await Promise.all([
      sendEmail({
        to: recipient,
        replyTo: email,
        subject: type === "client" ? `Quote request: ${service}` : `Website enquiry: ${type}`,
        text: internalText,
        html: internalHtml,
      }),
      sendEmail({
        to: email,
        subject: "We received your Quozira enquiry",
        text: customerText,
      }),
    ]);

    if (!internalResult.success) {
      console.error("Email delivery failed for internal notification:", internalResult.reason);
      return NextResponse.json({ message: "We could not submit your enquiry. Please try again." }, { status: 502 });
    }
  } catch (error) {
    console.error(
      "Contact enquiry email delivery failed:",
      error instanceof Error ? error.message : "Unknown email delivery error.",
    );
    return NextResponse.json({ message: "We could not submit your enquiry. Please try again." }, { status: 502 });
  }

  return NextResponse.json({
    message: type === "client"
      ? "Thank you. Your quote request has been received."
      : "Thank you. Your enquiry has been received.",
  });
}
