import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BRAND } from "@/config/brand";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="container-nearo pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="max-w-3xl space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[14px]"
          style={{ color: "var(--accent-ink)" }}
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          Back to {BRAND.name}
        </Link>
        <div className="space-y-3">
          <h1 className="font-display text-[32px] font-medium tracking-[-0.02em]">
            Privacy Policy
          </h1>
          <p className="text-[14px]" style={{ color: "var(--text-muted)" }}>
            Effective for the {BRAND.city} launch pilot
          </p>
        </div>
        <div className="space-y-5 text-[15px] leading-[1.65]" style={{ color: "var(--text-secondary)" }}>
          <p>
            {BRAND.name} collects only the information needed to coordinate safe
            neighbourhood exchanges: your waitlist email, verified mobile number upon
            onboarding, and approximate neighbourhood radius.
          </p>
          <p>
            We never publish your exact residential street, flat number, or precise GPS
            coordinates on public listings. Buyers and sellers see approximate distance
            only (such as 1.2 km) and agree on a public meeting spot in chat.
          </p>
          <p>
            To request deletion of your waitlist entry or account data, email{" "}
            <a href={`mailto:${BRAND.email}`} className="underline" style={{ color: "var(--accent-ink)" }}>
              {BRAND.email}
            </a>
            .
          </p>
        </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
