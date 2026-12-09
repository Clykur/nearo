import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { BRAND } from "@/config/brand";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: `Privacy Policy — ${BRAND.name}`,
  description: `How ${BRAND.name} handles waitlist data, mobile verification, and neighbourhood location privacy for the ${BRAND.city} launch pilot.`,
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="container-nearo pt-24 pb-12 sm:pt-28 sm:pb-16 border-b" style={{ borderColor: "var(--border-hairline)" }}>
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
            <header className="space-y-2 pb-5 border-b" style={{ borderColor: "var(--border-hairline)" }}>
              <div className="inline-flex items-center gap-2 text-[12px] font-mono-num" style={{ color: "var(--accent-ink)" }}>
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
                Effective for the {BRAND.city} launch pilot
              </p>
            </header>

            <div className="space-y-6 text-[15px] leading-[1.65]" style={{ color: "var(--text-secondary)" }}>
              <section className="space-y-2">
                <h2 className="text-[17px] font-medium" style={{ color: "var(--text-primary)" }}>
                  1. Information we collect
                </h2>
                <p>
                  {BRAND.name} collects only the information needed to coordinate safe
                  neighbourhood exchanges: your waitlist email, verified mobile number upon
                  onboarding, and approximate neighbourhood radius.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-[17px] font-medium" style={{ color: "var(--text-primary)" }}>
                  2. Location privacy
                </h2>
                <p>
                  We never publish your exact residential street, flat number, or precise GPS
                  coordinates on public listings. Buyers and sellers see approximate distance
                  only (such as 1.2 km) and agree on a public meeting spot in chat.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-[17px] font-medium" style={{ color: "var(--text-primary)" }}>
                  3. Data deletion requests
                </h2>
                <p>
                  To request deletion of your waitlist entry or account data, email{" "}
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-medium underline underline-offset-4"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    {BRAND.email}
                  </a>
                  .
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
