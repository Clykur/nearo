"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BRAND } from "@/config/brand";
import { BrandMark } from "@/components/BrandMark";
import {
  getExperienceState,
  setPreloaderEntered,
  subscribeExperience,
} from "@/lib/categoryStore";

/**
 * Full-screen preloader gate waiting for fonts + 3D parcel textures/environment.
 * Writes progress directly to DOM ref (never React state per tick).
 * Respects prefers-reduced-motion.
 */
export function Preloader() {
  const gateRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setPreloaderEntered(true);
      setHidden(true);
      return;
    }

    let fontsDone = false;
    let sceneDone = getExperienceState().ready;
    let dismissed = false;

    const counter = { val: 0 };

    const updateStatusText = (v: number) => {
      if (!statusRef.current) return;
      if (v < 45) statusRef.current.textContent = "Finding your neighbourhood";
      else if (v < 90) statusRef.current.textContent = "Matching a neighbour";
      else statusRef.current.textContent = "Hello, neighbour";
    };

    const introTween = gsap.to(counter, {
      val: 88,
      duration: 1.1,
      ease: "power2.out",
      onUpdate: () => {
        const n = Math.round(counter.val);
        if (pctRef.current) pctRef.current.textContent = `${n}%`;
        updateStatusText(n);
      },
    });

    const tryFinish = () => {
      if (dismissed || !fontsDone || !sceneDone) return;
      dismissed = true;
      introTween.kill();

      gsap.to(counter, {
        val: 100,
        duration: 0.25,
        ease: "power2.out",
        onUpdate: () => {
          const n = Math.round(counter.val);
          if (pctRef.current) pctRef.current.textContent = `${n}%`;
          updateStatusText(n);
        },
        onComplete: () => {
          if (!gateRef.current) {
            setPreloaderEntered(true);
            setHidden(true);
            return;
          }
          gateRef.current.style.pointerEvents = "none";
          gsap.to(gateRef.current, {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.6,
            ease: "expo.inOut",
            onComplete: () => {
              setPreloaderEntered(true);
              setHidden(true);
            },
          });
        },
      });
    };

    document.fonts.ready.then(() => {
      fontsDone = true;
      tryFinish();
    });

    const unsub = subscribeExperience((s) => {
      if (s.ready) {
        sceneDone = true;
        tryFinish();
      }
    });

    // Safety cap: never block entry longer than 1.8s even on throttled hardware
    const fallbackTimer = setTimeout(() => {
      fontsDone = true;
      sceneDone = true;
      tryFinish();
    }, 1800);

    return () => {
      introTween.kill();
      unsub();
      clearTimeout(fallbackTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={gateRef}
      aria-live="polite"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 px-6"
      style={{
        backgroundColor: "var(--bg-page)",
        color: "var(--text-primary)",
        clipPath: "inset(0% 0% 0% 0%)",
      }}
    >
      {/* Nearo logo during preloader */}
      <BrandMark size={108} gradientId="preloader" />

      <div className="text-center space-y-2">
        <p className="font-display text-[20px] font-semibold tracking-[-0.02em]">
          {BRAND.name}
        </p>
        <span
          ref={pctRef}
          className="block font-mono-num text-[44px] sm:text-[56px] font-medium leading-none"
          style={{ color: "var(--accent-ink)" }}
        >
          0%
        </span>
        <span
          ref={statusRef}
          className="block text-[13px]"
          style={{ color: "var(--text-secondary)" }}
        >
          Finding your neighbourhood
        </span>
      </div>
    </div>
  );
}
