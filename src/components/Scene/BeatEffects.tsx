"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { createPhoneScreenTexture } from "@/lib/parcelTexture";
import { rig } from "@/lib/rig";
import { scrollState } from "@/lib/scrollState";

/**
 * Lightweight 3D beat overlays driven purely by `rig` progress values:
 * - Concentric 5 km radar rings (rig.radar)
 * - Procedural Bengaluru Map shader sheet (rig.dive / rig.deep)
 * - Instanced buyer pins & orbiting category tokens (rig.deep / rig.burst / rig.orbit)
 * - Reservation timer ring (rig.reserve)
 * - 3D Phone slab + ballistic handover arc (rig.phone / rig.handover)
 * Zero per-frame heap allocations.
 */
export function BeatEffects() {
  const { camera } = useThree();
  const radarGroupRef = useRef<THREE.Group>(null);
  const burstRef = useRef<THREE.InstancedMesh>(null);
  const reserveRingRef = useRef<THREE.Mesh>(null);
  const phoneGroupRef = useRef<THREE.Group>(null);
  const arcMeshRef = useRef<THREE.Mesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const isPhone =
    typeof window !== "undefined" ? scrollState.viewportWidth < 768 : false;
  const burstCount = isPhone ? 18 : 36;

  // Clean handover arc arching HIGH OVER the parcel top to the phone screen (never crossing the label)
  const arcGeometry = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.5, 0.32, 0.1),
      new THREE.Vector3(0.0, 0.92, 0.35),
      new THREE.Vector3(0.5, 0.28, 0.1)
    );
    return new THREE.TubeGeometry(curve, 48, 0.018, 12, false);
  }, []);

  const arcMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uProgress;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float visible = step(vUv.x, uProgress);
          float dash = step(0.42, fract(vUv.x * 16.0 - uTime * 2.2));
          float alpha = visible * dash * smoothstep(0.0, 0.12, uProgress);
          vec3 col = mix(vec3(1.0, 0.28, 0.20), vec3(0.57, 0.62, 0.65), vUv.x);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
  }, []);

  const phoneGeo = useMemo(() => new THREE.BoxGeometry(1.15, 2.25, 0.1), []);
  const phoneScreenTex = useMemo(
    () => (typeof document !== "undefined" ? createPhoneScreenTexture() : null),
    []
  );

  useEffect(() => {
    return () => {
      arcGeometry.dispose();
      arcMaterial.dispose();
      phoneGeo.dispose();
      phoneScreenTex?.dispose();
    };
  }, [arcGeometry, arcMaterial, phoneGeo, phoneScreenTex]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const vis = rig.sceneOpacity > 0.01 ? rig.sceneOpacity : 0;
    const radar = rig.radar * vis;
    const burst = rig.burst * vis;
    const orbit = rig.orbit * vis;
    const reserve = rig.reserve * vis;
    const phone = rig.phone * vis;
    const handover = rig.handover * vis;

    const persp = camera as THREE.PerspectiveCamera;
    const dist = persp.position.z;
    const vFov = THREE.MathUtils.degToRad(persp.fov);
    const visibleH = 2 * Math.tan(vFov / 2) * dist;
    const aspect =
      scrollState.viewportWidth / Math.max(1, scrollState.viewportHeight);
    const visibleW = visibleH * aspect;

    const parcelX = rig.can.x * visibleW;
    const parcelY = rig.can.y * visibleH;
    const isDesktop = scrollState.viewportWidth >= 1024;

    // 1. Concentric 5 km radar rings centered behind parcel
    if (radarGroupRef.current) {
      radarGroupRef.current.visible = radar > 0.01;
      if (radarGroupRef.current.visible) {
        radarGroupRef.current.position.set(parcelX, parcelY, -0.8);
        const children = radarGroupRef.current.children;
        for (let i = 0; i < children.length; i++) {
          const ring = children[i] as THREE.Mesh;
          const phase = ((t * 0.45 + i * 0.33) % 1) * (0.6 + radar * 1.4);
          ring.scale.setScalar(0.8 + phase * 1.9);
          const mat = ring.material as THREE.MeshBasicMaterial;
          mat.opacity = radar * (1 - phase * 0.5) * 0.55;
        }
      }
    }

    // 2. Smart Match burst + Orbit tokens centered around parcelX / parcelY
    const stormAmount = Math.max(burst, orbit);
    if (burstRef.current) {
      burstRef.current.visible = stormAmount > 0.01;
      if (burstRef.current.visible) {
        const wind = 1 + Math.min(2.6, Math.abs(rig.velocity) / 45);
        for (let i = 0; i < burstCount; i++) {
          const a = (i / burstCount) * Math.PI * 2 + t * 0.35 * wind;
          const r = 1.0 + (i % 4) * 0.42 * (0.4 + stormAmount * 0.8);
          const yOff = Math.sin(t * 1.4 + i) * 0.5;
          dummy.position.set(
            parcelX + Math.cos(a) * r,
            parcelY + yOff,
            Math.sin(a) * r * 0.55
          );
          dummy.rotation.set(t + i, t * 0.7 + i, 0);
          dummy.scale.setScalar(stormAmount * 0.08);
          dummy.updateMatrix();
          burstRef.current.setMatrixAt(i, dummy.matrix);
        }
        burstRef.current.instanceMatrix.needsUpdate = true;
      }
    }

    // 5. Tight reservation lock ring around parcel (never intrudes on left card)
    if (reserveRingRef.current) {
      reserveRingRef.current.visible = reserve > 0.02;
      if (reserveRingRef.current.visible) {
        reserveRingRef.current.position.set(parcelX, parcelY, -0.35);
        reserveRingRef.current.rotation.z = -t * 0.6;
        const baseScale = isDesktop ? 0.78 : 0.58;
        reserveRingRef.current.scale.setScalar(baseScale + (1 - reserve) * 0.22);
        const mat = reserveRingRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = reserve * 0.65;
      }
    }

    // 6. 3D Phone positioned cleanly beside the parcel (mobile-tuned only below 768px)
    const phoneX = isDesktop
      ? 0.35 * visibleW
      : isPhone
      ? 0.16 * visibleW
      : 0.22 * visibleW;
    const phoneY =
      parcelY +
      rig.phoneY * (isPhone ? 0.85 : 1.2) -
      (1 - phone) * (isPhone ? 0.75 : 1.1);

    if (phoneGroupRef.current) {
      phoneGroupRef.current.visible = phone > 0.01;
      if (phoneGroupRef.current.visible) {
        phoneGroupRef.current.position.set(phoneX, phoneY, 0.15);
        phoneGroupRef.current.rotation.y = -0.2 + rig.pointerX * 0.08;
        phoneGroupRef.current.scale.setScalar(
          isDesktop ? 0.88 : isPhone ? 0.48 : 0.58
        );
      }
    }

    // 7. Ballistic handover arc bridges parcel top -> 3D phone top
    if (arcMeshRef.current) {
      arcMeshRef.current.visible = handover > 0.01;
      if (arcMeshRef.current.visible) {
        const midX = (parcelX + phoneX) * 0.5;
        const midY = (parcelY + phoneY) * 0.5;
        const span = Math.max(0.55, Math.abs(phoneX - parcelX));
        arcMeshRef.current.position.set(midX, midY, 0.15);
        arcMeshRef.current.scale.set(span, 1, 1);
      }
      arcMaterial.uniforms.uProgress.value = handover;
      arcMaterial.uniforms.uTime.value = t;
    }
  });

  return (
    <group>
      {/* Radar rings */}
      <group ref={radarGroupRef} visible={false} position={[0, 0, -0.8]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i}>
            <ringGeometry args={[0.92, 0.96, 64]} />
            <meshBasicMaterial
              color="#ff4832"
              transparent
              opacity={0}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>

      {/* Smart Match burst / orbit tokens */}
      <instancedMesh
        ref={burstRef}
        args={[undefined, undefined, burstCount]}
        visible={false}
      >
        <boxGeometry args={[1, 1.15, 0.7]} />
        <meshStandardMaterial color="#ff4832" roughness={0.3} metalness={0.2} />
      </instancedMesh>

      {/* Reservation timer ring (thin subtle line) */}
      <mesh ref={reserveRingRef} visible={false} position={[0, 0, -0.35]}>
        <ringGeometry args={[1.07, 1.095, 64]} />
        <meshBasicMaterial
          color="#ff4832"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 3D Phone slab */}
      <group ref={phoneGroupRef} visible={false}>
        <mesh geometry={phoneGeo}>
          <meshStandardMaterial
            color="#17191c"
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>
        <mesh position={[0, 0, 0.055]}>
          <planeGeometry args={[1.02, 2.08]} />
          <meshBasicMaterial map={phoneScreenTex} />
        </mesh>
      </group>

      {/* Ballistic handover arc */}
      <mesh
        ref={arcMeshRef}
        visible={false}
        geometry={arcGeometry}
        material={arcMaterial}
      />
    </group>
  );
}
