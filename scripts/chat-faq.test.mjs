import assert from "node:assert/strict";
import test from "node:test";
import { getFaqReply, isInquiryService } from "../src/lib/chat-faq.mjs";

test("matches quotation requests and retains their service context", () => {
  const reply = getFaqReply("Could I get a quote for customer care?", "en");

  assert.equal(reply.intent, "pricing");
  assert.equal(reply.service, "customer_care");
  assert.equal(reply.offerInquiry, true);
  assert.match(reply.answer, /does not publish fixed prices/i);
});

test("matches translated accounting questions with accented keywords", () => {
  const reply = getFaqReply("¿Cuánto cuesta la contabilidad?", "es");

  assert.equal(reply.intent, "pricing");
  assert.equal(reply.service, "accounting_bookkeeping");
  assert.match(reply.answer, /no publica precios fijos/i);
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

test("offers an inquiry when the FAQ has no confirmed answer", () => {
  const reply = getFaqReply("Do you guarantee a specific result?", "en");

  assert.equal(reply.intent, "unknown");
  assert.equal(reply.offerInquiry, true);
  assert.match(reply.answer, /confirmed answer/i);
});

test("validates inquiry service choices", () => {
  assert.equal(isInquiryService("customer_care"), true);
  assert.equal(isInquiryService("not-a-service"), false);
});
