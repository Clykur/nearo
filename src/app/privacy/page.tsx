import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { BRAND } from "@/config/brand";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: `Privacy Policy — ${BRAND.name}`,
  description: `How ${BRAND.name} collects, uses, stores, and deletes waitlist information for the ${BRAND.city} pre-launch pilot.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="container-nearo pt-24 pb-12 sm:pt-28 sm:pb-16 border-b"
        style={{ borderColor: "var(--border-hairline)" }}
      >
        <div className="max-w-3xl mx-auto space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[14px] font-medium hover:underline underline-offset-4"
            style={{ color: "var(--accent-ink)" }}
          >
            <ArrowLeft size={16} strokeWidth={1.75} />
            Back to {BRAND.name}
          </Link>

          <article
            className="rounded-2xl border p-6 sm:p-8 lg:p-10 space-y-6"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <header
              className="space-y-2 pb-5 border-b"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              <div
                className="inline-flex items-center gap-2 text-[12px] font-mono-num"
                style={{ color: "var(--accent-ink)" }}
              >
                <ShieldCheck size={14} strokeWidth={1.75} />
                <span>Privacy Policy</span>
              </div>
              <h1
                className="font-display text-[28px] sm:text-[34px] font-medium tracking-[-0.02em] leading-[1.15]"
                style={{ color: "var(--text-primary)" }}
              >
                Privacy Policy
              </h1>
              <p className="text-[14px]" style={{ color: "var(--text-muted)" }}>
                Pre-launch waitlist notice for {BRAND.name} ({BRAND.city})
              </p>
            </header>

            <div
              className="space-y-6 text-[15px] leading-[1.65]"
              style={{ color: "var(--text-secondary)" }}
            >
              <section className="space-y-2">
                <h2
                  className="text-[17px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  1. Information we collect
                </h2>
                <p>
                  During the current pre-launch waitlist phase, {BRAND.name}{" "}
                  collects only the details you submit on the waitlist form:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Your email address (required to send early-access invites).</li>
                  <li>
                    Your preferred {BRAND.city} neighbourhood (optional; defaults to{" "}
                    {BRAND.city} if left blank).
                  </li>
                  <li>
                    Your intended usage preference (buy, sell, or both) and basic
                    campaign/entry source metadata (for example, Hero or CTA).
                  </li>
                </ul>
                <p>
                  When the {BRAND.name} marketplace opens for your neighbourhood
                  pilot, onboarding will additionally require mobile OTP
                  verification and an approximate pickup zone.
                </p>
              </section>

              <section className="space-y-2">
                <h2
                  className="text-[17px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  2. Why we collect it &amp; how we use it
                </h2>
                <p>
                  We use waitlist information solely to determine which{" "}
                  {BRAND.city} neighbourhoods to open first, prevent duplicate
                  or automated spam entries, and send you an invitation when
                  your 5 km local cluster launches. We do not sell your email
                  address or share it with third-party advertisers.
                </p>
              </section>

              <section className="space-y-2">
                <h2
                  className="text-[17px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  3. Location privacy (upcoming marketplace)
                </h2>
                <p>
                  Once the marketplace launches, {BRAND.name} will never publish
                  your exact residential street, flat number, or precise GPS
                  coordinates on public listings. Neighbours will see only an
                  approximate neighbourhood distance (such as 1.2 km) and agree
                  on a safe public meeting spot for handovers.
                </p>
              </section>

              <section className="space-y-2">
                <h2
                  className="text-[17px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  4. Third-party service providers
                </h2>
                <p>
                  To operate the pre-launch website and store waitlist
                  registrations, your submission is processed through:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong style={{ color: "var(--text-primary)" }}>
                      Vercel
                    </strong>{" "}
                    for website hosting and API request delivery.
                  </li>
                  <li>
                    <strong style={{ color: "var(--text-primary)" }}>
                      Google Workspace / Google Sheets
                    </strong>{" "}
                    for storing and managing the early-access waitlist roster.
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2
                  className="text-[17px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  5. Data retention
                </h2>
                <p>
                  We retain your waitlist entry until we invite you to the{" "}
                  {BRAND.city} pilot or until you ask us to delete it,
                  whichever happens sooner. If you do not activate an account
                  after launch waves conclude, we periodically purge inactive
                  waitlist records.
                </p>
              </section>

              <section className="space-y-2">
                <h2
                  className="text-[17px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  6. Your rights &amp; data deletion requests
                </h2>
                <p>
                  Joining the waitlist is voluntary and requires your explicit
                  consent. To withdraw consent, update your details, or request
                  deletion of your waitlist entry, email{" "}
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-medium underline underline-offset-4"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    {BRAND.email}
                  </a>{" "}
                  from the email address you registered with.
                </p>
              </section>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
