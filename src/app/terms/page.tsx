import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { BRAND } from "@/config/brand";
import { CONDITION_GRADES, PROHIBITED_ITEMS } from "@/config/data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: `Terms of Service — ${BRAND.name}`,
  description: `Community, listing, condition-grade, and handover standards for the ${BRAND.name} ${BRAND.city} launch pilot.`,
};

export default function TermsPage() {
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
                <FileText size={14} strokeWidth={1.75} />
                <span>Terms of Service</span>
              </div>
              <h1
                className="font-display text-[28px] sm:text-[34px] font-medium tracking-[-0.02em] leading-[1.15]"
                style={{ color: "var(--text-primary)" }}
              >
                Terms of Service
              </h1>
              <p className="text-[14px]" style={{ color: "var(--text-muted)" }}>
                Community &amp; listing standards for {BRAND.name}
              </p>
            </header>

            <div className="space-y-6 text-[15px] leading-[1.65]" style={{ color: "var(--text-secondary)" }}>
              <section className="space-y-2">
                <h2 className="text-[17px] font-medium" style={{ color: "var(--text-primary)" }}>
                  1. Listing &amp; condition accuracy
                </h2>
                <p>
                  Every listing on {BRAND.name} must accurately declare one of five structured
                  condition grades and genuine photographs of the product:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[13.5px]">
                  {CONDITION_GRADES.map((g) => (
                    <li
                      key={g.grade}
                      className="rounded-lg border px-3 py-2"
                      style={{
                        backgroundColor: "var(--bg-page)",
                        borderColor: "var(--border-hairline)",
                      }}
                    >
                      <span className="font-medium block" style={{ color: "var(--text-primary)" }}>
                        {g.grade}
                      </span>
                      <span>{g.summary}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-[17px] font-medium" style={{ color: "var(--text-primary)" }}>
                  2. Local handovers &amp; pilot fees
                </h2>
                <p>
                  At launch, transactions occur directly between buyer and seller at a safe
                  public meeting spot after in-person inspection. Listings are free during the{" "}
                  {BRAND.city} pilot.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-[17px] font-medium" style={{ color: "var(--text-primary)" }}>
                  3. Prohibited items
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  {PROHIBITED_ITEMS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
