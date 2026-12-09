"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/config/data";
import { Reveal } from "./Reveal";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="relative z-[5] py-12 sm:py-20 lg:py-24 border-b"
      style={{
        backgroundColor: "var(--bg-page)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="container-nearo grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <Reveal className="lg:col-span-4">
          <div className="space-y-3">
            <p className="text-[13px] font-medium" style={{ color: "var(--accent-ink)" }}>
              Frequently asked questions
            </p>
            <h2
              id="faq-heading"
              className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              Practical details before you join
            </h2>
            <p className="text-[14px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
              Everything about pilot pricing, direct handover payments, location
              privacy, and neighbourhood rollout.
            </p>
          </div>
        </Reveal>

        <div
          className="lg:col-span-8 rounded-2xl border divide-y"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div
                key={faq.question}
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors duration-150"
                  >
                    <span
                      className="text-[16px] font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.5}
                      className="shrink-0 transition-transform duration-150"
                      style={{
                        color: "var(--text-muted)",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-5 text-[14px] leading-[1.65]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
