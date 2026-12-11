"use client";

import React from "react";
import { CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { BRAND } from "@/config/brand";
import { BENGALURU_NEIGHBOURHOODS } from "@/config/data";
import { WaitlistForm } from "./WaitlistForm";
import { Reveal } from "./Reveal";

const LAUNCH_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    text: "Mobile OTP verified neighbours and approximate area only",
  },
  {
    icon: CheckCircle2,
    text: "Free listings with zero commission during the pilot",
  },
] as const;

export function FinalCta() {
  return (
    <section
      id="waitlist"
      aria-labelledby="final-cta-heading"
      className="relative z-[5] py-12 sm:py-16 lg:py-20 scroll-mt-20"
      style={{ backgroundColor: "var(--bg-page)" }}
    >
      <div className="container-nearo">
        <Reveal>
          <div
            className="relative rounded-3xl border p-6 sm:p-10 lg:p-12 overflow-hidden"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            {/* Subtle Hero coral atmospheric wash */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 86% 20%, rgba(255, 72, 50, 0.12), transparent 52%)",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: Hero-palette positioning, Bengaluru area names & highlights */}
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-3">
                  <h2
                    id="final-cta-heading"
                    className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-medium leading-[1.1] tracking-[-0.025em]"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Be among the first neighbours in{" "}
                    <span style={{ color: "var(--accent-ink)" }}>
                      {BRAND.city}
                    </span>
                  </h2>
                  <p
                    className="text-[15px] leading-[1.6] max-w-lg"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Reserve early access for your locality. Inspect items in person
                    within 5 km before you pay, with no courier delays or
                    classifieds spam.
                  </p>
                </div>

                {/* Bengaluru Launch Neighbourhoods */}
                <div className="space-y-2.5 pt-1">
                  <p
                    className="text-[12px] font-mono-num font-medium inline-flex items-center gap-1.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <MapPin
                      size={13}
                      strokeWidth={1.75}
                      style={{ color: "var(--accent-ink)" }}
                    />
                    Opening in key {BRAND.city} neighbourhoods
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BENGALURU_NEIGHBOURHOODS.map((area) => {
                      const isWaveOne = area.wave === "Wave 1";
                      return (
                        <span
                          key={area.name}
                          className="inline-flex items-center gap-1.5 text-[12px] px-3 py-1 rounded-full border"
                          style={{
                            backgroundColor: isWaveOne
                              ? "var(--accent-soft)"
                              : "var(--bg-page)",
                            borderColor: isWaveOne
                              ? "var(--accent)"
                              : "var(--border-hairline)",
                            color: isWaveOne
                              ? "var(--accent-ink)"
                              : "var(--text-secondary)",
                          }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{
                              backgroundColor: isWaveOne
                                ? "var(--accent)"
                                : "var(--steel)",
                            }}
                          />
                          <span className="font-medium">{area.name}</span>
                          <span className="opacity-75 font-mono-num text-[10.5px]">
                            {area.wave}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                <ul className="space-y-2.5 pt-1">
                  {LAUNCH_HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.text}
                        className="flex items-center gap-2.5 text-[13.5px]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <Icon
                          size={16}
                          strokeWidth={1.75}
                          className="shrink-0"
                          style={{ color: "var(--accent-ink)" }}
                        />
                        <span>{item.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right: Clean waitlist card matching Hero palette */}
              <div className="lg:col-span-6">
                <div
                  className="rounded-2xl border p-5 sm:p-7 space-y-5"
                  style={{
                    backgroundColor: "var(--bg-page)",
                    borderColor: "var(--border-hairline)",
                  }}
                >
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b"
                    style={{ borderColor: "var(--border-hairline)" }}
                  >
                    <div>
                      <h3
                        className="font-display text-[18px] font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        Reserve early access
                      </h3>
                      <p
                        className="text-[12.5px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Early invites by neighbourhood
                      </p>
                    </div>
                    <span
                      className="text-[11px] font-mono-num font-medium px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent-ink)",
                      }}
                    >
                      Free early access
                    </span>
                  </div>

                  <WaitlistForm variant="final" inputId="final-waitlist-email" />

                  <p
                    className="text-[12px] leading-[1.5]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Pre-launch waitlist · We only reach out when your 5 km neighbourhood opens.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
