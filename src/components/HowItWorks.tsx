"use client";

import React, { useState } from "react";
import { HOW_IT_WORKS } from "@/config/data";

export function HowItWorks() {
  const [tab, setTab] = useState<"sell" | "buy">("sell");
  const steps = tab === "sell" ? HOW_IT_WORKS.sell : HOW_IT_WORKS.buy;

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative z-[5] py-12 sm:py-20 lg:py-24 border-b scroll-mt-20"
      style={{
        backgroundColor: "var(--bg-page)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="container-nearo space-y-8 sm:space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-xl space-y-3">
            <p className="text-[12px] font-mono-num" style={{ color: "var(--accent-ink)" }}>
              08 · How it works
            </p>
            <h2
              id="how-it-works-heading"
              className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              From phone verification to safe local handover
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose seller or buyer flow"
            className="relative z-10 grid grid-cols-2 w-full sm:w-auto p-1 rounded-xl border self-start sm:self-auto"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
            }}
          >
            <button
              type="button"
              role="tab"
              id="tab-sell"
              aria-selected={tab === "sell"}
              aria-controls="panel-workflow"
              onClick={() => setTab("sell")}
              className="min-h-[44px] sm:h-10 px-6 rounded-lg text-[14px] font-medium cursor-pointer transition-colors duration-150"
              style={{
                backgroundColor: tab === "sell" ? "var(--btn-primary-bg)" : "transparent",
                color: tab === "sell" ? "var(--btn-primary-fg)" : "var(--text-secondary)",
              }}
            >
              Sell (9 steps)
            </button>
            <button
              type="button"
              role="tab"
              id="tab-buy"
              aria-selected={tab === "buy"}
              aria-controls="panel-workflow"
              onClick={() => setTab("buy")}
              className="min-h-[44px] sm:h-10 px-6 rounded-lg text-[14px] font-medium cursor-pointer transition-colors duration-150"
              style={{
                backgroundColor: tab === "buy" ? "var(--btn-primary-bg)" : "transparent",
                color: tab === "buy" ? "var(--btn-primary-fg)" : "var(--text-secondary)",
              }}
            >
              Buy (8 steps)
            </button>
          </div>
        </div>

        <div
          id="panel-workflow"
          role="tabpanel"
          aria-labelledby={tab === "sell" ? "tab-sell" : "tab-buy"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {steps.map((item, idx) => (
            <div
              key={`${tab}-${item.step}`}
              className="rounded-xl border p-5 space-y-2 transition-colors duration-150 hover:border-[var(--border-strong)]"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-mono-num text-[12px] font-medium px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent-ink)",
                  }}
                >
                  Step {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h3
                className="text-[15px] font-medium pt-1"
                style={{ color: "var(--text-primary)" }}
              >
                {item.step}
              </h3>
              <p
                className="text-[13px] leading-[1.55]"
                style={{ color: "var(--text-secondary)" }}
              >
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
