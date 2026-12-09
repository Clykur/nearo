"use client";

import React from "react";
import {
  Baby,
  BookOpen,
  Dumbbell,
  Footprints,
  LampDesk,
  Shirt,
  Smartphone,
  Watch,
} from "lucide-react";
import { CATEGORIES, CONDITION_GRADES } from "@/config/data";
import { Reveal } from "./Reveal";

const ICON_MAP = {
  shirt: Shirt,
  footprints: Footprints,
  smartphone: Smartphone,
  watch: Watch,
  lamp: LampDesk,
  book: BookOpen,
  dumbbell: Dumbbell,
  baby: Baby,
} as const;

export function CategoriesGrid() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="py-12 sm:py-20 lg:py-24 border-b scroll-mt-20"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="container-nearo space-y-10 sm:space-y-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-[13px] font-medium" style={{ color: "var(--accent-ink)" }}>
              Multi-category recommerce
            </p>
            <h2
              id="categories-heading"
              className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              Eight everyday categories—not just fashion
            </h2>
            <p className="text-[15px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
              Every category carries structured variant fields and a mandatory condition
              declaration so buyers know exactly what they are meeting up for.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <Reveal key={category.id} delay={idx * 0.03}>
                <div
                  className="h-full rounded-xl border p-5 space-y-3"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-hairline)",
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg border flex items-center justify-center"
                    style={{
                      backgroundColor: "var(--bg-raised)",
                      borderColor: "var(--border-hairline)",
                      color: "var(--accent-ink)",
                    }}
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <div className="space-y-1">
                    <h3
                      className="text-[15px] font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {category.name}
                    </h3>
                    <p
                      className="text-[13px] leading-[1.5]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {category.examples}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Mandatory Condition Grades Strip */}
        <Reveal delay={0.08}>
          <div
            className="rounded-2xl border p-6 space-y-4"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-hairline)",
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3
                className="text-[15px] font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                Mandatory structured condition grades
              </h3>
              <span className="text-[13px]" style={{ color: "var(--text-muted)" }}>
                Declared on every listing before publish
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {CONDITION_GRADES.map((item, idx) => (
                <div
                  key={item.grade}
                  className="rounded-xl border p-3.5 space-y-1"
                  style={{
                    backgroundColor: "var(--bg-page)",
                    borderColor: "var(--border-hairline)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[13px] font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.grade}
                    </span>
                    <span
                      className="font-mono-num text-[11px]"
                      style={{ color: "var(--accent-ink)" }}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <p
                    className="text-[12px] leading-[1.45]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
