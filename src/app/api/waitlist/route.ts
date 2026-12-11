import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { getClientIp, SlidingWindowRateLimiter } from "@/lib/rateLimit";
import {
  escapeCsvCell,
  escapeFormulaValue,
  validateWaitlistRequest,
} from "@/lib/waitlistValidation";

const CSV_HEADER = "Timestamp,Email,Neighbourhood,Role,Source\n";
const DEFAULT_SPREADSHEET_ID = "1q7ySp7AOc942ItK0IYGX2SNz9OV0-ENoLSkSFfAgXUw";
const CSV_PATH = path.join(process.cwd(), "data", "waitlist.csv");
const MAX_PAYLOAD_BYTES = 16 * 1024;
const UPSTREAM_TIMEOUT_MS = 8000;

// In-memory cache synced with local data/waitlist.csv when writable
const waitlistStore = new Set<string>();
const rateLimiter = new SlidingWindowRateLimiter(8, 10 * 60 * 1000);

function jsonNoStore(
  body: Record<string, unknown>,
  init?: ResponseInit
): NextResponse {
  const headers = new Headers(init?.headers);
  headers.set("Cache-Control", "no-store, max-age=0");
  return NextResponse.json(body, { ...init, headers });
}

function parseCsvRow(line: string): string[] {
  const cols: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      cols.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  cols.push(current);
  return cols;
}

async function syncStoreFromCsv(): Promise<void> {
  try {
    const raw = await fs.readFile(CSV_PATH, "utf8");
    const lines = raw.replace(/^\uFEFF/, "").split(/\r?\n/);
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      const cols = parseCsvRow(line);
      const email = (cols[1] ?? "").trim().toLowerCase();
      if (email) waitlistStore.add(email);
    }
  } catch {
    // File does not exist yet or filesystem is read-only
  }
}

async function appendLocalExcelCsv(row: {
  timestamp: string;
  email: string;
  neighbourhood: string;
  role: string;
  source: string;
}): Promise<boolean> {
  try {
    await fs.mkdir(path.dirname(CSV_PATH), { recursive: true });
    let exists = false;
    try {
      await fs.access(CSV_PATH);
      exists = true;
    } catch {
      exists = false;
    }
    const line =
      [
        escapeCsvCell(row.timestamp),
        escapeCsvCell(row.email),
        escapeCsvCell(row.neighbourhood),
        escapeCsvCell(row.role),
        escapeCsvCell(row.source),
      ].join(",") + "\n";

    if (!exists) {
      // Prefix UTF-8 BOM so Microsoft Excel opens columns cleanly
      await fs.writeFile(CSV_PATH, `\uFEFF${CSV_HEADER}${line}`, "utf8");
    } else {
      await fs.appendFile(CSV_PATH, line, "utf8");
    }
    return true;
  } catch {
    // Read-only filesystem (e.g. serverless runtime)
    return false;
  }
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

async function getServiceAccountAccessToken(
  clientEmail: string,
  privateKeyRaw: string
): Promise<string> {
  const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );
  const unsignedJwt = `${header}.${claimSet}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsignedJwt);
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${unsignedJwt}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }).toString(),
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    throw new Error(
      `OAuth token error (${tokenRes.status}): ${errText.slice(0, 200)}`
    );
  }

  const tokenJson = (await tokenRes.json()) as { access_token?: string };
  if (!tokenJson.access_token) {
    throw new Error("Missing access_token from Google OAuth response");
  }
  return tokenJson.access_token;
}

async function appendViaServiceAccount(
  spreadsheetId: string,
  entry: {
    timestamp: string;
    email: string;
    neighbourhood: string;
    role: string;
    source: string;
  },
  clientEmail: string,
  privateKey: string
): Promise<"ok" | "duplicate"> {
  const accessToken = await getServiceAccountAccessToken(
    clientEmail,
    privateKey
  );

  // Check column B for duplicate emails directly in the Google Sheet
  const checkUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    spreadsheetId
  )}/values/${encodeURIComponent("Waitlist!B2:B")}`;
  const checkRes = await fetch(checkUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
  if (!checkRes.ok) {
    const errText = await checkRes.text();
    throw new Error(
      `Sheets read error (${checkRes.status}): ${errText.slice(0, 200)}`
    );
  }
  const checkJson = (await checkRes.json()) as { values?: string[][] };
  const existing = checkJson.values ?? [];
  for (const row of existing) {
    if ((row[0] ?? "").trim().toLowerCase() === entry.email) {
      return "duplicate";
    }
  }

  const appendUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    spreadsheetId
  )}/values/${encodeURIComponent("Waitlist!A1:E1")}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;
  const appendRes = await fetch(appendUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    body: JSON.stringify({
      values: [
        [
          escapeFormulaValue(entry.timestamp),
          escapeFormulaValue(entry.email),
          escapeFormulaValue(entry.neighbourhood),
          escapeFormulaValue(entry.role),
          escapeFormulaValue(entry.source),
        ],
      ],
    }),
  });
  if (!appendRes.ok) {
    const errText = await appendRes.text();
    throw new Error(
      `Sheets append error (${appendRes.status}): ${errText.slice(0, 200)}`
    );
  }
  return "ok";
}

export async function POST(request: NextRequest) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > MAX_PAYLOAD_BYTES) {
      return jsonNoStore(
        { ok: false, error: "Request payload is too large." },
        { status: 413 }
      );
    }
  }

  const clientIp = getClientIp(request.headers);
  const limit = rateLimiter.check(clientIp);
  if (!limit.allowed) {
    return jsonNoStore(
      {
        ok: false,
        error: "Too many attempts. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  let rawTextBody: string;
  try {
    rawTextBody = await request.text();
  } catch {
    return jsonNoStore(
      { ok: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawTextBody, "utf8") > MAX_PAYLOAD_BYTES) {
    return jsonNoStore(
      { ok: false, error: "Request payload is too large." },
      { status: 413 }
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(rawTextBody);
  } catch {
    return jsonNoStore(
      { ok: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }

  const validation = validateWaitlistRequest(body);
  if (!validation.ok || !validation.data) {
    return jsonNoStore(
      { ok: false, error: validation.error ?? "Invalid submission." },
      { status: 400 }
    );
  }

  if (validation.data.isBotTrapTriggered) {
    return jsonNoStore(
      { ok: false, error: "Unable to process submission." },
      { status: 400 }
    );
  }

  const { email, neighbourhood, role, source } = validation.data;

  await syncStoreFromCsv();

  if (waitlistStore.has(email)) {
    return jsonNoStore(
      {
        ok: false,
        alreadyExists: true,
        error:
          "This email is already on the waitlist. Please use another email address.",
      },
      { status: 409 }
    );
  }

  const timestamp = new Date().toISOString();
  const entry = {
    timestamp,
    email,
    neighbourhood,
    role,
    source,
  };
  const spreadsheetId =
    process.env.GOOGLE_SPREADSHEET_ID?.trim() || DEFAULT_SPREADSHEET_ID;

  // 1. Sync to Google Sheets (Service Account preferred if configured, else Apps Script Webhook)
  let syncedToGoogleSheet = false;
  const serviceEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const serviceKey = process.env.GOOGLE_PRIVATE_KEY?.trim();
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();

  if (serviceEmail && serviceKey) {
    try {
      const saResult = await appendViaServiceAccount(
        spreadsheetId,
        entry,
        serviceEmail,
        serviceKey
      );
      if (saResult === "duplicate") {
        waitlistStore.add(email);
        return jsonNoStore(
          {
            ok: false,
            alreadyExists: true,
            error:
              "This email is already on the waitlist. Please use another email address.",
          },
          { status: 409 }
        );
      }
      syncedToGoogleSheet = true;
    } catch (err) {
      console.error("[waitlist] Google Sheets Service Account error:", err);
      return jsonNoStore(
        {
          ok: false,
          error:
            "Unable to store your waitlist registration right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }
  } else if (webhookUrl) {
    try {
      const sheetRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        redirect: "follow",
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        body: JSON.stringify({
          timestamp: escapeFormulaValue(entry.timestamp),
          email: escapeFormulaValue(entry.email),
          neighbourhood: escapeFormulaValue(entry.neighbourhood),
          role: escapeFormulaValue(entry.role),
          source: escapeFormulaValue(entry.source),
          spreadsheetId,
        }),
      });

      const rawText = await sheetRes.text();
      let sheetData: {
        ok?: boolean;
        alreadyExists?: boolean;
        result?: string;
        status?: string;
        error?: string;
      } | null = null;
      try {
        sheetData = JSON.parse(rawText) as {
          ok?: boolean;
          alreadyExists?: boolean;
          result?: string;
          status?: string;
          error?: string;
        };
      } catch {
        sheetData = null;
      }

      if (
        sheetData?.alreadyExists === true ||
        sheetData?.error === "duplicate"
      ) {
        waitlistStore.add(email);
        return jsonNoStore(
          {
            ok: false,
            alreadyExists: true,
            error:
              "This email is already on the waitlist. Please use another email address.",
          },
          { status: 409 }
        );
      }

      const explicitSuccess =
        sheetData?.ok === true ||
        sheetData?.result === "success" ||
        sheetData?.status === "success";

      if (!sheetRes.ok || !explicitSuccess) {
        console.error(
          "[waitlist] Google Sheets webhook failed:",
          sheetRes.status,
          rawText.slice(0, 300)
        );
        return jsonNoStore(
          {
            ok: false,
            error:
              "Unable to store your waitlist registration right now. Please try again shortly.",
          },
          { status: 502 }
        );
      }

      syncedToGoogleSheet = true;
    } catch (err) {
      console.error("[waitlist] Google Sheets webhook request error:", err);
      return jsonNoStore(
        {
          ok: false,
          error:
            "Unable to connect to our waitlist store right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }
  }

  // 2. Persist locally to Excel-compatible CSV (data/waitlist.csv)
  const savedLocally = await appendLocalExcelCsv(entry);

  if (!savedLocally && !syncedToGoogleSheet) {
    return jsonNoStore(
      {
        ok: false,
        error: "Unable to save waitlist entry right now. Please try again.",
      },
      { status: 502 }
    );
  }

  waitlistStore.add(email);

  return jsonNoStore(
    {
      ok: true,
      alreadyJoined: false,
      email,
      neighbourhood,
      role,
      message: "You are on the early access waitlist.",
    },
    { status: 201 }
  );
}
