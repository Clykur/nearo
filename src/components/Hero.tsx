"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HERO_PILLARS } from "@/config/data";
import { BRAND } from "@/config/brand";
import { WaitlistForm } from "./WaitlistForm";
import { PhoneMockup } from "./PhoneMockup";
import { EASING } from "./Reveal";

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="pt-8 pb-12 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 border-b"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="container-nearo">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left column: clear positioning & single primary action */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASING }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-[13px]" style={{ color: "var(--text-secondary)" }}>
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
                aria-hidden="true"
              />
              <span>
                Hyperlocal recommerce · Launching in {BRAND.city}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-[32px] sm:text-[46px] lg:text-[54px] xl:text-[62px] font-medium leading-[1.06] tracking-[-0.028em]"
              style={{ color: "var(--text-primary)" }}
            >
              {BRAND.tagline}
            </h1>

            <p
              className="text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.55] max-w-2xl"
              style={{ color: "var(--text-secondary)" }}
            >
              Buy, sell, and exchange unwanted, nearly-new products with neighbours
              within 5 km—structured condition grades, exact variant matching, and
              safe public handovers.
            </p>

            <div className="pt-1">
              <WaitlistForm variant="hero" inputId="hero-waitlist-email" />
            </div>

            {/* Three hero differentiators */}
            <dl
              className="pt-6 mt-6 border-t grid grid-cols-1 sm:grid-cols-3 gap-6"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              {HERO_PILLARS.map((pillar) => (
                <div key={pillar.id} className="space-y-1.5">
                  <dt
                    className="text-[14px] font-medium flex items-center gap-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: "var(--accent)" }}
                      aria-hidden="true"
                    />
                    {pillar.title}
                  </dt>
                  <dd
                    className="text-[13px] leading-[1.5]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {pillar.description}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right column: interactive phone product preview */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASING }}
            className="lg:col-span-5"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
