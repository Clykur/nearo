"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildDirector, destroyDirector } from "@/lib/director";
import { rig } from "@/lib/rig";
import { initScrollState, scrollState } from "@/lib/scrollState";
import { useVelocityFx } from "@/hooks/useVelocityFx";

gsap.registerPlugin(ScrollTrigger);

/**
 * Connects Lenis smooth scroll -> GSAP ticker (registered FIRST) -> cached scrollState -> Director.
 */
export function SmoothScrollDriver() {
  useVelocityFx("[data-velocity-text]");

  useEffect(() => {
    if (typeof window === "undefined") return;

    initScrollState();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;

    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.95,
        syncTouch: false,
        autoRaf: false,
        anchors: true,
      });

      lenis.on("scroll", ({ scroll }: { scroll: number }) => {
        scrollState.scrollY = scroll;
        ScrollTrigger.update();
      });

      // Disable GSAP lag smoothing so Lenis + ScrollTrigger stay lock-stepped
      gsap.ticker.lagSmoothing(0);

      // Register Lenis RAF as the VERY FIRST callback on gsap.ticker
      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback, false, true);
    } else {
      const onNativeScroll = () => {
        scrollState.scrollY = window.scrollY || 0;
      };
      window.addEventListener("scroll", onNativeScroll, { passive: true });
    }

    // Mouse pointer parallax tracking (-1..1); ignore touch drags to prevent unwanted tilt
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const vw = Math.max(1, scrollState.viewportWidth);
      const vh = Math.max(1, scrollState.viewportHeight);
      rig.pointerX = (e.clientX / vw) * 2 - 1;
      rig.pointerY = -((e.clientY / vh) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // Initial build after fonts are ready
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      initScrollState();
      buildDirector();
    });

    // Debounced resize handler (180ms). Ignore small height-only URL-bar resizes on touch devices.
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    let prevWidth = scrollState.viewportWidth;
    let prevHeight = scrollState.viewportHeight;

    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const nextWidth = window.innerWidth || 1440;
        const nextHeight = window.innerHeight || 900;

        if (
          isTouch &&
          nextWidth === prevWidth &&
          Math.abs(nextHeight - prevHeight) < 120
        ) {
          return;
        }
        prevWidth = nextWidth;
        prevHeight = nextHeight;
        scrollState.viewportWidth = nextWidth;
        scrollState.viewportHeight = nextHeight;
        scrollState.scrollY = window.scrollY || 0;
        buildDirector();
      }, 180);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelled = true;
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
      }
      lenis?.destroy();
      destroyDirector();
    };
  }, []);

  return null;
}
