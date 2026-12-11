import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";

function makeReq(
  body: unknown,
  ip = "192.0.2.10",
  rawString?: string
): NextRequest {
  const payload = rawString !== undefined ? rawString : JSON.stringify(body);
  return new NextRequest("http://localhost:3000/api/waitlist", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body: payload,
  });
}

test("POST /api/waitlist end-to-end validation, duplicate handling, upstream failures, and rate limiting", async () => {
  const originalCwd = process.cwd();
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "nearo-waitlist-test-"));
  const originalEnv = { ...process.env };
  const originalFetch = globalThis.fetch;

  let webhookBehavior: "ok" | "duplicate" | "fail" = "ok";
  let lastWebhookBody: Record<string, unknown> = {};

  globalThis.fetch = (async (_url, init) => {
    lastWebhookBody = JSON.parse(String(init?.body ?? "{}")) as Record<
      string,
      unknown
    >;
    if (webhookBehavior === "fail") {
      return new Response("Bad Gateway", { status: 502 });
    }
    if (webhookBehavior === "duplicate") {
      return new Response(JSON.stringify({ ok: false, alreadyExists: true }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;

  delete process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  delete process.env.GOOGLE_PRIVATE_KEY;
  process.env.GOOGLE_SHEETS_WEBHOOK_URL = "https://mock-sheets.local/exec";

  try {
    process.chdir(tmpDir);
    const { POST } = await import(
      `../src/app/api/waitlist/route.ts?t=${Date.now()}`
    );

    const badJsonRes = await POST(makeReq(null, "198.51.100.1", "{not-json"));
    assert.equal(badJsonRes.status, 400);
    assert.equal(
      badJsonRes.headers.get("cache-control"),
      "no-store, max-age=0"
    );

    const badTypeRes = await POST(
      makeReq(
        { email: 12345, neighbourhood: ["array"], consent: true },
        "198.51.100.2"
      )
    );
    assert.equal(badTypeRes.status, 400);

    const noConsentRes = await POST(
      makeReq({ email: "valid@example.com", consent: false }, "198.51.100.3")
    );
    assert.equal(noConsentRes.status, 400);

    const botRes = await POST(
      makeReq(
        {
          email: "bot@example.com",
          consent: true,
          website: "http://spam.example",
        },
        "198.51.100.4"
      )
    );
    assert.equal(botRes.status, 400);

    webhookBehavior = "fail";
    const failRes = await POST(
      makeReq(
        {
          email: "failcase@example.com",
          neighbourhood: "Indiranagar",
          role: "both",
          consent: true,
        },
        "198.51.100.5"
      )
    );
    assert.equal(failRes.status, 502);
    const failJson = (await failRes.json()) as { ok: boolean };
    assert.equal(failJson.ok, false);

    webhookBehavior = "ok";
    const okRes = await POST(
      makeReq(
        {
          email: "First.User@Example.com",
          neighbourhood: '=HYPERLINK("http://evil")',
          role: "buyer",
          source: "Hero",
          consent: true,
        },
        "198.51.100.6"
      )
    );
    assert.equal(okRes.status, 201);
    const okJson = (await okRes.json()) as {
      ok: boolean;
      email: string;
      role: string;
    };
    assert.equal(okJson.ok, true);
    assert.equal(okJson.email, "first.user@example.com");
    assert.equal(okJson.role, "buyer");
    assert.equal(
      String(lastWebhookBody.neighbourhood ?? "").startsWith("'="),
      true
    );

    const csvText = readFileSync(
      path.join(tmpDir, "data", "waitlist.csv"),
      "utf8"
    );
    assert.ok(csvText.includes("first.user@example.com"));

    const dupRes = await POST(
      makeReq(
        {
          email: "first.user@example.com",
          neighbourhood: "Koramangala",
          role: "both",
          consent: true,
        },
        "198.51.100.7"
      )
    );
    assert.equal(dupRes.status, 409);
    const dupJson = (await dupRes.json()) as {
      ok: boolean;
      alreadyExists: boolean;
    };
    assert.equal(dupJson.ok, false);
    assert.equal(dupJson.alreadyExists, true);

    webhookBehavior = "duplicate";
    const upstreamDupRes = await POST(
      makeReq(
        {
          email: "sheetdup@example.com",
          consent: true,
        },
        "198.51.100.8"
      )
    );
    assert.equal(upstreamDupRes.status, 409);

    const floodIp = "203.0.113.99";
    for (let i = 0; i < 8; i++) {
      await POST(makeReq({ email: "bad" }, floodIp));
    }
    const throttled = await POST(makeReq({ email: "bad" }, floodIp));
    assert.equal(throttled.status, 429);
    assert.ok(throttled.headers.get("retry-after"));
  } finally {
    process.chdir(originalCwd);
    process.env = originalEnv;
    globalThis.fetch = originalFetch;
    rmSync(tmpDir, { recursive: true, force: true });
  }
});
