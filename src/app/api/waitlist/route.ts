import { NextRequest, NextResponse } from "next/server";

interface WaitlistPayload {
  email?: string;
  neighbourhood?: string;
  role?: "buyer" | "seller" | "both";
}

// In-memory store for local development & demo verification.
// Replace with Supabase, Resend, or Google Sheets in production.
const waitlistStore = new Set<string>();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  const neighbourhood = (body.neighbourhood ?? "Indiranagar").trim();
  const role = body.role ?? "both";

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address" },
      { status: 400 }
    );
  }

  const alreadyJoined = waitlistStore.has(email);
  waitlistStore.add(email);

  // ---------------------------------------------------------------------------
  // Integration hooks (uncomment and configure env vars when deploying):
  //
  // 1. Supabase:
  //    await supabase.from("waitlist").upsert({ email, neighbourhood, role });
  //
  // 2. Resend:
  //    await resend.emails.send({ from: "...", to: email, subject: "...", ... });
  //
  // 3. Google Sheets webhook / Apps Script:
  //    await fetch(process.env.GOOGLE_SHEETS_WEBHOOK_URL!, { ... });
  // ---------------------------------------------------------------------------

  return NextResponse.json(
    {
      ok: true,
      alreadyJoined,
      email,
      neighbourhood,
      role,
      message: alreadyJoined
        ? "You are already on the Bengaluru waitlist."
        : "You are on the Bengaluru pilot waitlist.",
    },
    { status: alreadyJoined ? 200 : 201 }
  );
}
