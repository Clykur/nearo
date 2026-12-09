"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { BRAND } from "@/config/brand";
import { PILOT_GOALS } from "@/config/data";
import { Reveal } from "./Reveal";

function AnimatedCounter({ target }: { target: number }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [value, setValue] = useState<number>(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }
    if (!inView) return;

    const durationMs = 700;
    const start = performance.now();
    let raf = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Cubic ease-out matching the global easing curve
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, prefersReduced]);

  return (
    <span ref={ref} className="font-mono-num">
      {value.toLocaleString("en-IN")}
    </span>
  );
}

export function PilotGoals() {
  return (
    <section
      aria-labelledby="pilot-goals-heading"
      className="relative z-[5] py-12 sm:py-20 lg:py-24 border-b"
      style={{
        backgroundColor: "var(--bg-page)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="container-nearo space-y-8 sm:space-y-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <p className="text-[12px] font-mono-num" style={{ color: "var(--accent-ink)" }}>
                09 · 90-day pilot goals
              </p>
              <h2
                id="pilot-goals-heading"
                className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
                style={{ color: "var(--text-primary)" }}
              >
                Clear milestones for our first 90 days in {BRAND.city}
              </h2>
            </div>
            <p
              className="text-[13px] px-3 py-1.5 rounded-lg border self-start md:self-auto"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
                color: "var(--text-muted)",
              }}
            >
              Launch pilot targets · {BRAND.city}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-6 lg:grid-cols-5 gap-3 sm:gap-4">
          {PILOT_GOALS.map((goal, idx) => {
            const spanClass =
              idx < 3
                ? "sm:col-span-2 lg:col-span-1"
                : idx === 3
                ? "sm:col-span-3 lg:col-span-1"
                : "min-[420px]:col-span-2 sm:col-span-3 lg:col-span-1";
            return (
              <Reveal key={goal.label} delay={idx * 0.04} className={`${spanClass} h-full`}>
                <div
                  className="h-full rounded-xl border p-5 flex flex-col justify-between gap-3 transition-colors duration-150 hover:border-[var(--border-strong)]"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-hairline)",
                  }}
                >
                  <div className="space-y-1">
                    <div
                      className="text-[32px] font-medium leading-none tracking-[-0.02em]"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <AnimatedCounter target={goal.target} />
                    </div>
                    <h3
                      className="text-[14px] font-medium pt-2"
                      style={{ color: "var(--accent-ink)" }}
                    >
                      {goal.label}
                    </h3>
                  </div>
                  <p
                    className="text-[12.5px] leading-[1.5]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {goal.note}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
