"use client";

import React from "react";
import { ArrowRight, PackageX, Repeat } from "lucide-react";
import { BRAND } from "@/config/brand";
import { VALUE_PROPOSITIONS } from "@/config/data";
import { Reveal } from "./Reveal";

export function ProblemSolution() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="py-12 sm:py-20 lg:py-24 border-b"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="container-nearo space-y-10 sm:space-y-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-[13px] font-medium" style={{ color: "var(--accent-ink)" }}>
              Why {BRAND.name} exists
            </p>
            <h2
              id="problem-heading"
              className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              {BRAND.vision}
            </h2>
          </div>
        </Reveal>

        {/* Problem vs Solution narrative split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Reveal delay={0.04}>
            <div
              className="h-full rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[13px]" style={{ color: "var(--text-muted)" }}>
                  <PackageX size={16} strokeWidth={1.5} />
                  <span>The problem today</span>
                </div>
                <h3
                  className="font-display text-[22px] font-medium leading-[1.25]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Returns take days. Wardrobes fill up. Nothing connects neighbours.
                </h3>
                <p className="text-[15px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                  People buy online, and items often don&apos;t fit or match. Returning
                  means scheduling courier pickups and waiting a week for refunds—so
                  unopened boxes and unworn items sit in cupboards. Meanwhile, someone
                  three streets away is searching for that exact product right now.
                </p>
              </div>
              <div
                className="pt-4 border-t text-[13px] flex items-center justify-between"
                style={{ borderColor: "var(--border-hairline)", color: "var(--text-muted)" }}
              >
                <span>Shipping loops &amp; generic classifieds</span>
                <span className="font-mono-num">5–10 days wasted</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              className="h-full rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--accent)",
              }}
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[13px]" style={{ color: "var(--accent-ink)" }}>
                  <Repeat size={16} strokeWidth={1.5} />
                  <span>The {BRAND.name} loop</span>
                </div>
                <h3
                  className="font-display text-[22px] font-medium leading-[1.25]"
                  style={{ color: "var(--text-primary)" }}
                >
                  A 5 km exchange built for nearly-new products and real neighbours
                </h3>
                <p className="text-[15px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                  Not another fashion-only thrift feed or noisy classifieds board.{" "}
                  {BRAND.name} pairs structured condition grades and exact variant
                  filters across 8 everyday categories with safe public meetups a
                  short walk or ride away.
                </p>
              </div>
              <div
                className="pt-4 border-t text-[13px] flex items-center justify-between"
                style={{ borderColor: "var(--border-hairline)", color: "var(--accent-ink)" }}
              >
                <span>Local inspection &amp; handover</span>
                <span className="font-mono-num inline-flex items-center gap-1">
                  Same evening <ArrowRight size={14} strokeWidth={1.5} />
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Four value propositions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VALUE_PROPOSITIONS.map((item, index) => (
            <Reveal key={item.role} delay={0.04 * index}>
              <div
                className="h-full rounded-xl border p-5 space-y-2"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <span
                  className="inline-block text-[12px] font-medium px-2 py-0.5 rounded-md"
                  style={{
                    backgroundColor: "var(--bg-raised)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {item.role}
                </span>
                <h3
                  className="text-[15px] font-medium leading-[1.35]"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.title}
                </h3>
                <p className="text-[13px] leading-[1.55]" style={{ color: "var(--text-secondary)" }}>
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
