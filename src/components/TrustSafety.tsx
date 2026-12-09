"use client";

import React from "react";
import {
  Ban,
  ClipboardCheck,
  Clock,
  Flag,
  MapPinOff,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import { PROHIBITED_ITEMS, TRUST_SAFEGUARDS } from "@/config/data";
import { Reveal } from "./Reveal";

const SAFETY_ICONS = [
  Smartphone,
  MapPinOff,
  ShieldCheck,
  Clock,
  ClipboardCheck,
  Flag,
  Wallet,
] as const;

export function TrustSafety() {
  return (
    <section
      id="safety"
      aria-labelledby="safety-heading"
      className="py-12 sm:py-20 lg:py-24 border-b scroll-mt-20"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="container-nearo space-y-10 sm:space-y-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-[13px] font-medium" style={{ color: "var(--accent-ink)" }}>
              Trust &amp; Safety
            </p>
            <h2
              id="safety-heading"
              className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              Designed for safe neighbourhood handovers from day one
            </h2>
            <p className="text-[15px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
              Meeting someone nearby should feel calm and predictable—not like navigating
              anonymous classifieds. Every account, listing, and meetup follows built-in
              safeguards.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TRUST_SAFEGUARDS.map((item, idx) => {
              const Icon = SAFETY_ICONS[idx] ?? ShieldCheck;
              return (
                <Reveal key={item.title} delay={idx * 0.03}>
                  <div
                    className="h-full rounded-xl border p-5 space-y-2.5"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-hairline)",
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        size={17}
                        strokeWidth={1.5}
                        style={{ color: "var(--accent-ink)" }}
                        className="shrink-0"
                      />
                      <h3
                        className="text-[15px] font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p
                      className="text-[13px] leading-[1.55]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Prohibited Items Policy Card */}
          <Reveal className="lg:col-span-4" delay={0.08}>
            <div
              className="h-full rounded-2xl border p-6 flex flex-col justify-between gap-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-strong)",
              }}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[13px] font-medium" style={{ color: "var(--negative)" }}>
                  <Ban size={16} strokeWidth={1.5} />
                  <span>Prohibited-items policy</span>
                </div>
                <h3
                  className="font-display text-[19px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Zero tolerance on restricted goods
                </h3>
                <p className="text-[13px] leading-[1.55]" style={{ color: "var(--text-secondary)" }}>
                  Listings that violate community safety rules are blocked at submission
                  and subject to immediate account suspension.
                </p>

                <ul className="space-y-2.5 pt-2">
                  {PROHIBITED_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[13px]"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: "var(--negative)" }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="pt-4 border-t text-[12px] leading-[1.5]"
                style={{ borderColor: "var(--border-hairline)", color: "var(--text-muted)" }}
              >
                Need help? Every listing and chat thread includes one-tap report and block
                controls.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
