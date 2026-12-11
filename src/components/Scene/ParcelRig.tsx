"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CATEGORY_COLOURWAYS } from "@/config/categories";
import {
  getExperienceState,
  setActiveCategory,
  setSceneReady,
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

function createSmartphoneUiTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 256, 512);

    ctx.fillStyle = "#17191c";
    ctx.beginPath();
    ctx.roundRect(88, 18, 80, 18, 9);
    ctx.fill();

    ctx.fillStyle = "#ff4832";
    ctx.beginPath();
    ctx.roundRect(24, 58, 208, 150, 20);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("NEARO · 5 KM", 42, 100);
    ctx.font = "600 18px monospace";
    ctx.fillText("LIKE NEW", 42, 134);

    ctx.fillStyle = "#929da7";
    ctx.beginPath();
    ctx.roundRect(24, 236, 176, 18, 9);
    ctx.fill();

    ctx.fillStyle = "#e3e6eb";
    ctx.beginPath();
    ctx.roundRect(24, 272, 132, 16, 8);
    ctx.fill();

    ctx.fillStyle = "#eef0f3";
    ctx.beginPath();
    ctx.roundRect(24, 318, 208, 118, 18);
    ctx.fill();

    ctx.fillStyle = "#17191c";
    ctx.beginPath();
    ctx.roundRect(24, 456, 208, 34, 17);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createJacketShapeGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.34, -0.36);
  shape.lineTo(0.34, -0.36);
  shape.lineTo(0.34, 0.04);
  shape.lineTo(0.47, -0.06);
  shape.lineTo(0.56, 0.12);
  shape.lineTo(0.36, 0.34);
  shape.lineTo(0.16, 0.40);
  shape.quadraticCurveTo(0, 0.32, -0.16, 0.40);
  shape.lineTo(-0.36, 0.34);
  shape.lineTo(-0.56, 0.12);
  shape.lineTo(-0.47, -0.06);
  shape.lineTo(-0.34, 0.04);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 4,
  });
  geo.center();
  return geo;
}

function createSneakerUpperGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.56, -0.10);
  s.lineTo(0.56, -0.10);
  s.quadraticCurveTo(0.62, -0.02, 0.56, 0.06);
  s.quadraticCurveTo(0.42, 0.12, 0.22, 0.14);
  s.lineTo(0.02, 0.30);
  s.quadraticCurveTo(-0.08, 0.33, -0.18, 0.24);
  s.quadraticCurveTo(-0.30, 0.16, -0.44, 0.28);
  s.quadraticCurveTo(-0.54, 0.28, -0.58, 0.10);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.035,
    bevelSegments: 5,
  });
  geo.center();
  return geo;
}

function createSneakerSoleGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.60, -0.045);
  s.lineTo(0.60, -0.045);
  s.quadraticCurveTo(0.63, 0.0, 0.59, 0.045);
  s.lineTo(-0.58, 0.045);
  s.quadraticCurveTo(-0.62, 0.0, -0.60, -0.045);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.29,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  geo.center();
  return geo;
}

function createKettleBodyGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, -0.34),
    new THREE.Vector2(0.32, -0.34),
    new THREE.Vector2(0.34, -0.28),
    new THREE.Vector2(0.24, 0.24),
    new THREE.Vector2(0.22, 0.28),
    new THREE.Vector2(0.0, 0.28),
  ];
  return new THREE.LatheGeometry(pts, 32);
}

function createKettleSpoutGeometry(): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.26, -0.18, 0),
    new THREE.Vector3(-0.46, -0.04, 0),
    new THREE.Vector3(-0.52, 0.22, 0),
    new THREE.Vector3(-0.60, 0.28, 0),
  ]);
  return new THREE.TubeGeometry(curve, 24, 0.036, 14, false);
}

function createKettleHandleGeometry(): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.23, 0.20, 0),
    new THREE.Vector3(0.45, 0.20, 0),
    new THREE.Vector3(0.47, -0.06, 0),
    new THREE.Vector3(0.29, -0.16, 0),
  ]);
  return new THREE.TubeGeometry(curve, 20, 0.032, 12, false);
}

function easeOutCubic(t: number): number {
  const clamped = THREE.MathUtils.clamp(t, 0, 1);
  return 1 - Math.pow(1 - clamped, 3);
}

function easeInOutCubic(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * Dual-mode 3D showcase:
 * - Sculpted 3D category products for Hero, Categories (02), Smart Match (05), and Compare (06)
 * - Nearo corrugated kraft package box for Story (01), Nearby 5 km open/close (03),
 *   Trust & Safety looping 3D product packing video (04), and Quick Handover (07)
 */
export function ParcelRig() {
  const { camera } = useThree();
  const rootGroupRef = useRef<THREE.Group>(null);
  const productsGroupRef = useRef<THREE.Group>(null);
  const boxGroupRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);

  // Kraft box animated refs
  const labelMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const frontFlapRef = useRef<THREE.Group>(null);
  const backFlapRef = useRef<THREE.Group>(null);
  const leftFlapRef = useRef<THREE.Group>(null);
  const rightFlapRef = useRef<THREE.Group>(null);
  const topTapeRef = useRef<THREE.Mesh>(null);
  const sealMatRef = useRef<THREE.MeshStandardMaterial>(null);

  // Story / Nearby static packed contents vs Trust & Safety animated packing items
  const storyContentsRef = useRef<THREE.Group>(null);
  const packingGroupRef = useRef<THREE.Group>(null);
  const packItem1Ref = useRef<THREE.Group>(null);
  const packItem2Ref = useRef<THREE.Group>(null);
  const packItem3Ref = useRef<THREE.Group>(null);
  const packItem4Ref = useRef<THREE.Group>(null);

  const labelTexturesRef = useRef<THREE.CanvasTexture[]>([]);
  const prevRangeRef = useRef<number>(0);
  const smartMatchLockedRef = useRef<boolean>(false);
  const lastDisplayedIndexRef = useRef<number>(-1);
  const trustEnterTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isMobile = scrollState.viewportWidth < 768;
    const painted: Array<THREE.CanvasTexture | undefined> = new Array(
      CATEGORY_COLOURWAYS.length
    );
    const initialIdx = getExperienceState().activeCategoryIndex;
    const order = [
      initialIdx,
      ...CATEGORY_COLOURWAYS.map((_, i) => i).filter((i) => i !== initialIdx),
    ];
    let step = 0;
    let raf = 0;
    let cancelled = false;

    const paintNext = () => {
      if (cancelled || step >= order.length) return;
      const catIdx = order[step];
      const tex = paintCategoryLabelTexture(CATEGORY_COLOURWAYS[catIdx], isMobile);
      painted[catIdx] = tex;
      labelTexturesRef.current[catIdx] = tex;

      if (step === 0) {
        if (labelMatRef.current) {
          const s = getExperienceState();
          const curIdx = smartMatchLockedRef.current
            ? s.smartMatchIndex
            : s.activeCategoryIndex;
          labelMatRef.current.map = labelTexturesRef.current[curIdx] ?? tex;
          labelMatRef.current.needsUpdate = true;
        }
        setSceneReady(true);
      }

      step += 1;
      if (step < order.length) {
        raf = requestAnimationFrame(paintNext);
      }
    };

    raf = requestAnimationFrame(paintNext);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      for (const tex of painted) tex?.dispose();
    };
  }, []);

  const assets = useMemo(() => {
    const w = 1.26;
    const h = 0.88;
    const d = 0.86;
    const wall = 0.032;

    const brushedRoughness = createBrushedRoughnessTexture();
    const kraftAlbedo = createKraftCardboardAlbedoTexture();
    const kraftBump = createKraftPaperBumpTexture();
    const phoneUiTex =
      typeof document !== "undefined" ? createSmartphoneUiTexture() : null;

    const whiteMat = new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      roughness: 0.36,
      metalness: 0.04,
      clearcoat: 0.18,
      clearcoatRoughness: 0.25,
    });
    const charcoalMat = new THREE.MeshStandardMaterial({
      color: "#17191c",
      roughness: 0.42,
      metalness: 0.14,
    });
    const coralMat = new THREE.MeshStandardMaterial({
      color: "#ff4832",
      roughness: 0.38,
      metalness: 0.05,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: "#929da7",
      roughness: 0.46,
      metalness: 0.16,
    });
    const creamMat = new THREE.MeshStandardMaterial({
      color: "#f5f3ee",
      roughness: 0.85,
      metalness: 0.0,
    });
    const rearShoeMat = new THREE.MeshStandardMaterial({
      color: "#d9dee4",
      roughness: 0.48,
      metalness: 0.05,
    });
    const screenMat = new THREE.MeshBasicMaterial({
      map: phoneUiTex,
    });
    const kraftMat = new THREE.MeshStandardMaterial({
      map: kraftAlbedo,
      color: "#ffffff",
      roughness: 0.78,
      metalness: 0.02,
      bumpMap: kraftBump,
      bumpScale: 0.007,
    });
    const tissueMat = new THREE.MeshStandardMaterial({
      color: "#f4efe6",
      roughness: 0.92,
      metalness: 0,
    });
    const tapeMat = new THREE.MeshStandardMaterial({
      color: "#17191c",
      roughness: 0.34,
      metalness: 0.08,
      transparent: true,
      opacity: 0.88,
    });

    return {
      // Materials & textures
      whiteMat,
      charcoalMat,
      coralMat,
      steelMat,
      creamMat,
      rearShoeMat,
      screenMat,
      kraftMat,
      tissueMat,
      tapeMat,
      brushedRoughness,
      kraftAlbedo,
      kraftBump,
      phoneUiTex,
      shadowTex: createSoftShadowTexture(),

      // Kraft carton geometry
      floorGeo: new RoundedBoxGeometry(w, wall, d, 2, 0.01),
      frontWallGeo: new RoundedBoxGeometry(w, h, wall, 2, 0.01),
      sideWallGeo: new RoundedBoxGeometry(wall, h, d - wall * 1.5, 2, 0.01),
      tissueLinerGeo: new THREE.BoxGeometry(w - wall * 2.2, 0.04, d - wall * 2.2),
      mainFlapGeo: new RoundedBoxGeometry(w - 0.01, 0.022, d * 0.485, 2, 0.006),
      sideFlapGeo: new RoundedBoxGeometry(0.28, 0.018, d - wall * 2.4, 2, 0.005),
      labelGeo: createLabelWallGeometry(w + 0.006, h - 0.04, d + 0.006, 0.018),
      centerTapeTopGeo: new THREE.BoxGeometry(w + 0.01, 0.006, 0.085),
      sealTapeGeo: new THREE.BoxGeometry(w + 0.014, 0.01, 0.11),

      // Fashion
      jacketGeo: createJacketShapeGeometry(),
      pocketGeo: new RoundedBoxGeometry(0.16, 0.18, 0.03, 2, 0.01),
      collarGeo: new RoundedBoxGeometry(0.24, 0.09, 0.18, 2, 0.02),
      foldedBottomGeo: new RoundedBoxGeometry(0.56, 0.16, 0.42, 3, 0.04),
      foldedTopGeo: new RoundedBoxGeometry(0.48, 0.14, 0.38, 3, 0.04),

      // Footwear
      sneakerUpperGeo: createSneakerUpperGeometry(),
      sneakerSoleGeo: createSneakerSoleGeometry(),
      heelTabGeo: new RoundedBoxGeometry(0.08, 0.14, 0.20, 2, 0.02),
      laceGeo: new RoundedBoxGeometry(0.04, 0.025, 0.22, 2, 0.008),

      // Electronics
      phoneFrameGeo: new RoundedBoxGeometry(0.58, 1.12, 0.065, 4, 0.03),
      phoneScreenGeo: new THREE.PlaneGeometry(0.51, 1.03),
      camIslandGeo: new RoundedBoxGeometry(0.22, 0.22, 0.03, 3, 0.02),
      camLensGeo: new THREE.CylinderGeometry(0.045, 0.045, 0.03, 18),
      earbudCaseGeo: new RoundedBoxGeometry(0.38, 0.38, 0.19, 5, 0.07),
      earbudSeamGeo: new RoundedBoxGeometry(0.39, 0.02, 0.20, 2, 0.005),

      // Home & Living
      kettleBodyGeo: createKettleBodyGeometry(),
      kettleBaseGeo: new THREE.CylinderGeometry(0.33, 0.34, 0.05, 32),
      kettleLidGeo: new THREE.CylinderGeometry(0.21, 0.22, 0.06, 28),
      kettleKnobGeo: new THREE.CylinderGeometry(0.06, 0.05, 0.06, 20),
      kettleSpoutGeo: createKettleSpoutGeometry(),
      kettleHandleGeo: createKettleHandleGeometry(),
      mugBodyGeo: new THREE.CylinderGeometry(0.16, 0.15, 0.34, 28),
      mugInteriorGeo: new THREE.CylinderGeometry(0.13, 0.13, 0.04, 24),
      mugHandleGeo: new THREE.TorusGeometry(0.095, 0.024, 12, 24, Math.PI),

      // Books & Education
      bookCoverGeo: new RoundedBoxGeometry(0.76, 0.13, 0.56, 3, 0.02),
      bookPagesGeo: new THREE.BoxGeometry(0.70, 0.09, 0.50),
      calcBodyGeo: new RoundedBoxGeometry(0.42, 0.62, 0.07, 3, 0.03),
      calcScreenGeo: new RoundedBoxGeometry(0.32, 0.14, 0.02, 2, 0.01),
      calcKeyGeo: new RoundedBoxGeometry(0.075, 0.075, 0.025, 2, 0.01),

      // Kids & Baby
      stackerBaseGeo: new THREE.CylinderGeometry(0.32, 0.34, 0.06, 28),
      stackerPegGeo: new THREE.CylinderGeometry(0.045, 0.055, 0.56, 20),
      ring1Geo: new THREE.TorusGeometry(0.24, 0.075, 18, 36),
      ring2Geo: new THREE.TorusGeometry(0.19, 0.068, 18, 36),
      ring3Geo: new THREE.TorusGeometry(0.14, 0.060, 18, 36),
      topperSphereGeo: new THREE.SphereGeometry(0.085, 20, 20),
      blockCubeGeo: new RoundedBoxGeometry(0.30, 0.30, 0.30, 3, 0.03),
      blockSmallGeo: new RoundedBoxGeometry(0.24, 0.24, 0.24, 3, 0.025),
      blockRoofGeo: new THREE.CylinderGeometry(0.01, 0.22, 0.24, 3),

      // Accessories
      sleeveGeo: new RoundedBoxGeometry(0.84, 0.58, 0.12, 4, 0.04),
      sleeveAccentGeo: new RoundedBoxGeometry(0.34, 0.12, 0.135, 2, 0.02),
      watchCaseGeo: new THREE.CylinderGeometry(0.20, 0.20, 0.08, 32),
      watchDialGeo: new THREE.CylinderGeometry(0.165, 0.165, 0.085, 32),
      watchStrapGeo: new RoundedBoxGeometry(0.16, 0.72, 0.045, 2, 0.015),

      // Sports & Fitness
      racquetRimGeo: new THREE.TorusGeometry(0.26, 0.026, 14, 36),
      racquetShaftGeo: new THREE.CylinderGeometry(0.018, 0.02, 0.44, 14),
      racquetGripGeo: new THREE.CylinderGeometry(0.032, 0.035, 0.24, 16),
      dumbbellBarGeo: new THREE.CylinderGeometry(0.035, 0.035, 0.42, 16),
      dumbbellPlateGeo: new THREE.CylinderGeometry(0.14, 0.14, 0.12, 6),
    };
  }, []);

  useEffect(() => {
    return () => {
      for (const item of Object.values(assets)) {
        if (item && typeof (item as { dispose?: () => void }).dispose === "function") {
          (item as { dispose: () => void }).dispose();
        }
      }
    };
  }, [assets]);

  const targetPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, rawDt) => {
    const dt = Math.min(0.05, rawDt);
    const t = state.clock.elapsedTime;
    const group = rootGroupRef.current;
    if (!group) return;

    const visOpacity = rig.sceneOpacity;
    group.visible = visOpacity > 0.01;
    if (!group.visible) return;

    // 1. Category Tour scroll persistence: stay on 6th card until user reverse-scrolls
    if (Math.abs(rig.range - prevRangeRef.current) > 0.0005) {
      prevRangeRef.current = rig.range;
      const idx = Math.min(
        CATEGORY_COLOURWAYS.length - 1,
        Math.max(0, Math.floor(rig.range * (CATEGORY_COLOURWAYS.length - 0.001)))
      );
      setActiveCategory(idx);
    }

    // 2. Keep Smart Match item locked throughout the entire transition into the box (no category snap)
    const m = THREE.MathUtils.clamp(rig.productMode, 0, 1);
    if (rig.spot > 0.02 || rig.burst > 0.02) {
      smartMatchLockedRef.current = true;
    } else if (m <= 0.02 || rig.can.x >= -0.05) {
      smartMatchLockedRef.current = false;
    }

    // Read store synchronously every frame so Hero, Categories, and Smart Match updates are always instant
    const expState = getExperienceState();
    const targetCategoryIdx = smartMatchLockedRef.current
      ? expState.smartMatchIndex
      : expState.activeCategoryIndex;

    const productChildren = productsGroupRef.current?.children;
    if (productChildren) {
      for (let i = 0; i < productChildren.length; i++) {
        productChildren[i].visible = i === targetCategoryIdx;
      }
    }

    if (
      targetCategoryIdx !== lastDisplayedIndexRef.current &&
      labelMatRef.current &&
      labelTexturesRef.current.length > 0
    ) {
      lastDisplayedIndexRef.current = targetCategoryIdx;
      labelMatRef.current.map = labelTexturesRef.current[targetCategoryIdx] ?? null;
      labelMatRef.current.needsUpdate = true;
    }

    // 3. Clean sequential non-overlapping transition between Category Products and Kraft Package Box:
    //    First half (m: 1 -> 0.5): product scales out cleanly; Second half (m: 0.5 -> 0): box scales in cleanly.
    const showProduct = m > 0.5;
    if (productsGroupRef.current) {
      productsGroupRef.current.visible = showProduct;
      if (showProduct) {
        const pScale = easeOutCubic((m - 0.5) * 2);
        productsGroupRef.current.scale.setScalar(pScale);
        productsGroupRef.current.rotation.y = (1 - pScale) * 0.35;
      }
    }
    if (boxGroupRef.current) {
      boxGroupRef.current.visible = !showProduct;
      if (!showProduct) {
        const bScale = easeOutCubic((0.5 - m) * 2);
        boxGroupRef.current.scale.setScalar(bScale);
        boxGroupRef.current.rotation.y = -(1 - bScale) * 0.35;
      }
    }

    const inNearbyBox = rig.radar > 0.05 || rig.dive > 0.05;
    const inTrustVideo = rig.read > 0.05;
    const inHandoverBox =
      rig.reserve > 0.05 || rig.phone > 0.05 || rig.handover > 0.05;

    // 4. World position, scale & pointer parallax
    const persp = camera as THREE.PerspectiveCamera;
    const dist = persp.position.z;
    const vFov = THREE.MathUtils.degToRad(persp.fov);
    const visibleH = 2 * Math.tan(vFov / 2) * dist;
    const aspect =
      scrollState.viewportWidth / Math.max(1, scrollState.viewportHeight);
    const visibleW = visibleH * aspect;

    const parallaxX = rig.pointerX * 0.14;
    const parallaxY = rig.pointerY * 0.07;
    const parallaxRotY = rig.pointerX * 0.22;
    const parallaxRotX = -rig.pointerY * 0.07;

    const velLeanZ = THREE.MathUtils.clamp(-rig.velocity * 0.004, -0.14, 0.14);
    const velLeanX = THREE.MathUtils.clamp(rig.velocity * 0.002, -0.1, 0.1);

    targetPos.set(
      rig.can.x * visibleW + parallaxX,
      rig.can.y * visibleH + parallaxY,
      0
    );

    const damp = 1 - Math.exp(-7 * dt);
    group.position.lerp(targetPos, damp);

    const worldScale =
      rig.can.s * (visibleH * 0.37) * (0.85 + 0.15 * visOpacity);
    group.scale.x = THREE.MathUtils.lerp(group.scale.x, worldScale, damp);
    group.scale.y = THREE.MathUtils.lerp(group.scale.y, worldScale, damp);
    group.scale.z = THREE.MathUtils.lerp(group.scale.z, worldScale, damp);

    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      rig.can.rx + parallaxRotX + velLeanX,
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

    // 5. Box flap & looping packing video choreography
    let targetOpenAmount = 0.65;
    let sealAlpha = 0;

    if (inTrustVideo) {
      // Always start at p = 0 when entering Trust & Safety: box already open with items ready to pack!
      if (trustEnterTimeRef.current === null) {
        trustEnterTimeRef.current = t;
      }
      const localT = Math.max(0, t - trustEnterTimeRef.current);
      const cycle = 6.4;
      const p = (localT % cycle) / cycle;

      if (p < 0.56) {
        // Open box with items visibly staged above/inside, packing in sequentially
        targetOpenAmount = 1;
      } else if (p < 0.72) {
        // Fold all 4 flaps shut over packed items
        targetOpenAmount = 1 - easeInOutCubic((p - 0.56) / 0.16);
      } else if (p < 0.88) {
        // Closed & coral verified seal locked
        targetOpenAmount = 0;
        sealAlpha =
          p < 0.78
            ? easeOutCubic((p - 0.72) / 0.06)
            : p > 0.84
            ? 1 - (p - 0.84) / 0.04
            : 1;
      } else {
        // Re-open smoothly for next cycle
        targetOpenAmount = easeInOutCubic((p - 0.88) / 0.12);
      }

      if (storyContentsRef.current) storyContentsRef.current.visible = false;
      if (packingGroupRef.current) packingGroupRef.current.visible = true;

      // Items start visibly staged right over the open box (p = 0), then pack in smoothly
      const animatePackItem = (
        ref: React.RefObject<THREE.Group | null>,
        startP: number,
        endP: number,
        hoverX: number,
        hoverY: number,
        hoverZ: number,
        landX: number,
        landY: number,
        landZ: number,
        baseRotY: number
      ) => {
        const item = ref.current;
        if (!item) return;
        item.visible = true;

        if (p < startP) {
          // Staged & gently floating above the open box right from the start of Trust
          const bob = Math.sin(localT * 2.4 + hoverX * 4) * 0.03;
          item.position.set(hoverX, hoverY + bob, hoverZ);
          item.rotation.set(0.12, baseRotY + 0.15, -0.06);
          item.scale.setScalar(1);
        } else if (p <= endP) {
          // Gliding down smoothly into the box
          const eased = easeInOutCubic((p - startP) / (endP - startP));
          item.position.set(
            THREE.MathUtils.lerp(hoverX, landX, eased),
            THREE.MathUtils.lerp(hoverY, landY, eased),
            THREE.MathUtils.lerp(hoverZ, landZ, eased)
          );
          item.rotation.set(
            (1 - eased) * 0.12,
            baseRotY + (1 - eased) * 0.15,
            (1 - eased) * -0.06
          );
          item.scale.setScalar(1);
        } else if (p < 0.88) {
          // Settled neatly inside while flaps close and seal locks
          item.position.set(landX, landY, landZ);
          item.rotation.set(0, baseRotY, 0);
          item.scale.setScalar(p > 0.72 ? 0.92 : 1);
        } else {
          // Smoothly lift back out as flaps reopen for the next loop
          const lift = easeInOutCubic((p - 0.88) / 0.12);
          item.position.set(
            THREE.MathUtils.lerp(landX, hoverX, lift),
            THREE.MathUtils.lerp(landY, hoverY, lift),
            THREE.MathUtils.lerp(landZ, hoverZ, lift)
          );
          item.rotation.set(lift * 0.12, baseRotY + lift * 0.15, lift * -0.06);
          item.scale.setScalar(THREE.MathUtils.lerp(0.92, 1, lift));
        }
      };

      animatePackItem(packItem1Ref, 0.06, 0.21, -0.34, 0.56, -0.14, -0.25, 0.04, -0.10, 0.15);
      animatePackItem(packItem2Ref, 0.17, 0.32, 0.32, 0.64, 0.16, 0.22, 0.05, 0.12, -0.22);
      animatePackItem(packItem3Ref, 0.28, 0.43, -0.28, 0.72, 0.20, -0.24, 0.16, 0.16, 0.25);
      animatePackItem(packItem4Ref, 0.39, 0.54, 0.26, 0.58, -0.18, 0.20, 0.12, -0.12, -0.12);
    } else {
      trustEnterTimeRef.current = null;
      if (inHandoverBox) {
        targetOpenAmount = 0;
        sealAlpha = rig.reserve;
        if (storyContentsRef.current) storyContentsRef.current.visible = false;
        if (packingGroupRef.current) packingGroupRef.current.visible = false;
      } else if (inNearbyBox) {
        // Smooth continuous open/close box flap motion in Section 03 (Your neighbourhood)
        targetOpenAmount = 0.5 + 0.5 * Math.sin(t * 1.45);
        if (storyContentsRef.current) storyContentsRef.current.visible = true;
        if (packingGroupRef.current) packingGroupRef.current.visible = false;
      } else {
        // Story (01), Smart Match (05), Compare (06): upright kraft box gently open with products nestled inside
        targetOpenAmount = 0.68 + 0.08 * Math.sin(t * 1.1);
        if (storyContentsRef.current) storyContentsRef.current.visible = true;
        if (packingGroupRef.current) packingGroupRef.current.visible = false;
      }
    }

    const targetFlapRad = targetOpenAmount * 1.92;
    const targetSideRad = targetOpenAmount * 1.42;
    if (frontFlapRef.current) {
      frontFlapRef.current.rotation.x = THREE.MathUtils.lerp(
        frontFlapRef.current.rotation.x,
        targetFlapRad,
        damp
      );
    }
    if (backFlapRef.current) {
      backFlapRef.current.rotation.x = THREE.MathUtils.lerp(
        backFlapRef.current.rotation.x,
        -targetFlapRad,
        damp
      );
    }
    if (leftFlapRef.current) {
      leftFlapRef.current.rotation.z = THREE.MathUtils.lerp(
        leftFlapRef.current.rotation.z,
        targetSideRad,
        damp
      );
    }
    if (rightFlapRef.current) {
      rightFlapRef.current.rotation.z = THREE.MathUtils.lerp(
        rightFlapRef.current.rotation.z,
        -targetSideRad,
        damp
      );
    }
    if (topTapeRef.current) {
      topTapeRef.current.visible = targetOpenAmount < 0.14;
    }
    if (sealMatRef.current) {
      sealMatRef.current.opacity = sealAlpha * visOpacity;
    }

    // 6. Opacity fade across shared materials
    const transparent = visOpacity < 0.99;
    for (const mat of [
      assets.whiteMat,
      assets.charcoalMat,
      assets.coralMat,
      assets.steelMat,
      assets.creamMat,
      assets.rearShoeMat,
      assets.screenMat,
      assets.kraftMat,
      assets.tissueMat,
    ]) {
      mat.opacity = visOpacity;
      mat.transparent = transparent;
    }
    assets.tapeMat.opacity = 0.88 * visOpacity;
    if (labelMatRef.current) {
      labelMatRef.current.opacity = visOpacity;
      labelMatRef.current.transparent = transparent;
    }

    if (shadowRef.current) {
      const shadowMat = shadowRef.current.material as THREE.MeshBasicMaterial;
      shadowMat.opacity = THREE.MathUtils.clamp(
        0.46 * visOpacity * (1 - rig.dive * 0.72),
        0,
        0.46
      );
    }
  });

  return (
    <group ref={rootGroupRef}>
      {/* MODE A: Sculpted 3D Category Products (Hero, Categories, Smart Match) */}
      <group ref={productsGroupRef}>
        {/* 0. Fashion & Clothing */}
        <group position={[0, 0.04, 0]}>
          <group position={[-0.22, 0.06, 0]} rotation={[0, 0.12, 0]}>
            <mesh geometry={assets.jacketGeo} material={assets.whiteMat} />
            <mesh
              geometry={assets.collarGeo}
              material={assets.charcoalMat}
              position={[0, 0.34, 0]}
            />
            <mesh
              geometry={assets.pocketGeo}
              material={assets.coralMat}
              position={[0.14, 0.08, 0.095]}
            />
          </group>
          <group position={[0.42, -0.20, 0.08]} rotation={[0, -0.18, 0]}>
            <mesh
              geometry={assets.foldedBottomGeo}
              material={assets.charcoalMat}
              position={[0, -0.08, 0]}
            />
            <mesh
              geometry={assets.foldedTopGeo}
              material={assets.steelMat}
              position={[0, 0.07, 0]}
              rotation={[0, 0.08, 0]}
            />
          </group>
        </group>

        {/* 1. Footwear */}
        <group position={[0, -0.02, 0]}>
          <group position={[0.18, -0.06, -0.22]} rotation={[0.02, -0.24, -0.03]} scale={0.94}>
            <mesh
              geometry={assets.sneakerSoleGeo}
              material={assets.charcoalMat}
              position={[0, -0.14, 0]}
            />
            <mesh
              geometry={assets.sneakerUpperGeo}
              material={assets.rearShoeMat}
              position={[0, 0.06, 0]}
            />
            <mesh
              geometry={assets.heelTabGeo}
              material={assets.steelMat}
              position={[-0.54, 0.14, 0]}
            />
          </group>

          <group position={[-0.08, -0.12, 0.16]} rotation={[0.04, 0.24, 0.02]} scale={1.06}>
            <mesh
              geometry={assets.sneakerSoleGeo}
              material={assets.coralMat}
              position={[0, -0.14, 0]}
            />
            <mesh
              geometry={assets.sneakerUpperGeo}
              material={assets.whiteMat}
              position={[0, 0.06, 0]}
            />
            <mesh
              geometry={assets.heelTabGeo}
              material={assets.charcoalMat}
              position={[-0.54, 0.14, 0]}
            />
            <mesh
              geometry={assets.laceGeo}
              material={assets.charcoalMat}
              position={[0.14, 0.21, 0]}
              rotation={[0, 0, -0.35]}
            />
            <mesh
              geometry={assets.laceGeo}
              material={assets.charcoalMat}
              position={[0.24, 0.15, 0]}
              rotation={[0, 0, -0.35]}
            />
            <mesh
              geometry={assets.laceGeo}
              material={assets.charcoalMat}
              position={[0.33, 0.10, 0]}
              rotation={[0, 0, -0.35]}
            />
          </group>
        </group>

        {/* 2. Electronics */}
        <group position={[0, 0.02, 0]}>
          <group position={[-0.20, 0.04, 0.04]} rotation={[-0.1, 0.22, -0.04]}>
            <mesh geometry={assets.phoneFrameGeo} material={assets.charcoalMat} />
            <mesh
              geometry={assets.phoneScreenGeo}
              material={assets.screenMat}
              position={[0, 0, 0.036]}
            />
            <mesh
              geometry={assets.camIslandGeo}
              material={assets.steelMat}
              position={[0.12, 0.34, -0.036]}
            />
            <mesh
              geometry={assets.camLensGeo}
              material={assets.charcoalMat}
              position={[0.17, 0.39, -0.05]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <mesh
              geometry={assets.camLensGeo}
              material={assets.charcoalMat}
              position={[0.07, 0.29, -0.05]}
              rotation={[Math.PI / 2, 0, 0]}
            />
          </group>

          <group position={[0.42, -0.22, 0.12]} rotation={[0.08, -0.28, 0.04]}>
            <mesh geometry={assets.earbudCaseGeo} material={assets.whiteMat} />
            <mesh
              geometry={assets.earbudSeamGeo}
              material={assets.charcoalMat}
              position={[0, 0.06, 0]}
            />
            <mesh
              geometry={assets.topperSphereGeo}
              material={assets.coralMat}
              position={[0, -0.02, 0.095]}
              scale={0.28}
            />
          </group>
        </group>

        {/* 3. Home & Living */}
        <group position={[0, 0.02, 0]}>
          <group position={[-0.14, -0.02, 0]} rotation={[0, 0.16, 0]}>
            <mesh geometry={assets.kettleBodyGeo} material={assets.whiteMat} />
            <mesh
              geometry={assets.kettleBaseGeo}
              material={assets.charcoalMat}
              position={[0, -0.35, 0]}
            />
            <mesh
              geometry={assets.kettleLidGeo}
              material={assets.charcoalMat}
              position={[0, 0.29, 0]}
            />
            <mesh
              geometry={assets.kettleKnobGeo}
              material={assets.coralMat}
              position={[0, 0.34, 0]}
            />
            <mesh geometry={assets.kettleSpoutGeo} material={assets.coralMat} />
            <mesh geometry={assets.kettleHandleGeo} material={assets.charcoalMat} />
          </group>

          <group position={[0.46, -0.20, 0.14]} rotation={[0, -0.35, 0]}>
            <mesh geometry={assets.mugBodyGeo} material={assets.steelMat} />
            <mesh
              geometry={assets.mugInteriorGeo}
              material={assets.charcoalMat}
              position={[0, 0.16, 0]}
            />
            <mesh
              geometry={assets.mugHandleGeo}
              material={assets.charcoalMat}
              position={[0.15, 0, 0]}
              rotation={[0, 0, -Math.PI / 2]}
            />
          </group>
        </group>

        {/* 4. Books & Education */}
        <group position={[0, -0.02, 0]}>
          <group position={[-0.18, -0.10, 0.02]}>
            <group position={[0, -0.19, 0]} rotation={[0, 0.08, 0]}>
              <mesh geometry={assets.bookCoverGeo} material={assets.charcoalMat} />
              <mesh
                geometry={assets.bookPagesGeo}
                material={assets.creamMat}
                position={[0.02, 0, 0.02]}
              />
            </group>
            <group position={[0.02, -0.04, 0]} rotation={[0, -0.10, 0]}>
              <mesh geometry={assets.bookCoverGeo} material={assets.coralMat} />
              <mesh
                geometry={assets.bookPagesGeo}
                material={assets.creamMat}
                position={[0.02, 0, 0.02]}
              />
            </group>
            <group position={[0.01, 0.11, 0]} rotation={[0, 0.14, 0]}>
              <mesh geometry={assets.bookCoverGeo} material={assets.whiteMat} />
              <mesh
                geometry={assets.bookPagesGeo}
                material={assets.creamMat}
                position={[0.02, 0, 0.02]}
              />
            </group>
          </group>

          <group position={[0.44, -0.08, 0.14]} rotation={[-0.28, -0.24, 0.06]}>
            <mesh geometry={assets.calcBodyGeo} material={assets.whiteMat} />
            <mesh
              geometry={assets.calcScreenGeo}
              material={assets.steelMat}
              position={[0, 0.18, 0.032]}
            />
            {[-0.10, 0, 0.10].map((kx, ci) =>
              [0.02, -0.09, -0.20].map((ky, ri) => (
                <mesh
                  key={`${ci}-${ri}`}
                  geometry={assets.calcKeyGeo}
                  material={
                    ci === 2 && ri === 2 ? assets.coralMat : assets.charcoalMat
                  }
                  position={[kx, ky, 0.032]}
                />
              ))
            )}
          </group>
        </group>

        {/* 5. Kids & Baby */}
        <group position={[0, -0.02, 0]}>
          <group position={[-0.24, -0.06, 0.04]}>
            <mesh
              geometry={assets.stackerBaseGeo}
              material={assets.charcoalMat}
              position={[0, -0.28, 0]}
            />
            <mesh
              geometry={assets.stackerPegGeo}
              material={assets.steelMat}
              position={[0, 0.0, 0]}
            />
            <mesh
              geometry={assets.ring1Geo}
              material={assets.charcoalMat}
              position={[0, -0.19, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <mesh
              geometry={assets.ring2Geo}
              material={assets.coralMat}
              position={[0, -0.06, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <mesh
              geometry={assets.ring3Geo}
              material={assets.whiteMat}
              position={[0, 0.06, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <mesh
              geometry={assets.topperSphereGeo}
              material={assets.steelMat}
              position={[0, 0.25, 0]}
            />
          </group>

          <group position={[0.36, -0.18, 0.08]}>
            <mesh
              geometry={assets.blockCubeGeo}
              material={assets.whiteMat}
              position={[-0.08, -0.04, 0.02]}
              rotation={[0, 0.18, 0]}
            />
            <mesh
              geometry={assets.blockSmallGeo}
              material={assets.steelMat}
              position={[0.20, -0.07, -0.06]}
              rotation={[0, -0.22, 0]}
            />
            <mesh
              geometry={assets.blockRoofGeo}
              material={assets.coralMat}
              position={[-0.08, 0.23, 0.02]}
              rotation={[0, 0.45, 0]}
            />
          </group>
        </group>

        {/* 6. Accessories */}
        <group position={[0, 0.0, 0]}>
          <group position={[-0.18, -0.02, -0.04]} rotation={[0.06, 0.18, -0.04]}>
            <mesh geometry={assets.sleeveGeo} material={assets.charcoalMat} />
            <mesh
              geometry={assets.sleeveAccentGeo}
              material={assets.coralMat}
              position={[-0.14, 0.12, 0]}
            />
          </group>
          <group position={[0.38, -0.04, 0.16]} rotation={[-0.12, -0.28, 0.08]}>
            <mesh geometry={assets.watchStrapGeo} material={assets.charcoalMat} />
            <mesh
              geometry={assets.watchCaseGeo}
              material={assets.steelMat}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <mesh
              geometry={assets.watchDialGeo}
              material={assets.whiteMat}
              position={[0, 0, 0.006]}
              rotation={[Math.PI / 2, 0, 0]}
            />
          </group>
        </group>

        {/* 7. Sports & Fitness */}
        <group position={[0, 0.0, 0]}>
          <group position={[-0.16, 0.08, 0.02]} rotation={[0.04, 0.16, -0.28]}>
            <mesh
              geometry={assets.racquetRimGeo}
              material={assets.charcoalMat}
              position={[0, 0.24, 0]}
              scale={[0.88, 1.1, 1]}
            />
            <mesh
              geometry={assets.racquetShaftGeo}
              material={assets.steelMat}
              position={[0, -0.22, 0]}
            />
            <mesh
              geometry={assets.racquetGripGeo}
              material={assets.coralMat}
              position={[0, -0.46, 0]}
            />
          </group>
          <group position={[0.34, -0.22, 0.12]} rotation={[0.08, -0.38, 0.14]}>
            <mesh
              geometry={assets.dumbbellBarGeo}
              material={assets.steelMat}
              rotation={[0, 0, Math.PI / 2]}
            />
            <mesh
              geometry={assets.dumbbellPlateGeo}
              material={assets.charcoalMat}
              position={[-0.18, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
            />
            <mesh
              geometry={assets.dumbbellPlateGeo}
              material={assets.coralMat}
              position={[0.18, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
            />
          </group>
        </group>
      </group>

      {/* MODE B: Nearo Kraft Package Box (Story 01, Nearby open/close 03, Trust packing video 04, Handover 07) */}
      <group ref={boxGroupRef} visible={false}>
        <mesh geometry={assets.labelGeo} position={[0, 0, 0]}>
          <meshPhysicalMaterial
            ref={labelMatRef}
            color="#ffffff"
            metalness={0.04}
            roughness={0.58}
            roughnessMap={assets.brushedRoughness}
            clearcoat={0.22}
            clearcoatRoughness={0.25}
          />
        </mesh>

        {/* Hollow kraft carton walls & tissue liner */}
        <mesh geometry={assets.floorGeo} material={assets.kraftMat} position={[0, -0.425, 0]} />
        <mesh geometry={assets.frontWallGeo} material={assets.kraftMat} position={[0, 0, 0.414]} />
        <mesh geometry={assets.frontWallGeo} material={assets.kraftMat} position={[0, 0, -0.414]} />
        <mesh geometry={assets.sideWallGeo} material={assets.kraftMat} position={[-0.614, 0, 0]} />
        <mesh geometry={assets.sideWallGeo} material={assets.kraftMat} position={[0.614, 0, 0]} />
        <mesh geometry={assets.tissueLinerGeo} material={assets.tissueMat} position={[0, 0.06, 0]} />

        {/* Static peeking items inside box for Story (01) & Nearby (03) */}
        <group ref={storyContentsRef} position={[0, 0.22, 0]}>
          <mesh
            geometry={assets.foldedBottomGeo}
            material={assets.charcoalMat}
            position={[-0.22, 0.04, 0.02]}
            rotation={[0.04, 0.16, 0]}
            scale={0.44}
          />
          <group position={[0.20, 0.10, 0.04]} rotation={[0.05, -0.22, 0]} scale={0.36}>
            <mesh geometry={assets.sneakerSoleGeo} material={assets.coralMat} position={[0, -0.14, 0]} />
            <mesh geometry={assets.sneakerUpperGeo} material={assets.whiteMat} position={[0, 0.06, 0]} />
          </group>
        </group>

        {/* Looping 3D Packing Video items for Trust & Safety (04) */}
        <group ref={packingGroupRef} visible={false}>
          {/* Item 1: Folded garment */}
          <group ref={packItem1Ref} scale={0.65}>
            <mesh geometry={assets.foldedBottomGeo} material={assets.charcoalMat} position={[0, -0.05, 0]} scale={0.75} />
            <mesh geometry={assets.foldedTopGeo} material={assets.steelMat} position={[0, 0.06, 0]} scale={0.75} />
          </group>
          {/* Item 2: White Court Sneaker */}
          <group ref={packItem2Ref}>
            <group scale={0.42}>
              <mesh geometry={assets.sneakerSoleGeo} material={assets.coralMat} position={[0, -0.14, 0]} />
              <mesh geometry={assets.sneakerUpperGeo} material={assets.whiteMat} position={[0, 0.06, 0]} />
            </group>
          </group>
          {/* Item 3: Smartphone */}
          <group ref={packItem3Ref}>
            <group rotation={[-Math.PI / 2.6, 0, 0]} scale={0.42}>
              <mesh geometry={assets.phoneFrameGeo} material={assets.charcoalMat} />
              <mesh geometry={assets.phoneScreenGeo} material={assets.screenMat} position={[0, 0, 0.036]} />
            </group>
          </group>
          {/* Item 4: Hardcover book */}
          <group ref={packItem4Ref}>
            <group scale={0.55}>
              <mesh geometry={assets.bookCoverGeo} material={assets.coralMat} />
              <mesh geometry={assets.bookPagesGeo} material={assets.creamMat} position={[0.02, 0, 0.02]} />
            </group>
          </group>
        </group>

        {/* Hinged folding kraft flaps */}
        <group ref={frontFlapRef} position={[0, 0.44, 0.414]}>
          <mesh geometry={assets.mainFlapGeo} material={assets.kraftMat} position={[0, 0, -0.205]} />
        </group>
        <group ref={backFlapRef} position={[0, 0.44, -0.414]}>
          <mesh geometry={assets.mainFlapGeo} material={assets.kraftMat} position={[0, 0, 0.205]} />
        </group>
        <group ref={leftFlapRef} position={[-0.614, 0.435, 0]}>
          <mesh geometry={assets.sideFlapGeo} material={assets.kraftMat} position={[0.14, 0, 0]} />
        </group>
        <group ref={rightFlapRef} position={[0.614, 0.435, 0]}>
          <mesh geometry={assets.sideFlapGeo} material={assets.kraftMat} position={[-0.14, 0, 0]} />
        </group>

        {/* Top tape strip when closed */}
        <mesh
          ref={topTapeRef}
          geometry={assets.centerTapeTopGeo}
          material={assets.tapeMat}
          position={[0, 0.456, 0]}
          visible={false}
        />

        {/* Coral verified / reserve seal across top */}
        <mesh geometry={assets.sealTapeGeo} position={[0, 0.46, 0]}>
          <meshStandardMaterial
            ref={sealMatRef}
            color="#ff4832"
            transparent
            opacity={0}
            roughness={0.35}
            metalness={0.05}
          />
        </mesh>
      </group>

      {/* Soft contact shadow plane directly beneath active 3D object */}
      <mesh
        ref={shadowRef}
        position={[0, -0.53, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[1.85, 1.35, 1]}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={assets.shadowTex}
          transparent
          opacity={0.46}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
