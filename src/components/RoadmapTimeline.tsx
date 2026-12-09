"use client";

import React from "react";
import { ROADMAP_STAGES } from "@/config/data";
import { Reveal } from "./Reveal";

export function RoadmapTimeline() {
  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="relative z-[5] py-12 sm:py-20 lg:py-24 border-b scroll-mt-20"
      style={{
        backgroundColor: "var(--bg-page)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="container-nearo space-y-10 sm:space-y-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-[12px] font-mono-num" style={{ color: "var(--accent-ink)" }}>
              10 · Roadmap
            </p>
            <h2
              id="roadmap-heading"
              className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              From hyperlocal neighbourhood resale to recommerce infrastructure
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ROADMAP_STAGES.map((item, idx) => {
            const isCurrent = idx === 0;
            return (
              <Reveal key={item.stage} delay={idx * 0.05} className="h-full">
                <div
                  className="h-full rounded-2xl border p-6 flex flex-col justify-between gap-5 transition-colors duration-150 hover:border-[var(--border-strong)]"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: isCurrent
                      ? "var(--accent)"
                      : "var(--border-hairline)",
                  }}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono-num text-[12px] font-medium"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {item.stage}
                      </span>
                      <span
                        className="text-[11px] font-medium px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: isCurrent
                            ? "var(--accent-soft)"
                            : "var(--bg-raised)",
                          color: isCurrent
                            ? "var(--accent-ink)"
                            : "var(--text-secondary)",
                        }}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h3
                      className="font-display text-[19px] font-medium leading-[1.25]"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.title}
                    </h3>

                    <p
                      className="text-[14px] leading-[1.6]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div
                    className="h-1 w-full rounded-full overflow-hidden"
                    style={{ backgroundColor: "var(--bg-raised)" }}
                    aria-hidden="true"
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: isCurrent ? "100%" : idx === 1 ? "35%" : "12%",
                        backgroundColor: isCurrent
                          ? "var(--accent)"
                          : "var(--border-strong)",
                      }}
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
