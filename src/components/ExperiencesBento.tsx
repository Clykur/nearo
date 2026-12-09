"use client";

import React from "react";
import { Camera, CheckCircle2, Compass, Handshake, MessageSquarePlus } from "lucide-react";
import { Reveal } from "./Reveal";

export function ExperiencesBento() {
  return (
    <section
      aria-labelledby="experiences-heading"
      className="py-12 sm:py-20 lg:py-24 border-b"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="container-nearo space-y-10 sm:space-y-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-[13px] font-medium" style={{ color: "var(--accent-ink)" }}>
              Four core experiences
            </p>
            <h2
              id="experiences-heading"
              className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              Built around how neighbours actually trade
            </h2>
          </div>
        </Reveal>

        {/* Asymmetric Bento Grid: 7/5 then 5/7 for visual rhythm */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* A. List & Sell (wide) */}
          <Reveal className="lg:col-span-7">
            <div
              className="h-full rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5 text-[13px]" style={{ color: "var(--text-muted)" }}>
                  <Camera size={16} strokeWidth={1.5} />
                  <span>A · List &amp; Sell</span>
                </div>
                <h3
                  className="font-display text-[20px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Publish in two minutes with honest condition specs
                </h3>
                <p className="text-[14px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                  Snap photos, pick your category, brand, size, and structured condition
                  grade, and set an approximate pickup area. Visible immediately to
                  nearby buyers.
                </p>
              </div>

              <div
                className="rounded-xl border p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-[12px]"
                style={{
                  backgroundColor: "var(--bg-page)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div>
                  <span className="block" style={{ color: "var(--text-muted)" }}>
                    Item
                  </span>
                  <span className="font-medium" style={{ color: "var(--text-primary)" }}>
                    Court Sneakers
                  </span>
                </div>
                <div>
                  <span className="block" style={{ color: "var(--text-muted)" }}>
                    Variant
                  </span>
                  <span className="font-medium font-mono-num" style={{ color: "var(--text-primary)" }}>
                    UK 8 · White
                  </span>
                </div>
                <div>
                  <span className="block" style={{ color: "var(--text-muted)" }}>
                    Condition
                  </span>
                  <span className="font-medium" style={{ color: "var(--accent-ink)" }}>
                    New With Tags
                  </span>
                </div>
                <div>
                  <span className="block" style={{ color: "var(--text-muted)" }}>
                    Ask price
                  </span>
                  <span className="font-medium font-mono-num" style={{ color: "var(--text-primary)" }}>
                    ₹3,500
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* B. Discover & Buy (narrow) */}
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div
              className="h-full rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5 text-[13px]" style={{ color: "var(--text-muted)" }}>
                  <Compass size={16} strokeWidth={1.5} />
                  <span>B · Discover &amp; Buy</span>
                </div>
                <h3
                  className="font-display text-[20px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  A calm nearby feed sorted by real distance
                </h3>
                <p className="text-[14px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                  Filter by price, radius, condition grade, and exact size. Every item
                  lives within walking or short-ride reach.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-[12px]">
                {["Within 2.5 km", "Like New+", "Size UK 8", "Under ₹4,000"].map((chip) => (
                  <span
                    key={chip}
                    className="px-2.5 py-1 rounded-md border font-mono-num"
                    style={{
                      backgroundColor: "var(--bg-raised)",
                      borderColor: "var(--border-hairline)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* C. Need It Board (narrow) */}
          <Reveal className="lg:col-span-5" delay={0.08}>
            <div
              className="h-full rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5 text-[13px]" style={{ color: "var(--amber)" }}>
                  <MessageSquarePlus size={16} strokeWidth={1.5} />
                  <span>C · Need It board</span>
                </div>
                <h3
                  className="font-display text-[20px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Post what you want; let nearby sellers find you
                </h3>
                <p className="text-[14px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                  Instead of refreshing classifieds for weeks, publish a structured
                  demand card. Sellers holding an exact match get notified directly.
                </p>
              </div>

              <div
                className="rounded-xl border p-4 space-y-2"
                style={{
                  backgroundColor: "var(--bg-page)",
                  borderColor: "var(--amber)",
                }}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span style={{ color: "var(--amber)" }} className="font-medium">
                    Active demand request
                  </span>
                  <span className="font-mono-num" style={{ color: "var(--text-muted)" }}>
                    Within 5 km
                  </span>
                </div>
                <p className="text-[13px] font-medium" style={{ color: "var(--text-primary)" }}>
                  &ldquo;iPhone 15, 128 GB, Like New or better, budget ₹35,000, within 5 km&rdquo;
                </p>
              </div>
            </div>
          </Reveal>

          {/* D. Local Exchange (wide) */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <div
              className="h-full rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5 text-[13px]" style={{ color: "var(--accent-ink)" }}>
                  <Handshake size={16} strokeWidth={1.5} />
                  <span>D · Local Exchange</span>
                </div>
                <h3
                  className="font-display text-[20px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Agree price, pickup spot, and time—then inspect and confirm
                </h3>
                <p className="text-[14px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                  No awkward haggling at someone&apos;s doorstep or double-booked items.
                  Reserve the item with a time lock, meet at a public landmark, inspect
                  together, and confirm the handover.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[12px]">
                {[
                  "1. Agree ₹3,500",
                  "2. Reserve 30m hold",
                  "3. Inspect at Metro Gate",
                  "4. Confirm handover",
                ].map((stage, i) => (
                  <div
                    key={stage}
                    className="rounded-lg border px-3 py-2.5 flex items-center gap-2"
                    style={{
                      backgroundColor: "var(--bg-page)",
                      borderColor:
                        i === 3 ? "var(--accent)" : "var(--border-hairline)",
                      color:
                        i === 3 ? "var(--accent-ink)" : "var(--text-secondary)",
                    }}
                  >
                    <CheckCircle2 size={14} strokeWidth={1.5} className="shrink-0" />
                    <span>{stage}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
