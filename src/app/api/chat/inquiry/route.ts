import { NextResponse } from "next/server";
import {
  INQUIRY_SERVICES,
  isInquiryService,
  type ChatLanguage,
} from "@/lib/chat-faq.mjs";

const INQUIRY_RECIPIENT =
  process.env.CHAT_INQUIRY_TO_EMAIL?.trim() || "info@quozira.com";
const RESEND_URL = "https://api.resend.com/emails";
const MAX_BODY_LENGTH = 10_000;
const MAX_REQUESTS = 4;
const RATE_WINDOW_MS = 15 * 60 * 1000;

const LANGUAGES: ChatLanguage[] = ["en", "fr", "de", "es"];

const COPY: Record<
  ChatLanguage,
  { received: string; confirmation: string; unavailable: string; failed: string; partial: string; limited: string; invalid: string }
> = {
  en: {
    received: "New website chatbot inquiry",
    confirmation: "Thank you for contacting Quozira! Your inquiry has been received. Our team will review your message and get back to you by email.",
    unavailable: "Email delivery is not configured yet. Please email info@quozira.com directly.",
    failed: "We couldn’t send your inquiry. Please try again or email info@quozira.com.",
    partial: "Your inquiry reached our team, but we couldn’t send the confirmation email. Please email info@quozira.com if you need to verify receipt.",
    limited: "Too many inquiries have been submitted. Please wait a few minutes and try again.",
    invalid: "Please check your name, email address, service and message, then try again.",
  },
  fr: {
    received: "Nouvelle demande depuis le chat du site",
    confirmation: "Merci d’avoir contacté Quozira ! Votre demande a bien été reçue. Notre équipe examinera votre message et vous répondra par e-mail.",
    unavailable: "L’envoi d’e-mails n’est pas encore configuré. Écrivez directement à info@quozira.com.",
    failed: "Votre demande n’a pas pu être envoyée. Réessayez ou écrivez à info@quozira.com.",
    partial: "Votre demande a bien été transmise à notre équipe, mais l’e-mail de confirmation n’a pas pu être envoyé. Écrivez à info@quozira.com pour vérifier sa réception.",
    limited: "Trop de demandes ont été envoyées. Patientez quelques minutes avant de réessayer.",
    invalid: "Vérifiez votre nom, votre adresse e-mail, le service et votre message, puis réessayez.",
  },
  de: {
    received: "Neue Anfrage über den Website-Chat",
    confirmation: "Vielen Dank für Ihre Nachricht an Quozira! Ihre Anfrage ist eingegangen. Unser Team prüft Ihre Nachricht und antwortet Ihnen per E-Mail.",
    unavailable: "Der E-Mail-Versand ist noch nicht eingerichtet. Schreiben Sie direkt an info@quozira.com.",
    failed: "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@quozira.com.",
    partial: "Ihre Anfrage hat unser Team erreicht, aber die Bestätigungs-E-Mail konnte nicht gesendet werden. Schreiben Sie an info@quozira.com, wenn Sie den Eingang überprüfen möchten.",
    limited: "Es wurden zu viele Anfragen gesendet. Bitte warten Sie einige Minuten und versuchen Sie es erneut.",
    invalid: "Bitte überprüfen Sie Name, E-Mail-Adresse, Dienstleistung und Nachricht und versuchen Sie es erneut.",
  },
  es: {
    received: "Nueva consulta desde el chat del sitio web",
    confirmation: "¡Gracias por contactar con Quozira! Hemos recibido tu consulta. Nuestro equipo revisará tu mensaje y te responderá por correo electrónico.",
    unavailable: "El envío de correo aún no está configurado. Escribe directamente a info@quozira.com.",
    failed: "No pudimos enviar tu consulta. Inténtalo de nuevo o escribe a info@quozira.com.",
    partial: "El equipo recibió tu consulta, pero no pudimos enviar el correo de confirmación. Escribe a info@quozira.com si necesitas verificar la recepción.",
    limited: "Se han enviado demasiadas consultas. Espera unos minutos e inténtalo de nuevo.",
    invalid: "Comprueba tu nombre, correo electrónico, servicio y mensaje, e inténtalo de nuevo.",
  },
};

const CONFIRMATION_EMAIL_SUBJECT: Record<ChatLanguage, string> = {
  en: "We received your Quozira inquiry",
  fr: "Nous avons reçu votre demande à Quozira",
  de: "Wir haben Ihre Anfrage bei Quozira erhalten",
  es: "Hemos recibido tu consulta en Quozira",
};

const requestCounts = new Map<string, { count: number; expiresAt: number }>();

function jsonError(message: string, status: number) {
  return NextResponse.json(
    { error: message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatHtmlText(value: string) {
  return escapeHtml(value).replace(/\r?\n/g, "<br>");
}

function isValidEmail(value: string) {
  return value.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value);
}

function isRateLimited(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  if (requestCounts.size > 500) {
    for (const [ip, entry] of requestCounts) {
      if (entry.expiresAt <= now) requestCounts.delete(ip);
    }
  }
  if (requestCounts.size >= 2000 && !requestCounts.has(clientIp)) return true;
  const current = requestCounts.get(clientIp);

  if (!current || current.expiresAt <= now) {
    requestCounts.set(clientIp, { count: 1, expiresAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (current.count >= MAX_REQUESTS) return true;

  current.count += 1;
  return false;
}

async function sendEmail(payload: Record<string, unknown>) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  try {
    const response = await fetch(RESEND_URL, {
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
      console.error("Resend rejected a chatbot email request:", response.status);
    }
    return response.ok;
  } catch (error) {
    console.error(
      "Resend chatbot email request failed:",
      error instanceof Error ? error.message : "Unknown email delivery error.",
    );
    return false;
  }
}

function getServiceLabel(service: string, language: ChatLanguage) {
  return INQUIRY_SERVICES.find((option) => option.value === service)?.labels[
    language
  ] ?? INQUIRY_SERVICES[0].labels[language];
}

function getCustomerEmail(language: ChatLanguage, name: string, service: string, email: string) {
  const greetings: Record<ChatLanguage, string> = {
    en: `Hello${name ? ` ${name}` : ""},`,
    fr: `Bonjour${name ? ` ${name}` : ""},`,
    de: `Guten Tag${name ? ` ${name}` : ""},`,
    es: `Hola${name ? ` ${name}` : ""},`,
  };
  const messages: Record<ChatLanguage, string> = {
    en: `Thank you for contacting Quozira. We have received your inquiry about ${service}. Our team will review your message and reply to you at ${email} by email.\n\nThis email confirms receipt of your inquiry; it is not a quotation or service commitment.\n\nKind regards,\nQuozira`,
    fr: `Merci d’avoir contacté Quozira. Nous avons bien reçu votre demande concernant ${service}. Notre équipe examinera votre message et vous répondra à ${email} par e-mail.\n\nCet e-mail confirme la réception de votre demande ; il ne constitue pas un devis ni un engagement de service.\n\nCordialement,\nQuozira`,
    de: `Vielen Dank für Ihre Nachricht an Quozira. Wir haben Ihre Anfrage zu ${service} erhalten. Unser Team prüft Ihre Nachricht und antwortet Ihnen per E-Mail an ${email}.\n\nDiese E-Mail bestätigt den Eingang Ihrer Anfrage; sie ist kein Angebot und keine Leistungszusage.\n\nFreundliche Grüße\nQuozira`,
    es: `Gracias por contactar con Quozira. Hemos recibido tu consulta sobre ${service}. Nuestro equipo revisará tu mensaje y te responderá por correo electrónico a ${email}.\n\nEste correo confirma la recepción de tu consulta; no constituye un presupuesto ni un compromiso de servicio.\n\nSaludos cordiales,\nQuozira`,
  };

  return `${greetings[language]}\n\n${messages[language]}`;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return jsonError("This request could not be verified.", 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return jsonError("A JSON request is required.", 415);
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_LENGTH) {
    return jsonError("The inquiry is too long.", 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonError("The inquiry form data is invalid.", 400);
  }
  if (!isRecord(body)) return jsonError("The inquiry form data is invalid.", 400);

  const language = LANGUAGES.includes(body.language as ChatLanguage)
    ? (body.language as ChatLanguage)
    : "en";
  const copy = COPY[language];

  if (typeof body.company === "string" && body.company.trim()) {
    return jsonError(copy.invalid, 400);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const service =
    typeof body.service === "string" && isInquiryService(body.service)
      ? body.service
      : "";

  if (
    name.length > 120 ||
    /[\r\n\u0000-\u001f]/.test(name) ||
    !isValidEmail(email) ||
    !service ||
    !message ||
    message.length > 4000
  ) {
    return jsonError(copy.invalid, 400);
  }

  if (isRateLimited(request)) return jsonError(copy.limited, 429);

  const from = process.env.RESEND_FROM_EMAIL?.trim();
  const senderAddress = from?.match(/<([^<>]+)>/)?.[1] ?? from;
  if (
    !process.env.RESEND_API_KEY ||
    !from ||
    !senderAddress?.toLowerCase().endsWith("@quozira.com") ||
    !isValidEmail(INQUIRY_RECIPIENT)
  ) {
    console.error("Chatbot inquiry email configuration is incomplete.");
    return jsonError(copy.unavailable, 503);
  }

  const serviceLabel = getServiceLabel(service, language);
  const customerName = name || "Not provided";
  const internalText = [
    copy.received,
    "",
    `Name: ${customerName}`,
    `Email: ${email}`,
    `Service: ${serviceLabel}`,
    "",
    "Message:",
    message,
  ].join("\n");
  const internalHtml = `
    <h2>${escapeHtml(copy.received)}</h2>
    <p><strong>Name:</strong> ${escapeHtml(customerName)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Service:</strong> ${escapeHtml(serviceLabel)}</p>
    <p><strong>Message:</strong><br>${formatHtmlText(message)}</p>
  `;

  const inquiryEmail = await sendEmail({
    from,
    to: [INQUIRY_RECIPIENT],
    reply_to: email,
    subject: `Website inquiry: ${serviceLabel}`,
    text: internalText,
    html: internalHtml,
  });
  if (!inquiryEmail) return jsonError(copy.failed, 502);

  const customerText = getCustomerEmail(
    language,
    name,
    serviceLabel,
    email,
  );
  const customerGreeting = name
    ? `Hello ${escapeHtml(name)},`
    : language === "fr"
      ? "Bonjour,"
      : language === "de"
        ? "Guten Tag,"
        : language === "es"
          ? "Hola,"
          : "Hello,";
  const customerBody = customerText.split("\n\n").slice(1).join("\n\n");
  const confirmationEmail = await sendEmail({
    from,
    to: [email],
    reply_to: INQUIRY_RECIPIENT,
    subject: CONFIRMATION_EMAIL_SUBJECT[language],
    text: customerText,
    html: `<p>${customerGreeting}</p><p>${formatHtmlText(customerBody)}</p>`,
  });

  if (!confirmationEmail) {
    return jsonError(copy.partial, 502);
  }

  return NextResponse.json(
    { success: true, confirmation: copy.confirmation },
    { headers: { "Cache-Control": "no-store" } },
  );
}
