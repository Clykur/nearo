import test from "node:test";
import assert from "node:assert/strict";
import {
  escapeCsvCell,
  escapeFormulaValue,
  isValidEmail,
  normalizeEmail,
  normalizeRole,
  sanitizeTextField,
  validateWaitlistRequest,
} from "@/lib/waitlistValidation";

test("normalizeEmail trims and lowercases strings, handles non-strings safely", () => {
  assert.equal(normalizeEmail("  User@Example.COM "), "user@example.com");
  assert.equal(normalizeEmail(12345), "");
  assert.equal(normalizeEmail(null), "");
  assert.equal(normalizeEmail({}), "");
});

test("isValidEmail accepts valid addresses and rejects malformed or oversized inputs", () => {
  assert.equal(isValidEmail("neighbour@nearo.in"), true);
  assert.equal(isValidEmail("first.last+tag@sub.domain.co.in"), true);

  assert.equal(isValidEmail(""), false);
  assert.equal(isValidEmail("not-an-email"), false);
  assert.equal(isValidEmail("user@domain"), false);
  assert.equal(isValidEmail("user@domain.c"), false);
  assert.equal(isValidEmail(".user@domain.com"), false);
  assert.equal(isValidEmail("user..name@domain.com"), false);
  assert.equal(isValidEmail("user@-domain.com"), false);
  assert.equal(isValidEmail(`${"a".repeat(245)}@example.com`), false);
});

test("sanitizeTextField strips control chars, normalizes whitespace, and caps length", () => {
  assert.equal(
    sanitizeTextField("  Indiranagar\n\r\t 12th   Main ", 80, "Bengaluru"),
    "Indiranagar 12th Main"
  );
  assert.equal(sanitizeTextField("", 80, "Bengaluru"), "Bengaluru");
  assert.equal(sanitizeTextField(999, 80, "Bengaluru"), "Bengaluru");
  assert.equal(sanitizeTextField("x".repeat(120), 20, "Bengaluru").length, 20);
});

test("escapeFormulaValue and escapeCsvCell neutralize spreadsheet formula injection", () => {
  assert.equal(escapeFormulaValue("=SUM(A1:A2)"), "'=SUM(A1:A2)");
  assert.equal(escapeFormulaValue("+cmd|' /C calc'!A0"), "'+cmd|' /C calc'!A0");
  assert.equal(escapeFormulaValue("-1+1"), "'-1+1");
  assert.equal(escapeFormulaValue("@IMPORT"), "'@IMPORT");
  assert.equal(escapeFormulaValue("Indiranagar"), "Indiranagar");

  assert.equal(escapeCsvCell('=1+1, "test"'), `"'=1+1, ""test"""`);
});

test("normalizeRole falls back to both for unknown values", () => {
  assert.equal(normalizeRole("buyer"), "buyer");
  assert.equal(normalizeRole("seller"), "seller");
  assert.equal(normalizeRole("both"), "both");
  assert.equal(normalizeRole("admin"), "both");
  assert.equal(normalizeRole(null), "both");
});

test("validateWaitlistRequest validates email, explicit consent, honeypot, and sanitizes fields", () => {
  assert.equal(validateWaitlistRequest(null).ok, false);
  assert.equal(validateWaitlistRequest([]).ok, false);
  assert.equal(validateWaitlistRequest("bad").ok, false);

  const missingConsent = validateWaitlistRequest({
    email: "user@example.com",
    consent: false,
  });
  assert.equal(missingConsent.ok, false);
  assert.equal(missingConsent.field, "consent");

  const invalidEmail = validateWaitlistRequest({
    email: "invalid@",
    consent: true,
  });
  assert.equal(invalidEmail.ok, false);
  assert.equal(invalidEmail.field, "email");

  const valid = validateWaitlistRequest({
    email: "  Hello@Nearo.in ",
    neighbourhood: "  Koramangala\n4th Block ",
    role: "seller",
    source: "Hero (instagram)",
    consent: true,
    website: "",
  });
  assert.equal(valid.ok, true);
  assert.deepEqual(valid.data, {
    email: "hello@nearo.in",
    neighbourhood: "Koramangala 4th Block",
    role: "seller",
    source: "Hero (instagram)",
    consent: true,
    isBotTrapTriggered: false,
  });

  const bot = validateWaitlistRequest({
    email: "bot@example.com",
    consent: true,
    website: "https://spam.example",
  });
  assert.equal(bot.ok, true);
  assert.equal(bot.data?.isBotTrapTriggered, true);
});
