"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { rig } from "@/lib/rig";

/**
 * Scene lighting rig:
 * - ambient 0.5
 * - warm key directional at (4, 6, 6), intensity 1.6
 * - cool fill directional at (-6, 2, 3), intensity 0.95
 * - two accent-coloured rim lights OFF (0) until rig.read ramps in
 * - drei <Environment resolution={512}> built from Lightformers
 */
export function SceneLighting() {
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyRef = useRef<THREE.DirectionalLight>(null);
  const fillRef = useRef<THREE.DirectionalLight>(null);
  const rimTealRef = useRef<THREE.SpotLight>(null);
  const rimCoralRef = useRef<THREE.SpotLight>(null);

  useFrame(() => {
    const r = rig.read;
    // Keep studio lighting crisp during the Trust & Safety 3D packing loop while adding subtle rim highlights
    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(0.5, 0.45, r);
    }
    if (keyRef.current) {
      keyRef.current.intensity = THREE.MathUtils.lerp(1.6, 1.45, r);
    }
    if (fillRef.current) {
      fillRef.current.intensity = THREE.MathUtils.lerp(0.95, 0.8, r);
    }
    if (rimTealRef.current) {
      rimTealRef.current.intensity = r * 5;
    }
    if (rimCoralRef.current) {
      rimCoralRef.current.intensity = r * 4;
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.5} />
      <directionalLight
        ref={keyRef}
        position={[4, 6, 6]}
        intensity={1.6}
        color="#fff4e6"
      />
      <directionalLight
        ref={fillRef}
        position={[-6, 2, 3]}
        intensity={0.95}
        color="#dbeafe"
      />

      {/* Two accent-coloured rim lights: OFF until rig.read > 0 */}
      <spotLight
        ref={rimTealRef}
        position={[-3.2, 1.8, -3.5]}
        angle={0.6}
        penumbra={0.8}
        intensity={0}
        color="#929da7"
      />
      <spotLight
        ref={rimCoralRef}
        position={[3.4, -0.8, -3.5]}
        angle={0.6}
        penumbra={0.8}
        intensity={0}
        color="#ff4832"
      />

      <Environment resolution={512} frames={1}>
        {/* Top softbox */}
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#fffaf0"
          scale={[6, 3, 1]}
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        {/* Tall left & right strips */}
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#e0f2fe"
          scale={[1.2, 6, 1]}
          position={[-5.5, 0, 1]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#fef3c7"
          scale={[1.2, 6, 1]}
          position={[5.5, 0, 1]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        {/* Warm front panel */}
        <Lightformer
          form="rect"
          intensity={0.85}
          color="#fff1e6"
          scale={[4, 3, 1]}
          position={[0, 1, 6]}
          rotation={[0, Math.PI, 0]}
        />
        {/* Warm floor bounce */}
        <Lightformer
          form="rect"
          intensity={0.75}
          color="#fde68a"
          scale={[7, 7, 1]}
          position={[0, -4.5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
        {/* Ring light */}
        <Lightformer
          form="ring"
          intensity={1.1}
          color="#ffffff"
          scale={3.5}
          position={[0, 2.5, 4]}
          rotation={[0.3, 0, 0]}
        />
        {/* Thin strips BEHIND parcel for crisp hardware edge highlights */}
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#ffffff"
          scale={[0.35, 5.5, 1]}
          position={[-2.2, 0.5, -5]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#ff4832"
          scale={[0.35, 5.5, 1]}
          position={[2.2, 0.5, -5]}
        />
      </Environment>
    </>
  );
}
