export type WaitlistRole = "buyer" | "seller" | "both";

export interface ValidatedWaitlistInput {
  email: string;
  neighbourhood: string;
  role: WaitlistRole;
  source: string;
  consent: boolean;
  isBotTrapTriggered: boolean;
}

export interface WaitlistValidationResult {
  ok: boolean;
  error?: string;
  field?: "email" | "consent" | "payload";
  data?: ValidatedWaitlistInput;
}

const MAX_EMAIL_LENGTH = 254;
const MAX_LOCAL_LENGTH = 64;
const MAX_NEIGHBOURHOOD_LENGTH = 80;
const MAX_SOURCE_LENGTH = 64;

// Strict practical email regex with bounded TLD (>=2 letters) and no whitespace
const EMAIL_FORMAT_RE =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/i;

export function normalizeEmail(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > MAX_EMAIL_LENGTH) return false;
  if (!EMAIL_FORMAT_RE.test(email)) return false;

  const atIndex = email.indexOf("@");
  if (atIndex <= 0) return false;
  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);

  if (local.length > MAX_LOCAL_LENGTH || domain.length > 253) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
    return false;
  }
  if (domain.includes("..")) return false;

  const labels = domain.split(".");
  for (const label of labels) {
    if (!label || label.length > 63 || label.startsWith("-") || label.endsWith("-")) {
      return false;
    }
  }

  return true;
}

export function sanitizeTextField(
  raw: unknown,
  maxLen: number,
  fallback: string
): string {
  if (typeof raw !== "string") return fallback;
  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
  return cleaned || fallback;
}

export function escapeFormulaValue(value: string): string {
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}

export function escapeCsvCell(value: string): string {
  const safe = escapeFormulaValue(value);
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function normalizeRole(raw: unknown): WaitlistRole {
  if (raw === "buyer" || raw === "seller" || raw === "both") {
    return raw;
  }
  return "both";
}

export function validateWaitlistRequest(body: unknown): WaitlistValidationResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "Invalid request payload", field: "payload" };
  }

  const record = body as Record<string, unknown>;
  const honeypot = typeof record.website === "string" ? record.website.trim() : "";

  const email = normalizeEmail(record.email);
  if (!isValidEmail(email)) {
    return {
      ok: false,
      error: "Please enter a valid email address.",
      field: "email",
    };
  }

  if (record.consent !== true) {
    return {
      ok: false,
      error: "Please confirm consent to join the early-access waitlist.",
      field: "consent",
    };
  }

  const neighbourhood = sanitizeTextField(
    record.neighbourhood,
    MAX_NEIGHBOURHOOD_LENGTH,
    "Bengaluru"
  );
  const role = normalizeRole(record.role);
  const source = sanitizeTextField(record.source, MAX_SOURCE_LENGTH, "CTA");

  return {
    ok: true,
    data: {
      email,
      neighbourhood,
      role,
      source,
      consent: true,
      isBotTrapTriggered: honeypot.length > 0,
    },
  };
}
