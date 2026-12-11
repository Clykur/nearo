import * as THREE from "three";
import type { CategoryColourway } from "@/config/categories";

/**
 * Draws the Nearo loop-arrow "N" brand mark in 1:1 square coordinates.
 */
function drawNearoLogoMark(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = r / 42;
  ctx.scale(s, s);

  const grad = ctx.createLinearGradient(-36, 36, 36, -36);
  grad.addColorStop(0, "#F03C24");
  grad.addColorStop(0.35, "#FF7A28");
  grad.addColorStop(0.6, "#D6DF1E");
  grad.addColorStop(1, "#10A84A");

  ctx.fillStyle = grad;
  ctx.beginPath();
  // Outer circle + down-left arrow tip
  ctx.arc(0, -1, 38, 0, Math.PI * 2);
  ctx.moveTo(-10, 32);
  ctx.lineTo(-10, 46);
  ctx.lineTo(19, 25);
  ctx.closePath();

  // Inner "N" cutout punched transparently onto the kraft cardboard via evenodd
  ctx.moveTo(-17, -21);
  ctx.lineTo(-17, 21);
  ctx.lineTo(-6, 21);
  ctx.lineTo(-6, -1);
  ctx.lineTo(10, 21);
  ctx.lineTo(19, 21);
  ctx.lineTo(19, -21);
  ctx.lineTo(8, -21);
  ctx.lineTo(8, 1);
  ctx.lineTo(-8, -21);
  ctx.closePath();

  ctx.fill("evenodd");
  ctx.restore();
}

function drawCategoryStickerIcon(
  ctx: CanvasRenderingContext2D,
  iconType: CategoryColourway["iconType"],
  cx: number,
  cy: number,
  size: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = size * 0.42;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (iconType === "jacket") {
    ctx.fillStyle = "#17191c";
    ctx.fillRect(-s * 0.7, s * 0.1, s * 1.4, s * 0.35);
    ctx.fillStyle = "#ff4832";
    ctx.fillRect(-s * 0.6, -s * 0.3, s * 1.2, s * 0.38);
    ctx.fillStyle = "#929da7";
    ctx.fillRect(-s * 0.5, -s * 0.62, s * 1.0, s * 0.28);
  } else if (iconType === "sneakers") {
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#17191c";
    ctx.beginPath();
    ctx.moveTo(-s * 0.85, s * 0.3);
    ctx.lineTo(-s * 0.65, -s * 0.35);
    ctx.lineTo(-s * 0.15, -s * 0.45);
    ctx.lineTo(s * 0.25, -s * 0.08);
    ctx.lineTo(s * 0.85, s * 0.08);
    ctx.lineTo(s * 0.88, s * 0.38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ff4832";
    ctx.fillRect(-s * 0.85, s * 0.32, s * 1.72, s * 0.16);
  } else if (iconType === "phone") {
    ctx.fillStyle = "#17191c";
    ctx.beginPath();
    ctx.roundRect(-s * 0.44, -s * 0.72, s * 0.88, s * 1.44, 5);
    ctx.fill();
    ctx.fillStyle = "#ff4832";
    ctx.fillRect(-s * 0.3, -s * 0.45, s * 0.6, s * 0.45);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-s * 0.3, s * 0.12, s * 0.6, s * 0.22);
  } else if (iconType === "kettle") {
    ctx.fillStyle = "#17191c";
    ctx.beginPath();
    ctx.moveTo(-s * 0.45, -s * 0.25);
    ctx.lineTo(s * 0.45, -s * 0.25);
    ctx.lineTo(s * 0.6, s * 0.55);
    ctx.lineTo(-s * 0.6, s * 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#ff4832";
    ctx.beginPath();
    ctx.moveTo(-s * 0.5, s * 0.3);
    ctx.quadraticCurveTo(-s * 0.9, -s * 0.1, -s * 0.8, -s * 0.5);
    ctx.stroke();
  } else if (iconType === "books") {
    ctx.fillStyle = "#17191c";
    ctx.fillRect(-s * 0.75, s * 0.2, s * 1.5, s * 0.36);
    ctx.fillStyle = "#ff4832";
    ctx.fillRect(-s * 0.65, -s * 0.18, s * 1.3, s * 0.36);
    ctx.fillStyle = "#929da7";
    ctx.fillRect(-s * 0.55, -s * 0.56, s * 1.1, s * 0.34);
  } else if (iconType === "watch") {
    ctx.fillStyle = "#17191c";
    ctx.fillRect(-s * 0.22, -s * 0.78, s * 0.44, s * 1.56);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#17191c";
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#ff4832";
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.24);
    ctx.lineTo(0, 0);
    ctx.lineTo(s * 0.2, s * 0.14);
    ctx.stroke();
  } else if (iconType === "racquet") {
    ctx.strokeStyle = "#17191c";
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(-s * 0.12, -s * 0.2, s * 0.44, s * 0.54, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#ff4832";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(s * 0.18, s * 0.25);
    ctx.lineTo(s * 0.5, s * 0.75);
    ctx.stroke();
  } else {
    // kids: wooden blocks
    ctx.fillStyle = "#ff4832";
    ctx.fillRect(-s * 0.72, -s * 0.05, s * 0.62, s * 0.62);
    ctx.fillStyle = "#17191c";
    ctx.fillRect(s * 0.06, -s * 0.05, s * 0.62, s * 0.62);
    ctx.fillStyle = "#929da7";
    ctx.beginPath();
    ctx.moveTo(-s * 0.38, -s * 0.08);
    ctx.lineTo(0, -s * 0.68);
    ctx.lineTo(s * 0.38, -s * 0.08);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Draws a minimal, clean shipping sticker on the front face (undistorted 1:1 pixels).
 */
function drawMinimalShippingLabel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  category: CategoryColourway
) {
  ctx.save();

  // Subtle paper contact shadow
  ctx.fillStyle = "rgba(23, 25, 28, 0.12)";
  ctx.beginPath();
  ctx.roundRect(x + 3, y + 4, w, h, 8);
  ctx.fill();

  // Clean crisp matte sticker card
  ctx.fillStyle = "#faf9f6";
  ctx.strokeStyle = "rgba(23, 25, 28, 0.18)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();

  const pad = w * 0.065;

  // Top bar: small coral dot + category label + 5 km badge
  ctx.fillStyle = "#ff4832";
  ctx.beginPath();
  ctx.arc(x + pad + 5, y + pad + 7, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#17191c";
  ctx.font = `600 ${Math.round(h * 0.08)}px sans-serif`;
  ctx.textAlign = "left";
  ctx.fillText(category.name, x + pad + 18, y + pad + 12);

  ctx.fillStyle = "#66707a";
  ctx.font = `600 ${Math.round(h * 0.064)}px monospace`;
  ctx.textAlign = "right";
  ctx.fillText("WITHIN 5 KM", x + w - pad, y + pad + 11);

  // Thin hairline divider
  ctx.fillStyle = "rgba(23, 25, 28, 0.12)";
  ctx.fillRect(x + pad, y + pad + 24, w - pad * 2, 1.5);

  // Category thumbnail window on left inside sticker
  const thumbSize = h * 0.34;
  const thumbX = x + pad;
  const thumbY = y + h * 0.32;
  ctx.fillStyle = "#eef0f3";
  ctx.beginPath();
  ctx.roundRect(thumbX, thumbY, thumbSize, thumbSize, 6);
  ctx.fill();
  drawCategoryStickerIcon(
    ctx,
    category.iconType,
    thumbX + thumbSize / 2,
    thumbY + thumbSize / 2,
    thumbSize
  );

  // Sample item title & condition next to thumbnail
  const textX = thumbX + thumbSize + pad * 0.7;
  ctx.fillStyle = "#17191c";
  ctx.font = `600 ${Math.round(h * 0.078)}px sans-serif`;
  ctx.textAlign = "left";
  const itemText =
    category.sampleItem.length > 21
      ? `${category.sampleItem.slice(0, 20)}…`
      : category.sampleItem;
  ctx.fillText(itemText, textX, y + h * 0.43);

  ctx.fillStyle = "#464d56";
  ctx.font = `500 ${Math.round(h * 0.066)}px sans-serif`;
  ctx.fillText(
    `${category.sampleCondition}  ·  ${category.typicalDistanceKm.toFixed(1)} km`,
    textX,
    y + h * 0.58
  );

  // Price + clean barcode on bottom row
  ctx.fillStyle = "#17191c";
  ctx.font = `700 ${Math.round(h * 0.095)}px monospace`;
  ctx.fillText(
    `INR ${category.samplePriceInr.toLocaleString("en-IN")}`,
    x + pad,
    y + h - pad - 4
  );

  // Minimal thin barcode on bottom right
  const barX = x + w - pad - w * 0.32;
  const barY = y + h - pad - h * 0.16;
  const barW = w * 0.32;
  const barH = h * 0.15;
  ctx.fillStyle = "#17191c";
  for (let bx = 0; bx < barW; bx += 4.5) {
    const thick = (Math.round(bx) + category.index * 3) % 3 === 0 ? 2.5 : 1.2;
    ctx.fillRect(barX + bx, barY, thick, barH);
  }

  ctx.restore();
}

/**
 * Clean back-face listing sheet drawn across both edges (x = 0 and x = w) so it wraps cleanly across u = 0/1.
 */
function drawListingSheetAt(
  ctx: CanvasRenderingContext2D,
  originX: number,
  w: number,
  h: number,
  category: CategoryColourway
) {
  const sheetW = w * 0.24;
  const sheetH = h * 0.74;
  const sx = originX - sheetW / 2;
  const sy = (h - sheetH) / 2;
  const pad = sheetW * 0.075;

  ctx.save();
  ctx.fillStyle = "#faf9f6";
  ctx.strokeStyle = "rgba(23, 25, 28, 0.22)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(sx, sy, sheetW, sheetH, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#17191c";
  ctx.font = `700 ${Math.round(sheetH * 0.058)}px sans-serif`;
  ctx.textAlign = "left";
  ctx.fillText("NEARO · LISTING SHEET", sx + pad, sy + pad * 1.35);

  ctx.fillStyle = "#d42b16";
  ctx.font = `600 ${Math.round(sheetH * 0.042)}px monospace`;
  ctx.fillText("BENGALURU · APPROX. AREA ONLY", sx + pad, sy + pad * 2.1);

  ctx.fillStyle = "rgba(23, 25, 28, 0.14)";
  ctx.fillRect(sx + pad, sy + pad * 2.45, sheetW - pad * 2, 1.5);

  ctx.fillStyle = "#17191c";
  ctx.font = `600 ${Math.round(sheetH * 0.056)}px sans-serif`;
  ctx.fillText(category.sampleItem, sx + pad, sy + pad * 3.4);

  // Condition pill
  const pillY = sy + sheetH * 0.44;
  ctx.fillStyle = "#17191c";
  ctx.beginPath();
  ctx.roundRect(sx + pad, pillY, sheetW - pad * 2, sheetH * 0.13, 5);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = `600 ${Math.round(sheetH * 0.045)}px monospace`;
  ctx.fillText(
    `CONDITION: ${category.sampleCondition.toUpperCase()}`,
    sx + pad * 1.4,
    pillY + sheetH * 0.085
  );

  // Specs
  ctx.fillStyle = "#17191c";
  ctx.font = `600 ${Math.round(sheetH * 0.045)}px monospace`;
  ctx.fillText(
    `PRICE: INR ${category.samplePriceInr.toLocaleString("en-IN")}`,
    sx + pad,
    sy + sheetH * 0.72
  );
  ctx.fillStyle = "#464d56";
  ctx.fillText(
    `PICKUP: ${category.typicalDistanceKm.toFixed(1)} KM · PUBLIC SPOT`,
    sx + pad,
    sy + sheetH * 0.83
  );

  // Compact QR square bottom-right
  const qrSize = sheetH * 0.24;
  const qrX = sx + sheetW - pad - qrSize;
  const qrY = sy + sheetH - pad - qrSize;
  ctx.fillStyle = "#17191c";
  const cells = 6;
  const cell = qrSize / cells;
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if ((r * 5 + c * 7 + category.index) % 3 === 0 || (r < 2 && c < 2)) {
        ctx.fillRect(qrX + c * cell, qrY + r * cell, cell * 0.8, cell * 0.8);
      }
    }
  }

  ctx.restore();
}

/**
 * Paints the warm kraft carton wall texture with minimal Nearo branding and
 * an undistorted 1:1 shipping sticker.
 * Canvas aspect is matched 5:1 (2560x512 desktop / 1536x308 mobile) to the box perimeter:height ratio
 * so all typography, icons, and cards render with zero distortion.
 */
export function paintCategoryLabelTexture(
  category: CategoryColourway,
  isMobile: boolean
): THREE.CanvasTexture {
  const w = isMobile ? 1536 : 2560;
  const h = isMobile ? 308 : 512;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // 1. Warm corrugated kraft base matching the carton top & bottom seamlessly
  ctx.fillStyle = "#c8995e";
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical corrugated flute shading
  for (let x = 0; x < w; x += 6) {
    const shade = Math.sin((x / 6) * Math.PI * 0.5);
    ctx.fillStyle =
      shade > 0
        ? "rgba(255, 232, 195, 0.04)"
        : "rgba(72, 46, 18, 0.045)";
    ctx.fillRect(x, 0, 3, h);
  }

  // Organic paper speckles
  for (let i = 0; i < 4200; i++) {
    const px = (i * 197) % w;
    const py = (i * 113) % h;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(72, 46, 18, 0.07)" : "rgba(248, 226, 190, 0.06)";
    ctx.fillRect(px, py, 2, 1);
  }

  // 2. Front face spans u = 0.35 .. 0.65 (center x = w * 0.5)
  const frontLeft = w * 0.35;
  const frontWidth = w * 0.3;

  // Minimal Nearo brand stamp printed directly onto bottom-left of front kraft wall
  const markX = frontLeft + frontWidth * 0.14;
  const markY = h * 0.72;
  const markR = h * 0.065;
  drawNearoLogoMark(ctx, markX, markY, markR);

  ctx.fillStyle = "#17191c";
  ctx.font = `700 ${Math.round(h * 0.115)}px sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Nearo", markX + markR * 1.45, markY + 2);

  ctx.fillStyle = "rgba(23, 25, 28, 0.65)";
  ctx.font = `500 ${Math.round(h * 0.042)}px monospace`;
  ctx.fillText("HYPERLOCAL · 5 KM", markX - markR, markY + markR * 1.8);

  // Clean crisp white shipping sticker at upper-right of front face
  const stickerW = frontWidth * 0.56;
  const stickerH = h * 0.48;
  drawMinimalShippingLabel(
    ctx,
    frontLeft + frontWidth - stickerW - frontWidth * 0.07,
    h * 0.11,
    stickerW,
    stickerH,
    category
  );

  // 3. Subtle handling mark on right side face (u = 0.75)
  const rightCenter = w * 0.75;
  ctx.save();
  ctx.fillStyle = "rgba(23, 25, 28, 0.68)";
  ctx.font = `600 ${Math.round(h * 0.045)}px monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("INSPECT BEFORE PAYMENT", rightCenter, h * 0.76);
  ctx.strokeStyle = "rgba(23, 25, 28, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(rightCenter - w * 0.06, h * 0.70, w * 0.12, h * 0.12);
  ctx.restore();

  // 4. Back listing sheet at seam edges (x = 0 and x = w)
  ctx.textBaseline = "alphabetic";
  drawListingSheetAt(ctx, 0, w, h, category);
  drawListingSheetAt(ctx, w, w, h, category);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Warm corrugated kraft cardboard albedo texture matching natural shipping carton tones.
 */
export function createKraftCardboardAlbedoTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#c8995e";
    ctx.fillRect(0, 0, 512, 512);

    for (let x = 0; x < 512; x += 6) {
      const shade = Math.sin((x / 6) * Math.PI * 0.5) * 6;
      ctx.fillStyle =
        shade > 0
          ? `rgba(255, 232, 195, ${shade * 0.008})`
          : `rgba(72, 46, 18, ${Math.abs(shade) * 0.009})`;
      ctx.fillRect(x, 0, 3, 512);
    }

    for (let i = 0; i < 5500; i++) {
      const x = (i * 137) % 512;
      const y = (i * 293) % 512;
      ctx.fillStyle =
        i % 3 === 0 ? "rgba(82, 52, 20, 0.08)" : "rgba(245, 224, 188, 0.07)";
      ctx.fillRect(x, y, (i % 3) + 1, 1);
    }

    const edgeGrad = ctx.createRadialGradient(256, 256, 120, 256, 256, 360);
    edgeGrad.addColorStop(0, "rgba(0,0,0,0)");
    edgeGrad.addColorStop(1, "rgba(68, 42, 15, 0.1)");
    ctx.fillStyle = edgeGrad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Procedural roughness strip texture for matte kraft + semi-gloss sticker contrast.
 */
export function createBrushedRoughnessTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#c8c8c8";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const v = 190 + ((y * 23) % 24);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, 256, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Matte paper-fibre + corrugated flute bump texture for kraft cardboard.
 */
export function createKraftPaperBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 512, 512);

    for (let x = 0; x < 512; x += 6) {
      const v = Math.round(128 + Math.sin(x * 0.5) * 9);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, 0, 3, 512);
    }

    for (let i = 0; i < 4800; i++) {
      const x = (i * 73) % 512;
      const y = (i * 139) % 512;
      const v = 102 + ((i * 29) % 52);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 3, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Soft radial shadow plane texture under each parcel.
 */
export function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
    grad.addColorStop(0, "rgba(23, 25, 28, 0.34)");
    grad.addColorStop(0.55, "rgba(23, 25, 28, 0.12)");
    grad.addColorStop(1, "rgba(23, 25, 28, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

/**
 * Builds a bright, crisp, high-legibility 3D Phone screen showing the Bengaluru handover route & checklist.
 */
export function createPhoneScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Clean light editorial background matching the website
    ctx.fillStyle = "#faf9f6";
    ctx.fillRect(0, 0, 512, 1024);

    // Top status pill
    ctx.fillStyle = "#17191c";
    ctx.beginPath();
    ctx.roundRect(28, 44, 456, 72, 20);
    ctx.fill();

    ctx.fillStyle = "#ff4832";
    ctx.beginPath();
    ctx.arc(64, 80, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 22px monospace";
    ctx.textAlign = "left";
    ctx.fillText("RESERVED · 30m HOLD", 90, 88);

    // Light map card
    ctx.fillStyle = "#eef0f3";
    ctx.strokeStyle = "#d0d6dc";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(28, 138, 456, 360, 24);
    ctx.fill();
    ctx.stroke();

    // Subtle street grid
    ctx.strokeStyle = "rgba(23, 25, 28, 0.08)";
    ctx.lineWidth = 2;
    for (let x = 68; x < 460; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 150);
      ctx.lineTo(x, 486);
      ctx.stroke();
    }
    for (let y = 178; y < 486; y += 64) {
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(470, y);
      ctx.stroke();
    }

    // Meetup route arc
    ctx.strokeStyle = "#ff4832";
    ctx.lineWidth = 6;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(120, 410);
    ctx.quadraticCurveTo(256, 250, 390, 320);
    ctx.stroke();
    ctx.setLineDash([]);

    // Seller & Buyer pins
    ctx.fillStyle = "#17191c";
    ctx.beginPath();
    ctx.arc(120, 410, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ff4832";
    ctx.beginPath();
    ctx.arc(390, 320, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#17191c";
    ctx.font = "700 24px sans-serif";
    ctx.fillText("Third Wave Coffee, 100ft Rd", 48, 192);
    ctx.fillStyle = "#d42b16";
    ctx.font = "700 20px monospace";
    ctx.fillText("1.2 KM · MEET 6:30 PM", 48, 226);

    // Clean handover checklist cards
    const items = [
      { label: "1. Public spot agreed", done: true },
      { label: "2. Time lock active", done: true },
      { label: "3. Inspect quality", done: true },
      { label: "4. Pay & confirm", done: false },
    ];
    items.forEach((item, idx) => {
      const ry = 524 + idx * 102;
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = item.done ? "#17191c" : "#ff4832";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(28, ry, 456, 84, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = item.done ? "#17191c" : "#ff4832";
      ctx.beginPath();
      ctx.arc(72, ry + 42, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(item.done ? "✓" : "→", 63, ry + 49);

      ctx.fillStyle = "#17191c";
      ctx.font = "600 24px sans-serif";
      ctx.fillText(item.label, 106, ry + 50);
    });

    // Bottom confirm button
    ctx.fillStyle = "#ff4832";
    ctx.beginPath();
    ctx.roundRect(28, 938, 456, 56, 28);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("CONFIRM HANDOVER", 256, 974);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
