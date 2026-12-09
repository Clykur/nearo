"use client";

import { useEffect } from "react";
import { rig } from "@/lib/rig";
import { scrollState } from "@/lib/scrollState";

/**
 * Applies scroll-velocity skew (±2.5°) and variable-font `wdth` stretch (100..146)
 * ONLY to elements currently near the viewport (IntersectionObserver rootMargin 25%).
 * Respects prefers-reduced-motion.
 */
export function useVelocityFx(
  selector = "[data-velocity-text]"
): void {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const visibleElements = new Set<HTMLElement>();
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(selector)
    );
    if (elements.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            visibleElements.add(el);
          } else {
            visibleElements.delete(el);
            el.style.transform = "";
            el.style.fontVariationSettings = "";
          }
        }
      },
      { rootMargin: "25% 0px 25% 0px" }
    );

    for (const el of elements) {
      io.observe(el);
    }

    let lastScrollY = scrollState.scrollY;
    let rafId = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;

      const currentY = scrollState.scrollY;
      const rawDelta = currentY - lastScrollY;
      lastScrollY = currentY;

      // Smooth scroll velocity
      rig.velocity += (rawDelta - rig.velocity) * 0.1;

      if (visibleElements.size === 0) return;

      const skew = Math.max(-2.5, Math.min(2.5, rig.velocity * 0.085));
      const stretch = Math.min(46, Math.abs(skew) * 18);
      const wdth = (100 + stretch).toFixed(1);
      const skewStr = skew.toFixed(2);

      for (const el of visibleElements) {
        if (Math.abs(skew) < 0.02) {
          el.style.transform = "skewX(0deg)";
          el.style.fontVariationSettings = '"wdth" 100';
        } else {
          el.style.transform = `skewX(${skewStr}deg)`;
          el.style.fontVariationSettings = `"wdth" ${wdth}`;
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      for (const el of elements) {
        el.style.transform = "";
        el.style.fontVariationSettings = "";
      }
    };
  }, [selector]);
}
