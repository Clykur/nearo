"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { setSceneReady } from "@/lib/categoryStore";

const NearoCanvas = dynamic(
  () => import("./NearoCanvas").then((mod) => mod.NearoCanvas),
  { ssr: false }
);

function canRunWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function NearoCanvasLoader() {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !canRunWebGL()) {
      setSceneReady(true);
      return;
    }

    // Defer 3D chunk initialization slightly so hero text and waitlist CTA hydrate first
    let cancelled = false;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(
        () => {
          if (!cancelled) setShouldLoad(true);
        },
        { timeout: 250 }
      );
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(() => {
      if (!cancelled) setShouldLoad(true);
    }, 60);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  if (!shouldLoad) return null;
  return <NearoCanvas />;
}
