"use client";

import React from "react";
import { Check, Minus } from "lucide-react";
import { BRAND } from "@/config/brand";
import { COMPARISON_ROWS } from "@/config/data";
import { Reveal } from "./Reveal";

export function ComparisonTable() {
  return (
    <section
      aria-labelledby="comparison-heading"
      className="py-12 sm:py-20 lg:py-24 border-b"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="container-nearo space-y-8 sm:space-y-10">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-[13px] font-medium" style={{ color: "var(--accent-ink)" }}>
              Why not classifieds
            </p>
            <h2
              id="comparison-heading"
              className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              Generic classifieds vs. {BRAND.name}
            </h2>
            <p className="text-[15px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
              Traditional classifieds treat every item like a free-text bulletin post.{" "}
              {BRAND.name} builds structured matching and local handover workflows into
              every step.
            </p>
          </div>
        </Reveal>

        {/* Mobile-first stacked comparison cards (< md) */}
        <div className="grid grid-cols-1 gap-3 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.feature}
              className="rounded-xl border p-4 space-y-3"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <h3 className="text-[15px] font-medium" style={{ color: "var(--text-primary)" }}>
                {row.feature}
              </h3>
              <div className="space-y-2 text-[13px]">
                <div className="flex items-start gap-2" style={{ color: "var(--text-muted)" }}>
                  <Minus size={14} strokeWidth={1.5} className="shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px]">Generic classifieds</span>
                    <span>{row.classifieds}</span>
                  </div>
                </div>
                <div
                  className="pt-2 border-t flex items-start gap-2"
                  style={{ borderColor: "var(--border-hairline)", color: "var(--text-primary)" }}
                >
                  <Check
                    size={14}
                    strokeWidth={1.75}
                    className="shrink-0 mt-0.5"
                    style={{ color: "var(--accent-ink)" }}
                  />
                  <div>
                    <span className="block text-[11px]" style={{ color: "var(--accent-ink)" }}>
                      {BRAND.name}
                    </span>
                    <span>{row.nearo}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop & Tablet full-width table (>= md) */}
        <Reveal delay={0.05} className="hidden md:block">
          <div
            className="rounded-2xl border overflow-hidden"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-hairline)",
            }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr
                    className="border-b text-[13px]"
                    style={{
                      backgroundColor: "var(--bg-raised)",
                      borderColor: "var(--border-hairline)",
                    }}
                  >
                    <th className="py-4 px-5 font-medium" style={{ color: "var(--text-secondary)" }}>
                      Capability
                    </th>
                    <th className="py-4 px-5 font-medium" style={{ color: "var(--text-muted)" }}>
                      Generic classifieds
                    </th>
                    <th className="py-4 px-5 font-medium" style={{ color: "var(--accent-ink)" }}>
                      {BRAND.name}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, idx) => (
                    <tr
                      key={row.feature}
                      className={idx < COMPARISON_ROWS.length - 1 ? "border-b" : ""}
                      style={{ borderColor: "var(--border-hairline)" }}
                    >
                      <td
                        className="py-4 px-5 text-[14px] font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {row.feature}
                      </td>
                      <td
                        className="py-4 px-5 text-[14px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <span className="inline-flex items-start gap-2">
                          <Minus size={15} strokeWidth={1.5} className="shrink-0 mt-0.5" />
                          <span>{row.classifieds}</span>
                        </span>
                      </td>
                      <td
                        className="py-4 px-5 text-[14px]"
                        style={{ color: "var(--text-primary)" }}
                      >
                        <span className="inline-flex items-start gap-2">
                          <Check
                            size={15}
                            strokeWidth={1.75}
                            className="shrink-0 mt-0.5"
                            style={{ color: "var(--accent-ink)" }}
                          />
                          <span>{row.nearo}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
