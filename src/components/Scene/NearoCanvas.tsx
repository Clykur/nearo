"use client";

import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { getExperienceState, setSceneReady, subscribeExperience } from "@/lib/categoryStore";
import { rig } from "@/lib/rig";
import { SceneLighting } from "./SceneLighting";
import { ParcelRig } from "./ParcelRig";
import { BeatEffects } from "./BeatEffects";

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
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

export function NearoCanvas() {
  const [mounted, setMounted] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [entered, setEntered] = useState(getExperienceState().entered);
  const [tabHidden, setTabHidden] = useState(false);
  const [sceneDormant, setSceneDormant] = useState(false);

  // Adaptive DPR state: start at min(2, dpr) (1.6 on phones), lock after 3 flip-flops
  const [dpr, setDpr] = useState(1.5);
  const [maxDpr, setMaxDpr] = useState(2);
  const [minDpr, setMinDpr] = useState(1);
  const [flipFlops, setFlipFlops] = useState(0);

  useEffect(() => {
    setMounted(true);
    const supported = detectWebGLSupport();
    setWebglSupported(supported);
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(rm);
    if (rm || !supported) {
      setSceneReady(true);
    }

    const isPhone = window.innerWidth < 768;
    const deviceRatio = window.devicePixelRatio || 1;
    const cap = isPhone ? Math.min(1.6, deviceRatio) : Math.min(2, deviceRatio);
    setMaxDpr(cap);
    setMinDpr(isPhone ? 1.25 : 1);
    setDpr(cap);

    const onVisibility = () => {
      setTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);

    let dormantTimer: number | null = null;
    const onScroll = () => {
      if (rig.sceneOpacity > 0.01) {
        if (dormantTimer !== null) {
          window.clearTimeout(dormantTimer);
          dormantTimer = null;
        }
        setSceneDormant(false);
      } else if (dormantTimer === null) {
        dormantTimer = window.setTimeout(() => {
          dormantTimer = null;
          if (rig.sceneOpacity <= 0.01) setSceneDormant(true);
        }, 180);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const unsub = subscribeExperience((s) => {
      setEntered(s.entered);
    });

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("scroll", onScroll);
      if (dormantTimer !== null) window.clearTimeout(dormantTimer);
      unsub();
    };
  }, []);

  if (!mounted || !webglSupported || reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[2] pointer-events-none select-none"
    >
      <Canvas
        dpr={dpr}
        frameloop={tabHidden || sceneDormant ? "never" : "always"}
        camera={{ position: [0, 0.35, 10], fov: 30, near: 0.1, far: 100 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.NeutralToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <SceneLighting />
        <ParcelRig />
        <BeatEffects />

        {entered && flipFlops < 3 && (
          <PerformanceMonitor
            onIncline={() => {
              setFlipFlops((f) => f + 1);
              setDpr((prev) => Math.min(maxDpr, +(prev + 0.25).toFixed(2)));
            }}
            onDecline={() => {
              setFlipFlops((f) => f + 1);
              setDpr((prev) => Math.max(minDpr, +(prev - 0.25).toFixed(2)));
            }}
          />
        )}
      </Canvas>
    </div>
  );
}
