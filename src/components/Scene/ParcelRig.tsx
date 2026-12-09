"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CATEGORY_COLOURWAYS } from "@/config/categories";
import {
  getExperienceState,
  setActiveCategory,
  setSceneReady,
  subscribeExperience,
} from "@/lib/categoryStore";
import {
  createBrushedRoughnessTexture,
  createKraftCardboardAlbedoTexture,
  createKraftPaperBumpTexture,
  createSoftShadowTexture,
  paintCategoryLabelTexture,
} from "@/lib/parcelTexture";
import { rig } from "@/lib/rig";
import { scrollState } from "@/lib/scrollState";

function createLabelWallGeometry(
  w: number,
  h: number,
  d: number,
  r: number
): THREE.BufferGeometry {
  const halfW = w / 2;
  const halfD = d / 2;
  const cr = Math.min(r, halfW * 0.45, halfD * 0.45);
  const segsPerCorner = 6;

  const pts: { x: number; z: number }[] = [];
  pts.push({ x: 0, z: -halfD });

  const corners = [
    { cx: -halfW + cr, cz: -halfD + cr, start: -Math.PI / 2, end: -Math.PI },
    { cx: -halfW + cr, cz: halfD - cr, start: Math.PI, end: Math.PI / 2 },
    { cx: halfW - cr, cz: halfD - cr, start: Math.PI / 2, end: 0 },
    { cx: halfW - cr, cz: -halfD + cr, start: 0, end: -Math.PI / 2 },
  ];

  for (const c of corners) {
    for (let i = 0; i <= segsPerCorner; i++) {
      const a = THREE.MathUtils.lerp(c.start, c.end, i / segsPerCorner);
      pts.push({
        x: c.cx + Math.cos(a) * cr,
        z: c.cz + Math.sin(a) * cr,
      });
    }
  }
  pts.push({ x: 0, z: -halfD });

  const arcLengths: number[] = [0];
  let totalLen = 0;
  for (let i = 1; i < pts.length; i++) {
    totalLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
    arcLengths.push(totalLen);
  }

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const yBottom = -h / 2;
  const yTop = h / 2;

  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const next = pts[Math.min(pts.length - 1, i + 1)];
    const prev = pts[Math.max(0, i - 1)];
    const tx = next.x - prev.x;
    const tz = next.z - prev.z;
    const len = Math.hypot(tx, tz) || 1;
    const nx = -tz / len;
    const nz = tx / len;
    const u = arcLengths[i] / totalLen;

    positions.push(p.x, yBottom, p.z);
    normals.push(nx, 0, nz);
    uvs.push(u, 0);

    positions.push(p.x, yTop, p.z);
    normals.push(nx, 0, nz);
    uvs.push(u, 1);
  }

  for (let i = 0; i < pts.length - 1; i++) {
    const a = i * 2;
    const b = i * 2 + 1;
    const c = (i + 1) * 2;
    const dIdx = (i + 1) * 2 + 1;
    indices.push(a, c, b);
    indices.push(b, c, dIdx);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Category-accurate 3D product arrangements nestled inside the tissue-lined open parcel.
 */
function PackedCategoryItems({
  categoryId,
}: {
  categoryId: string;
}) {
  switch (categoryId) {
    case "fashion":
      // Folded clothes stack + companion sneaker + sunglasses accessory
      return (
        <group position={[0, 0.24, 0]}>
          {/* Folded denim jeans base */}
          <mesh position={[-0.2, 0.04, 0.05]} rotation={[0, 0.08, 0]}>
            <boxGeometry args={[0.52, 0.12, 0.42]} />
            <meshStandardMaterial color="#17191c" roughness={0.85} />
          </mesh>
          {/* Folded coral knit sweater */}
          <mesh position={[-0.18, 0.15, 0.03]} rotation={[0, -0.05, 0.02]}>
            <boxGeometry args={[0.48, 0.11, 0.38]} />
            <meshStandardMaterial color="#ff4832" roughness={0.88} />
          </mesh>
          {/* Folded cream tee on top */}
          <mesh position={[-0.17, 0.25, 0.02]} rotation={[0, 0.06, 0]}>
            <boxGeometry args={[0.42, 0.08, 0.34]} />
            <meshStandardMaterial color="#faf8f4" roughness={0.85} />
          </mesh>
          {/* Companion shoe & folded scarf/sunglasses */}
          <mesh position={[0.28, 0.09, 0.08]} rotation={[0.04, -0.25, 0]}>
            <boxGeometry args={[0.32, 0.14, 0.18]} />
            <meshStandardMaterial color="#ffffff" roughness={0.45} />
          </mesh>
          <mesh position={[0.28, 0.02, 0.08]} rotation={[0.04, -0.25, 0]}>
            <boxGeometry args={[0.33, 0.04, 0.19]} />
            <meshStandardMaterial color="#ff4832" roughness={0.6} />
          </mesh>
          {/* Sunglasses frame */}
          <mesh position={[0.26, 0.2, -0.14]} rotation={[0.2, 0.2, 0]}>
            <boxGeometry args={[0.28, 0.06, 0.09]} />
            <meshStandardMaterial color="#17191c" roughness={0.25} metalness={0.2} />
          </mesh>
        </group>
      );

    case "footwear":
      // Pair of crisp white court sneakers with coral soles inside tissue paper
      return (
        <group position={[0, 0.24, 0]}>
          {/* Left sneaker */}
          <group position={[-0.22, 0.08, 0.02]} rotation={[0.06, 0.22, 0]}>
            <mesh position={[0, -0.04, 0]}>
              <boxGeometry args={[0.22, 0.06, 0.56]} />
              <meshStandardMaterial color="#ff4832" roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.06, -0.02]}>
              <boxGeometry args={[0.2, 0.15, 0.48]} />
              <meshStandardMaterial color="#ffffff" roughness={0.42} />
            </mesh>
            <mesh position={[0, 0.14, 0.12]}>
              <boxGeometry args={[0.18, 0.08, 0.22]} />
              <meshStandardMaterial color="#e3e6eb" roughness={0.5} />
            </mesh>
          </group>
          {/* Right sneaker */}
          <group position={[0.2, 0.09, -0.02]} rotation={[-0.04, -0.18, 0.05]}>
            <mesh position={[0, -0.04, 0]}>
              <boxGeometry args={[0.22, 0.06, 0.56]} />
              <meshStandardMaterial color="#ff4832" roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.06, -0.02]}>
              <boxGeometry args={[0.2, 0.15, 0.48]} />
              <meshStandardMaterial color="#ffffff" roughness={0.42} />
            </mesh>
            <mesh position={[0, 0.14, 0.12]}>
              <boxGeometry args={[0.18, 0.08, 0.22]} />
              <meshStandardMaterial color="#17191c" roughness={0.45} />
            </mesh>
          </group>
        </group>
      );

    case "electronics":
      // Smartphone + wireless earbuds case + compact mechanical keyboard
      return (
        <group position={[0, 0.24, 0]}>
          {/* Compact mechanical keyboard */}
          <mesh position={[-0.14, 0.06, 0.08]} rotation={[0.12, 0.1, 0]}>
            <boxGeometry args={[0.58, 0.07, 0.28]} />
            <meshStandardMaterial color="#17191c" roughness={0.4} metalness={0.2} />
          </mesh>
          <mesh position={[-0.14, 0.11, 0.08]} rotation={[0.12, 0.1, 0]}>
            <boxGeometry args={[0.52, 0.03, 0.22]} />
            <meshStandardMaterial color="#faf9f6" roughness={0.5} />
          </mesh>
          {/* Smartphone */}
          <mesh position={[0.3, 0.12, -0.04]} rotation={[-0.25, -0.2, 0.08]}>
            <boxGeometry args={[0.22, 0.42, 0.04]} />
            <meshStandardMaterial color="#17191c" roughness={0.25} metalness={0.6} />
          </mesh>
          <mesh position={[0.3, 0.12, -0.015]} rotation={[-0.25, -0.2, 0.08]}>
            <boxGeometry args={[0.19, 0.36, 0.01]} />
            <meshStandardMaterial color="#ff4832" roughness={0.2} />
          </mesh>
          {/* Earbuds case */}
          <mesh position={[0.06, 0.12, -0.18]}>
            <boxGeometry args={[0.16, 0.16, 0.1]} />
            <meshStandardMaterial color="#ffffff" roughness={0.25} />
          </mesh>
        </group>
      );

    case "home":
      // Matte gooseneck pour kettle + warm coral desk lamp + ceramic mug
      return (
        <group position={[0, 0.22, 0]}>
          {/* Pour-over kettle body */}
          <mesh position={[-0.18, 0.14, 0.04]}>
            <cylinderGeometry args={[0.14, 0.18, 0.28, 20]} />
            <meshStandardMaterial color="#17191c" roughness={0.45} metalness={0.35} />
          </mesh>
          {/* Kettle spout */}
          <mesh position={[-0.36, 0.16, 0.04]} rotation={[0, 0, 0.55]}>
            <cylinderGeometry args={[0.02, 0.025, 0.22, 12]} />
            <meshStandardMaterial color="#ff4832" roughness={0.35} />
          </mesh>
          {/* Desk lamp shade */}
          <mesh position={[0.24, 0.22, -0.04]} rotation={[0.15, 0, -0.1]}>
            <cylinderGeometry args={[0.09, 0.18, 0.2, 20]} />
            <meshStandardMaterial color="#ff4832" roughness={0.45} />
          </mesh>
          <mesh position={[0.24, 0.06, -0.04]}>
            <cylinderGeometry args={[0.025, 0.025, 0.22, 12]} />
            <meshStandardMaterial color="#929da7" roughness={0.35} metalness={0.7} />
          </mesh>
          {/* Ceramic mug */}
          <mesh position={[0.04, 0.08, 0.18]}>
            <cylinderGeometry args={[0.09, 0.085, 0.16, 18]} />
            <meshStandardMaterial color="#faf9f6" roughness={0.3} />
          </mesh>
        </group>
      );

    case "books":
      // Stack of crisp textbooks + spiral notebook + calculator
      return (
        <group position={[0, 0.22, 0]}>
          <mesh position={[-0.12, 0.04, 0.04]} rotation={[0, 0.08, 0]}>
            <boxGeometry args={[0.54, 0.09, 0.4]} />
            <meshStandardMaterial color="#17191c" roughness={0.65} />
          </mesh>
          <mesh position={[-0.1, 0.13, 0.02]} rotation={[0, -0.1, 0]}>
            <boxGeometry args={[0.5, 0.08, 0.36]} />
            <meshStandardMaterial color="#ff4832" roughness={0.65} />
          </mesh>
          <mesh position={[-0.08, 0.21, 0]} rotation={[0, 0.14, 0]}>
            <boxGeometry args={[0.46, 0.07, 0.34]} />
            <meshStandardMaterial color="#faf9f6" roughness={0.6} />
          </mesh>
          {/* Scientific calculator */}
          <mesh position={[0.32, 0.1, 0.04]} rotation={[-0.25, -0.18, 0]}>
            <boxGeometry args={[0.22, 0.32, 0.04]} />
            <meshStandardMaterial color="#929da7" roughness={0.45} metalness={0.2} />
          </mesh>
        </group>
      );

    case "kids":
    default:
      // Kids & Baby: wooden toy blocks + plush teddy + Montessori stacking rings
      return (
        <group position={[0, 0.22, 0]}>
          {/* Montessori stacking rings */}
          <mesh position={[-0.28, 0.04, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.12, 0.036, 12, 24]} />
            <meshStandardMaterial color="#17191c" roughness={0.5} />
          </mesh>
          <mesh position={[-0.28, 0.1, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.095, 0.032, 12, 24]} />
            <meshStandardMaterial color="#ff4832" roughness={0.5} />
          </mesh>
          <mesh position={[-0.28, 0.16, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.07, 0.028, 12, 24]} />
            <meshStandardMaterial color="#929da7" roughness={0.5} />
          </mesh>
          {/* Plush teddy bear */}
          <group position={[0.04, 0.14, -0.04]} rotation={[0.12, -0.2, 0]}>
            <mesh position={[0, -0.02, 0]}>
              <sphereGeometry args={[0.14, 16, 16]} />
              <meshStandardMaterial color="#c8995e" roughness={0.92} />
            </mesh>
            <mesh position={[0, 0.14, 0.02]}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial color="#c8995e" roughness={0.92} />
            </mesh>
            <mesh position={[-0.08, 0.23, 0.02]}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshStandardMaterial color="#b27e42" roughness={0.9} />
            </mesh>
            <mesh position={[0.08, 0.23, 0.02]}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshStandardMaterial color="#b27e42" roughness={0.9} />
            </mesh>
          </group>
          {/* Wooden building blocks */}
          <mesh position={[0.32, 0.08, 0.12]} rotation={[0, 0.2, 0]}>
            <boxGeometry args={[0.15, 0.15, 0.15]} />
            <meshStandardMaterial color="#ff4832" roughness={0.6} />
          </mesh>
          <mesh position={[0.32, 0.21, 0.12]} rotation={[0, -0.15, 0]}>
            <coneGeometry args={[0.1, 0.15, 4]} />
            <meshStandardMaterial color="#929da7" roughness={0.6} />
          </mesh>
        </group>
      );
  }
}

/**
 * Clean, modern corrugated kraft RSC parcel box with:
 * - Hollow tissue-lined interior holding real category-specific 3D items
 * - Hinged folding top flaps that open smoothly during Hero/Categories and fold shut for Read/Reserve
 * - Minimal Nearo branding + crisp undistorted shipping sticker
 * - Disappears cleanly once the user reaches #how-it-works
 */
export function ParcelRig() {
  const { camera } = useThree();
  const rootGroupRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const sealMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const labelMatsRef = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]);
  const frontFlapRefs = useRef<(THREE.Group | null)[]>([]);
  const backFlapRefs = useRef<(THREE.Group | null)[]>([]);
  const leftFlapRefs = useRef<(THREE.Group | null)[]>([]);
  const rightFlapRefs = useRef<(THREE.Group | null)[]>([]);
  const topTapeRefs = useRef<(THREE.Mesh | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState<number>(
    getExperienceState().activeCategoryIndex
  );
  const [labelTextures, setLabelTextures] = useState<THREE.CanvasTexture[]>([]);
  const lastRangeIndexRef = useRef<number>(-1);
  const enteredSmartMatchRef = useRef<boolean>(false);

  useEffect(() => {
    return subscribeExperience((s) => {
      setActiveIndex(s.activeCategoryIndex);
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isMobile = scrollState.viewportWidth < 768;
    const painted: THREE.CanvasTexture[] = [];
    let idx = 0;
    let raf = 0;

    const paintNext = () => {
      if (idx >= CATEGORY_COLOURWAYS.length) {
        setLabelTextures(painted);
        setSceneReady(true);
        return;
      }
      painted.push(paintCategoryLabelTexture(CATEGORY_COLOURWAYS[idx], isMobile));
      idx += 1;
      raf = requestAnimationFrame(paintNext);
    };

    raf = requestAnimationFrame(paintNext);
    return () => {
      cancelAnimationFrame(raf);
      for (const tex of painted) tex.dispose();
    };
  }, []);

  useEffect(() => {
    if (labelTextures.length === 0) return;
    for (const mat of labelMatsRef.current) {
      if (mat) mat.needsUpdate = true;
    }
  }, [labelTextures]);

  const {
    floorGeo,
    frontWallGeo,
    sideWallGeo,
    tissueLinerGeo,
    mainFlapGeo,
    sideFlapGeo,
    labelGeo,
    centerTapeTopGeo,
    sealTapeGeo,
    brushedRoughness,
    kraftAlbedo,
    kraftBump,
    shadowTex,
  } = useMemo(() => {
    const w = 1.26;
    const h = 0.88;
    const d = 0.86;
    const wall = 0.032;

    return {
      floorGeo: new RoundedBoxGeometry(w, wall, d, 2, 0.01),
      frontWallGeo: new RoundedBoxGeometry(w, h, wall, 2, 0.01),
      sideWallGeo: new RoundedBoxGeometry(wall, h, d - wall * 1.5, 2, 0.01),
      tissueLinerGeo: new THREE.BoxGeometry(w - wall * 2.2, 0.04, d - wall * 2.2),
      mainFlapGeo: new RoundedBoxGeometry(w - 0.01, 0.022, d * 0.485, 2, 0.006),
      sideFlapGeo: new RoundedBoxGeometry(0.28, 0.018, d - wall * 2.4, 2, 0.005),
      labelGeo: createLabelWallGeometry(w + 0.006, h - 0.04, d + 0.006, 0.018),
      centerTapeTopGeo: new THREE.BoxGeometry(w + 0.01, 0.006, 0.085),
      sealTapeGeo: new THREE.BoxGeometry(w + 0.014, 0.01, 0.11),
      brushedRoughness: createBrushedRoughnessTexture(),
      kraftAlbedo: createKraftCardboardAlbedoTexture(),
      kraftBump: createKraftPaperBumpTexture(),
      shadowTex: createSoftShadowTexture(),
    };
  }, []);

  const kraftMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: kraftAlbedo,
        color: "#ffffff",
        roughness: 0.78,
        metalness: 0.02,
        bumpMap: kraftBump,
        bumpScale: 0.007,
      }),
    [kraftAlbedo, kraftBump]
  );

  const tissueMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#f4efe6",
        roughness: 0.92,
        metalness: 0,
      }),
    []
  );

  const tapeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#17191c",
        roughness: 0.34,
        metalness: 0.08,
        transparent: true,
        opacity: 0.88,
      }),
    []
  );

  const targetPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, rawDt) => {
    const dt = Math.min(0.05, rawDt);
    const group = rootGroupRef.current;
    if (!group) return;

    const visOpacity = rig.sceneOpacity;
    group.visible = visOpacity > 0.01;
    if (!group.visible) return;

    if (rig.range > 0.02 && rig.range < 0.98) {
      const idx = Math.min(
        CATEGORY_COLOURWAYS.length - 1,
        Math.floor(rig.range * CATEGORY_COLOURWAYS.length)
      );
      if (idx !== lastRangeIndexRef.current) {
        lastRangeIndexRef.current = idx;
        setActiveCategory(idx);
      }
    } else {
      lastRangeIndexRef.current = -1;
    }

    // In Section 05 (Smart Match), ensure the 3D parcel matches the Footwear (White Sneakers UK 8) example
    if (rig.spot > 0.05) {
      if (!enteredSmartMatchRef.current) {
        enteredSmartMatchRef.current = true;
        setActiveCategory(1); // Footwear: White Court Sneakers · UK 8
      }
    } else {
      enteredSmartMatchRef.current = false;
    }

    const persp = camera as THREE.PerspectiveCamera;
    const dist = persp.position.z;
    const vFov = THREE.MathUtils.degToRad(persp.fov);
    const visibleH = 2 * Math.tan(vFov / 2) * dist;
    const aspect =
      scrollState.viewportWidth / Math.max(1, scrollState.viewportHeight);
    const visibleW = visibleH * aspect;

    const parallaxX = rig.pointerX * 0.15;
    const parallaxY = rig.pointerY * 0.08;
    const parallaxRotY = rig.pointerX * 0.25;
    const parallaxRotX = -rig.pointerY * 0.08;

    const velLeanZ = THREE.MathUtils.clamp(-rig.velocity * 0.004, -0.14, 0.14);
    const velLeanX = THREE.MathUtils.clamp(rig.velocity * 0.002, -0.1, 0.1);

    targetPos.set(
      rig.can.x * visibleW + parallaxX,
      rig.can.y * visibleH + parallaxY,
      0
    );

    const damp = 1 - Math.exp(-7 * dt);
    group.position.lerp(targetPos, damp);

    const worldScale = rig.can.s * (visibleH * 0.36) * (0.85 + 0.15 * visOpacity);
    group.scale.x = THREE.MathUtils.lerp(group.scale.x, worldScale, damp);
    group.scale.y = THREE.MathUtils.lerp(group.scale.y, worldScale, damp);
    group.scale.z = THREE.MathUtils.lerp(group.scale.z, worldScale, damp);

    // Tilt slightly higher when open so packed products are clearly visible inside the box
    const openAmount = THREE.MathUtils.clamp(
      (1 - rig.read) * (1 - rig.reserve) * (1 - rig.handover * 0.6),
      0,
      1
    );
    const openTilt = openAmount * 0.16;

    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      rig.can.rx + openTilt + parallaxRotX + velLeanX,
      damp
    );
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      rig.can.ry + parallaxRotY,
      damp
    );
    group.rotation.z = THREE.MathUtils.lerp(
      group.rotation.z,
      rig.can.rz + velLeanZ,
      damp
    );

    // Animate hinged top flaps open during hero/categories, closed during read/reserve
    const activeFront = frontFlapRefs.current[activeIndex];
    const activeBack = backFlapRefs.current[activeIndex];
    const activeLeft = leftFlapRefs.current[activeIndex];
    const activeRight = rightFlapRefs.current[activeIndex];
    const activeTape = topTapeRefs.current[activeIndex];

    const targetFlapRad = openAmount * 1.95; // opens outward cleanly (~112 deg)
    const targetSideRad = openAmount * 1.45;
    if (activeFront) {
      activeFront.rotation.x = THREE.MathUtils.lerp(
        activeFront.rotation.x,
        targetFlapRad,
        damp
      );
    }
    if (activeBack) {
      activeBack.rotation.x = THREE.MathUtils.lerp(
        activeBack.rotation.x,
        -targetFlapRad,
        damp
      );
    }
    if (activeLeft) {
      activeLeft.rotation.z = THREE.MathUtils.lerp(
        activeLeft.rotation.z,
        targetSideRad,
        damp
      );
    }
    if (activeRight) {
      activeRight.rotation.z = THREE.MathUtils.lerp(
        activeRight.rotation.z,
        -targetSideRad,
        damp
      );
    }
    if (activeTape) {
      activeTape.visible = openAmount < 0.15;
    }

    kraftMaterial.opacity = visOpacity;
    kraftMaterial.transparent = visOpacity < 0.99;
    tissueMaterial.opacity = visOpacity;
    tissueMaterial.transparent = visOpacity < 0.99;
    tapeMaterial.opacity = 0.88 * visOpacity;
    const activeLabelMat = labelMatsRef.current[activeIndex];
    if (activeLabelMat) {
      activeLabelMat.opacity = visOpacity;
      activeLabelMat.transparent = visOpacity < 0.99;
    }

    if (sealMatRef.current) {
      sealMatRef.current.opacity = rig.reserve * visOpacity;
    }

    if (shadowRef.current) {
      const shadowMat = shadowRef.current.material as THREE.MeshBasicMaterial;
      shadowMat.opacity = THREE.MathUtils.clamp(
        0.5 * visOpacity * (1 - rig.dive * 0.75) * (1 - rig.read * 0.4),
        0,
        0.5
      );
    }
  });

  return (
    <group ref={rootGroupRef}>
      {CATEGORY_COLOURWAYS.map((category, idx) => {
        const isVisible = idx === activeIndex;
        const mapTex = labelTextures[idx] ?? null;

        return (
          <group key={category.id} visible={isVisible}>
            {/* 1. labelWall: clean kraft body + minimal Nearo branding + crisp shipping sticker */}
            <mesh geometry={labelGeo} position={[0, 0, 0]}>
              <meshPhysicalMaterial
                ref={(el) => {
                  labelMatsRef.current[idx] = el;
                }}
                map={mapTex}
                color="#ffffff"
                metalness={0.04}
                roughness={0.58}
                roughnessMap={brushedRoughness}
                clearcoat={0.22}
                clearcoatRoughness={0.25}
              />
            </mesh>

            {/* 2. Hollow kraft carton walls & tissue-lined interior */}
            <mesh geometry={floorGeo} material={kraftMaterial} position={[0, -0.425, 0]} />
            <mesh geometry={frontWallGeo} material={kraftMaterial} position={[0, 0, 0.414]} />
            <mesh geometry={frontWallGeo} material={kraftMaterial} position={[0, 0, -0.414]} />
            <mesh geometry={sideWallGeo} material={kraftMaterial} position={[-0.614, 0, 0]} />
            <mesh geometry={sideWallGeo} material={kraftMaterial} position={[0.614, 0, 0]} />
            <mesh geometry={tissueLinerGeo} material={tissueMaterial} position={[0, 0.16, 0]} />

            {/* 3. Category-accurate 3D products packed naturally inside */}
            <PackedCategoryItems categoryId={category.id} />

            {/* 4. Hinged folding kraft flaps */}
            <group
              ref={(el) => {
                frontFlapRefs.current[idx] = el;
              }}
              position={[0, 0.44, 0.414]}
            >
              <mesh
                geometry={mainFlapGeo}
                material={kraftMaterial}
                position={[0, 0, -0.205]}
              />
            </group>

            <group
              ref={(el) => {
                backFlapRefs.current[idx] = el;
              }}
              position={[0, 0.44, -0.414]}
            >
              <mesh
                geometry={mainFlapGeo}
                material={kraftMaterial}
                position={[0, 0, 0.205]}
              />
            </group>

            <group
              ref={(el) => {
                leftFlapRefs.current[idx] = el;
              }}
              position={[-0.614, 0.435, 0]}
            >
              <mesh
                geometry={sideFlapGeo}
                material={kraftMaterial}
                position={[0.14, 0, 0]}
              />
            </group>

            <group
              ref={(el) => {
                rightFlapRefs.current[idx] = el;
              }}
              position={[0.614, 0.435, 0]}
            >
              <mesh
                geometry={sideFlapGeo}
                material={kraftMaterial}
                position={[-0.14, 0, 0]}
              />
            </group>

            {/* Top tape strip visible when closed */}
            <mesh
              ref={(el) => {
                topTapeRefs.current[idx] = el;
              }}
              geometry={centerTapeTopGeo}
              material={tapeMaterial}
              position={[0, 0.456, 0]}
              visible={false}
            />
          </group>
        );
      })}

      {/* Coral reserve tape seal when rig.reserve > 0 */}
      <mesh geometry={sealTapeGeo} position={[0, 0.46, 0]}>
        <meshStandardMaterial
          ref={sealMatRef}
          color="#ff4832"
          transparent
          opacity={0}
          roughness={0.35}
          metalness={0.05}
        />
      </mesh>

      {/* Soft contact shadow plane directly beneath carton */}
      <mesh
        ref={shadowRef}
        position={[0, -0.54, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[1.85, 1.32, 1]}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={shadowTex}
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
