"use client";

import React from "react";
import { BRAND } from "@/config/brand";
import { WaitlistForm } from "./WaitlistForm";
import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section
      id="waitlist"
      aria-labelledby="final-cta-heading"
      className="relative z-[5] py-12 sm:py-20 lg:py-24 border-b scroll-mt-20"
      style={{
        backgroundColor: "var(--bg-page)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="container-nearo">
        <Reveal>
          <div
            className="rounded-3xl border p-6 sm:p-10 lg:p-12 text-center space-y-6"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <div className="space-y-3 max-w-2xl mx-auto">
              <p className="text-[12px] font-mono-num" style={{ color: "var(--accent-ink)" }}>
                {BRAND.campaignTitle} · {BRAND.city} Pilot
              </p>
              <h2
                id="final-cta-heading"
                className="font-display text-[28px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.025em]"
                style={{ color: "var(--text-primary)" }}
              >
                Be among the first 100 neighbours in {BRAND.city}
              </h2>
              <p
                className="text-[15px] leading-[1.6]"
                style={{ color: "var(--text-secondary)" }}
              >
                Reserve early access for your locality. Free listings at launch, OTP-verified
                neighbours, and zero courier delays.
              </p>
            </div>

            <div className="pt-2 text-left">
              <WaitlistForm variant="final" inputId="final-waitlist-email" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
