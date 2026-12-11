"use client";

import React, { useState } from "react";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useReducedMotion,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/config/data";
import { EASING, Reveal } from "./Reveal";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-[5] py-12 sm:py-20 lg:py-24 border-b scroll-mt-20"
      style={{
        backgroundColor: "var(--bg-page)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="container-nearo grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <Reveal className="lg:col-span-4">
          <div className="space-y-3">
            <p className="text-[12px] font-mono-num" style={{ color: "var(--accent-ink)" }}>
              10 · Frequently asked questions
            </p>
            <h2
              id="faq-heading"
              className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              Practical details before you join
            </h2>
            <p className="text-[14px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
              Everything about launch pricing, direct handover payments, location
              privacy, and local availability.
            </p>
          </div>
        </Reveal>

        <LazyMotion features={domAnimation}>
          <div
            className="lg:col-span-8 rounded-2xl border divide-y overflow-hidden"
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
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors duration-150 hover:bg-[var(--bg-page)]/40"
                    >
                      <span
                        className="text-[15.5px] sm:text-[16px] font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        strokeWidth={1.5}
                        className="shrink-0 transition-transform duration-200"
                        style={{
                          color: isOpen ? "var(--accent-ink)" : "var(--text-muted)",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: EASING }}
                        className="overflow-hidden"
                      >
                        <div
                          className="px-5 sm:px-6 pb-5 text-[14px] leading-[1.65]"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {faq.answer}
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </LazyMotion>
      </div>
    </section>
  );
}
