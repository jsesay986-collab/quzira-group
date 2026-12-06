import assert from "node:assert/strict";
import test from "node:test";
import { calculateQuote } from "../src/lib/pricing.ts";

test("rounds customer-care hours up and applies the monthly minimum", () => {
  const quote = calculateQuote({
    service: "customer_care",
    hours: 12.2,
  });

  assert.equal(quote.requestedHours, 13);
  assert.equal(quote.billableHours, 40);
  assert.equal(quote.recommended.monthlyCost.low, 120);
});

test("rounds hourly administrative support to cents", () => {
  const quote = calculateQuote({
    service: "administrative_support",
    hours: 12.1,
  });

  assert.equal(quote.requestedHours, 13);
  assert.equal(quote.recommended.monthlyCost.low, 58.5);
});

test("applies extended-cover and long-contract ranges with cent rounding", () => {
  const quote = calculateQuote({
    service: "customer_care",
    hours: 100,
    extendedCover: true,
    contractMonths: 6,
  });

  assert.equal(quote.recommended.name, "Growth package (100 hours)");
  assert.deepEqual(quote.extendedCover?.monthlyCost, {
    low: 313.5,
    high: 327.75,
  });
  assert.deepEqual(quote.discount?.monthlyCost, {
    low: 282.15,
    high: 311.36,
  });

  const ticketQuote = calculateQuote({
    service: "per_resolved_ticket",
    tickets: 12.2,
  });
  assert.equal(ticketQuote.requestedTickets, 13);
  assert.deepEqual(ticketQuote.recommended.monthlyCost, {
    low: 13,
    high: 32.5,
  });
});

test("rejects unsupported services and values above the calculator caps", () => {
  assert.throws(
    () => calculateQuote({ service: "unknown", hours: 20 }),
    /supported Quozira service/i,
  );
  assert.throws(
    () => calculateQuote({ service: "customer_care", hours: 10_001 }),
    /no greater than 10000/i,
  );
  assert.throws(
    () => calculateQuote({ service: "per_resolved_ticket", tickets: 0 }),
    /positive number/i,
  );
});
