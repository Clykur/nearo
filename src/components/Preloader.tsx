"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  getExperienceState,
  setPreloaderEntered,
  subscribeExperience,
} from "@/lib/categoryStore";

/**
 * Non-blocking top progress bar while the 3D scene warms up.
 * Never occludes the Hero headline or waitlist CTA, preserving fast LCP.
 */
export function Preloader() {
  const [done, setDone] = useState(false);
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || getExperienceState().ready) {
      setPreloaderEntered(true);
      setDone(true);
      setVisible(false);
      return;
    }

    const finish = () => {
      setPreloaderEntered(true);
      setDone(true);
      timerRef.current = window.setTimeout(() => setVisible(false), 320);
    };

    const unsub = subscribeExperience((s) => {
      if (s.ready) finish();
    });

    const fallback = window.setTimeout(finish, 1200);

    return () => {
      unsub();
      window.clearTimeout(fallback);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none overflow-hidden transition-opacity duration-300"
      style={{ opacity: done ? 0 : 1 }}
    >
      <div
        className="h-full w-1/2 origin-left transition-transform duration-500 ease-out"
        style={{
          backgroundColor: "var(--accent)",
          transform: done ? "scaleX(2)" : "scaleX(0.75)",
        }}
      />
    </div>
  );
}
