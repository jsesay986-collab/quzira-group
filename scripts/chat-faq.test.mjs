import assert from "node:assert/strict";
import test from "node:test";
import { getFaqReply, isInquiryService } from "../src/lib/chat-faq.mjs";

test("matches quotation requests and retains their service context", () => {
  const reply = getFaqReply("Could I get a quote for customer care?", "en");

  assert.equal(reply.intent, "pricing");
  assert.equal(reply.service, "customer_care");
  assert.equal(reply.offerInquiry, true);
  assert.match(reply.answer, /indicative prices at \/pricing/i);
});

test("matches translated accounting questions with accented keywords", () => {
  const reply = getFaqReply("¿Cuánto cuesta la contabilidad?", "es");

  assert.equal(reply.intent, "pricing");
  assert.equal(reply.service, "accounting_bookkeeping");
  assert.match(reply.answer, /precios orientativos en \/pricing/i);
});

test("supports alternative service phrasing in German", () => {
  const reply = getFaqReply("Können Sie bei der Buchführung helfen?", "de");

  assert.equal(reply.intent, "accounting_bookkeeping");
  assert.equal(reply.service, "accounting_bookkeeping");
  assert.equal(reply.offerInquiry, true);
});

test("matches French customer-care questions and keeps greetings conversational", () => {
  const serviceReply = getFaqReply("Parlez-moi du service client", "fr");
  const greeting = getFaqReply("Bonjour", "fr");

  assert.equal(serviceReply.intent, "customer_care");
  assert.equal(serviceReply.offerInquiry, true);
  assert.equal(greeting.intent, "greeting");
  assert.equal(greeting.offerInquiry, false);
});

test("uses a relevant service match for short customer-care questions", () => {
  const reply = getFaqReply("customer", "en");

  assert.equal(reply.intent, "customer_care");
  assert.equal(reply.service, "customer_care");
});

test("answers WhatsApp and social messaging questions with service details", () => {
  const reply = getFaqReply("Can you handle customer messages on WhatsApp?", "en");

  assert.equal(reply.intent, "social_messaging");
  assert.equal(reply.service, "social_messaging");
  assert.match(reply.answer, /WhatsApp Business/i);
  assert.match(reply.answer, /not a public Quozira WhatsApp contact number/i);
});

test("expands a follow-up using the last topic and defaults to a company overview", () => {
  const followUp = getFaqReply("Tell me more", "en", {
    intent: "customer_care",
    service: "customer_care",
  });
  const generalFollowUp = getFaqReply("Tell me more", "en");

  assert.equal(followUp.intent, "customer_care");
  assert.equal(followUp.service, "customer_care");
  assert.match(followUp.answer, /complaint handling/i);
  assert.equal(generalFollowUp.intent, "services");
  assert.match(generalFollowUp.answer, /Quozira is a business services company/i);

  const certificateQuestion = getFaqReply(
    "Tell me more about certifications",
    "en",
    { intent: "customer_care", service: "customer_care" },
  );
  assert.equal(certificateQuestion.intent, "unknown");
});

test("matches company-plan questions and loosely phrased management questions", () => {
  const company = getFaqReply("What is your company plan?", "en");
  const management = getFaqReply("I need help with management", "en");

  assert.equal(company.intent, "services");
  assert.equal(management.intent, "business_operations");
});

test("offers an inquiry when the FAQ has no confirmed answer", () => {
  const reply = getFaqReply("Do you guarantee a specific result?", "en");

  assert.equal(reply.intent, "unknown");
  assert.equal(reply.offerInquiry, true);
  assert.match(reply.answer, /specific certificate/i);
});

test("validates inquiry service choices", () => {
  assert.equal(isInquiryService("customer_care"), true);
  assert.equal(isInquiryService("social_messaging"), true);
  assert.equal(isInquiryService("not-a-service"), false);
});
