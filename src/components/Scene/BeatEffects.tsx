"use client";

import React, { useMemo, useRef } from "react";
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
  const mapMeshRef = useRef<THREE.Mesh>(null);
  const pinsRef = useRef<THREE.InstancedMesh>(null);
  const burstRef = useRef<THREE.InstancedMesh>(null);
  const reserveRingRef = useRef<THREE.Mesh>(null);
  const phoneGroupRef = useRef<THREE.Group>(null);
  const arcMeshRef = useRef<THREE.Mesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const isPhone =
    typeof window !== "undefined" ? scrollState.viewportWidth < 768 : false;
  const pinCount = isPhone ? 120 : 260;
  const burstCount = isPhone ? 18 : 36;

  // Deterministic pin coordinates on the Bengaluru map grid
  const pinData = useMemo(() => {
    const arr: { x: number; y: number; phase: number; color: THREE.Color }[] = [];
    for (let i = 0; i < pinCount; i++) {
      const angle = i * 2.39996; // golden angle
      const rad = 0.5 + Math.sqrt((i + 1) / pinCount) * 4.4;
      const isExact = i % 3 !== 0;
      arr.push({
        x: Math.cos(angle) * rad * 1.35,
        y: Math.sin(angle) * rad * 0.78,
        phase: (i * 0.37) % (Math.PI * 2),
        color: new THREE.Color(isExact ? "#FF4832" : "#929DA7"),
      });
    }
    return arr;
  }, [pinCount]);

  // Stylised Bengaluru procedural map shader material
  const mapMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uDive: { value: 0 },
        uDeep: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uDive;
        uniform float uDeep;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          p.x *= 1.5;

          // Subtle street grid + concentric ring roads
          vec2 grid = abs(fract(vUv * 18.0 - 0.5) - 0.5) / fwidth(vUv * 18.0);
          float gridLine = 1.0 - min(min(grid.x, grid.y), 1.0);

          float dist = length(p);
          float ring1 = smoothstep(0.015, 0.0, abs(dist - 0.35));
          float ring2 = smoothstep(0.015, 0.0, abs(dist - 0.72));
          float ring3 = smoothstep(0.018, 0.0, abs(dist - 1.08));

          float pulse = smoothstep(0.03, 0.0, abs(dist - fract(uTime * 0.25) * 1.25));

          vec3 baseCol = mix(vec3(0.09, 0.10, 0.11), vec3(0.06, 0.07, 0.08), uDeep);
          vec3 lineCol = vec3(1.0, 0.28, 0.20);

          float lines = gridLine * 0.18 + (ring1 + ring2) * 0.35 + ring3 * 0.65 + pulse * 0.45;
          vec3 col = baseCol + lineCol * lines;

          float edgeFade = smoothstep(1.45, 0.3, dist);
          float alpha = uDive * 0.84 * edgeFade;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
  }, []);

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

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const vis = rig.sceneOpacity > 0.01 ? rig.sceneOpacity : 0;
    const radar = rig.radar * vis;
    const dive = rig.dive * vis;
    const deep = rig.deep * vis;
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

    // 2. Stylised Bengaluru map sheet
    if (mapMeshRef.current) {
      mapMeshRef.current.visible = dive > 0.01;
      mapMaterial.uniforms.uTime.value = t + Math.abs(rig.velocity) * 0.01;
      mapMaterial.uniforms.uDive.value = dive;
      mapMaterial.uniforms.uDeep.value = deep;
    }

    // 3. Instanced map pins
    if (pinsRef.current) {
      pinsRef.current.visible = deep > 0.02;
      if (pinsRef.current.visible) {
        for (let i = 0; i < pinCount; i++) {
          const p = pinData[i];
          const pulse = 0.75 + Math.sin(t * 3 + p.phase) * 0.25;
          dummy.position.set(p.x, p.y, -1.6);
          dummy.scale.setScalar(deep * 0.055 * pulse);
          dummy.updateMatrix();
          pinsRef.current.setMatrixAt(i, dummy.matrix);
          pinsRef.current.setColorAt(i, p.color);
        }
        pinsRef.current.instanceMatrix.needsUpdate = true;
        if (pinsRef.current.instanceColor) {
          pinsRef.current.instanceColor.needsUpdate = true;
        }
      }
    }

    // 4. Smart Match burst + Orbit tokens centered around parcelX / parcelY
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

    // 6. 3D Phone positioned cleanly in the open right area beside the parcel
    const phoneX = isDesktop ? 0.35 * visibleW : 0.22 * visibleW;
    const phoneY = parcelY + rig.phoneY * 1.2 - (1 - phone) * 1.1;

    if (phoneGroupRef.current) {
      phoneGroupRef.current.visible = phone > 0.01;
      if (phoneGroupRef.current.visible) {
        phoneGroupRef.current.position.set(phoneX, phoneY, 0.15);
        phoneGroupRef.current.rotation.y = -0.2 + rig.pointerX * 0.08;
        phoneGroupRef.current.scale.setScalar(isDesktop ? 0.88 : 0.58);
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

      {/* Bengaluru map plane */}
      <mesh
        ref={mapMeshRef}
        visible={false}
        position={[0, 0, -1.8]}
        scale={[14, 9, 1]}
        material={mapMaterial}
      >
        <planeGeometry args={[1, 1]} />
      </mesh>

      {/* Map pins instanced mesh */}
      <instancedMesh
        ref={pinsRef}
        args={[undefined, undefined, pinCount]}
        visible={false}
      >
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial />
      </instancedMesh>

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
