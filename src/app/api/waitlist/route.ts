import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

interface WaitlistPayload {
  email?: string;
  neighbourhood?: string;
  role?: "buyer" | "seller" | "both";
  source?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CSV_HEADER = "Timestamp,Email,Neighbourhood,Role,Source\n";
const DEFAULT_SPREADSHEET_ID = "1q7ySp7AOc942ItK0IYGX2SNz9OV0-ENoLSkSFfAgXUw";
const CSV_PATH = path.join(process.cwd(), "data", "waitlist.csv");

// In-memory cache synced with local data/waitlist.csv when writable
const waitlistStore = new Set<string>();

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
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
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }).toString(),
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    throw new Error(`OAuth token error (${tokenRes.status}): ${errText.slice(0, 200)}`);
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
  const accessToken = await getServiceAccountAccessToken(clientEmail, privateKey);

  // Check column B for duplicate emails directly in the Google Sheet
  const checkUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    spreadsheetId
  )}/values/${encodeURIComponent("Waitlist!B2:B")}`;
  const checkRes = await fetch(checkUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!checkRes.ok) {
    const errText = await checkRes.text();
    throw new Error(`Sheets read error (${checkRes.status}): ${errText.slice(0, 200)}`);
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
  )}/values/${encodeURIComponent("Waitlist!A1:E1")}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;
  const appendRes = await fetch(appendUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      values: [[entry.timestamp, entry.email, entry.neighbourhood, entry.role, entry.source]],
    }),
  });
  if (!appendRes.ok) {
    const errText = await appendRes.text();
    throw new Error(`Sheets append error (${appendRes.status}): ${errText.slice(0, 200)}`);
  }
  return "ok";
}

export async function POST(request: NextRequest) {
  let body: WaitlistPayload;
  try {
    body = (await request.json()) as WaitlistPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }

  const email = (body.email ?? "").trim().toLowerCase();
  const neighbourhood = (body.neighbourhood ?? "Bengaluru").trim() || "Bengaluru";
  const role =
    body.role === "buyer" || body.role === "seller" || body.role === "both"
      ? body.role
      : "both";
  const source = (body.source ?? "CTA").trim() || "CTA";

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address" },
      { status: 400 }
    );
  }

  await syncStoreFromCsv();

  if (waitlistStore.has(email)) {
    return NextResponse.json(
      {
        ok: false,
        alreadyExists: true,
        error: "This email is already on the waitlist. Please use another email address.",
      },
      { status: 409 }
    );
  }

  const timestamp = new Date().toISOString();
  const entry = { timestamp, email, neighbourhood, role, source };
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
        return NextResponse.json(
          {
            ok: false,
            alreadyExists: true,
            error: "This email is already on the waitlist. Please use another email address.",
          },
          { status: 409 }
        );
      }
      syncedToGoogleSheet = true;
    } catch (err) {
      console.error("[waitlist] Google Sheets Service Account error:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            process.env.NODE_ENV !== "production" && err instanceof Error
              ? `Google Sheets API error: ${err.message}`
              : "Unable to store waitlist entry in Google Sheets right now. Please try again shortly.",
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
        body: JSON.stringify({
          ...entry,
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
        return NextResponse.json(
          {
            ok: false,
            alreadyExists: true,
            error:
              sheetData.error && sheetData.error !== "duplicate"
                ? sheetData.error
                : "This email is already on the waitlist. Please use another email address.",
          },
          { status: 409 }
        );
      }

      const explicitSuccess =
        sheetData?.ok === true ||
        sheetData?.result === "success" ||
        sheetData?.status === "success";

      if (!sheetRes.ok || !explicitSuccess) {
        const authBlocked =
          sheetRes.status === 401 ||
          sheetRes.status === 403 ||
          sheetRes.url.includes("accounts.google.com") ||
          rawText.includes("ServiceLogin") ||
          rawText.includes("Page not found");

        console.error(
          "[waitlist] Google Sheets webhook failed:",
          sheetRes.status,
          rawText.slice(0, 300)
        );
        return NextResponse.json(
          {
            ok: false,
            error:
              authBlocked && process.env.NODE_ENV !== "production"
                ? "Google Apps Script returned 401 (login required). Set Web App 'Who has access' to 'Anyone' (New version) or configure a Google Service Account."
                : "Unable to store waitlist entry in Google Sheets right now. Please try again shortly.",
          },
          { status: 502 }
        );
      }

      syncedToGoogleSheet = true;
    } catch (err) {
      console.error("[waitlist] Google Sheets webhook request error:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to connect to Google Sheets right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }
  }

  // 2. Persist locally to Excel-compatible CSV (data/waitlist.csv)
  const savedLocally = await appendLocalExcelCsv(entry);

  if (!savedLocally && !syncedToGoogleSheet) {
    return NextResponse.json(
      { ok: false, error: "Unable to save waitlist entry right now. Please try again." },
      { status: 502 }
    );
  }

  waitlistStore.add(email);

  return NextResponse.json(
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
