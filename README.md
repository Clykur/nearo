# Nearo — Scroll-Driven 3D Hyperlocal Recommerce Site

Awwwards-calibre scroll-driven 3D marketing website for **Nearo** (placeholder name), a multi-category hyperlocal recommerce marketplace launching neighbourhood by neighbourhood in Bengaluru.

## Stack

- **Next.js 15** (App Router) + **TypeScript** + **Tailwind CSS v4**
- **Lenis** (`lerp: 0.085`, `wheelMultiplier: 0.95`, `syncTouch: false`, `autoRaf: false`) ticked first via GSAP
- **GSAP + ScrollTrigger** (one pixel-scrubbed timeline driving a single mutable `rig`)
- **Three.js + `@react-three/fiber` + `@react-three/drei`** (fixed transparent WebGL `<Canvas>` with `NeutralToneMapping`, `Lightformer` environment, procedural 3-mesh parcel, adaptive DPR via `PerformanceMonitor`)
- **Self-hosted Variable Fonts** via `@fontsource-variable` + `next/font/local`: `Anybody` (`wdth` axis 50–150 for scroll-velocity text stretch), `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono`

## Architecture

- `src/lib/scrollState.ts`: Single cached `{ scrollY, viewportHeight, viewportWidth }` updated only on Lenis scroll and debounced resize (zero layout reads in per-frame loops).
- `src/lib/rig.ts`: Single mutable `rig` singleton (`can`, `intro`..`handover`, `phoneY`, `readLineH`, `velocity`, `pointerX/Y`).
- `src/lib/director.ts`: Pixel-scrubbed GSAP timeline + ScrollTrigger (`desktop`, `mobile`, `shortMobile` pose sets; 180ms debounced resize ignoring height-only mobile URL-bar resizes).
- `src/hooks/useVelocityFx.ts`: Scroll-velocity skew (`±2.5°`) + `font-variation-settings: "wdth"` stretch applied strictly via `IntersectionObserver` (`rootMargin: 25%`), disabled under `prefers-reduced-motion`.
- `src/components/Stage.tsx`: `<Stage height={vh} back={...} front={...}>` sticky `100svh` back/front panels sandwiching the fixed `<Canvas>`.
- `src/components/Scene/`: `NearoCanvas.tsx`, `ParcelRig.tsx`, `SceneLighting.tsx`, `BeatEffects.tsx`.
- `src/lib/parcelTexture.ts`: Runtime `CanvasTexture` painter (2048×1316 desktop / 62% phones) rendering one category parcel per animation frame, including back **LISTING SHEET** and QR code.

## 3D Asset Credits

- **Nearo Pickup Parcel (3-mesh)**: Built procedurally in Three.js (`src/components/Scene/ParcelRig.tsx`) with custom perimeter-wrapped UV `labelWall`, kraft paper-fibre `shoulder`, and `onBeforeCompile` ambient-occluded `hardware` (`corner caps`, `eyelet`, `pin tab`, `base feet`). Zero external stock GLBs required (CC0 / bespoke to this repository).

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How to Customise

1. **Brand name & copy**: Edit `BRAND` in `src/config/brand.ts` (`"Nearo"` -> `"ReNear"`, `"Looply"`, `"Relocal"`, `"Closely"`).
2. **Categories & colourways**: Edit `CATEGORY_COLOURWAYS` in `src/config/categories.ts`.
3. **Theme colours**: Edit CSS custom properties in `src/app/globals.css`.
4. **Waitlist backend**: Connect Supabase, Resend, or Google Sheets in `src/app/api/waitlist/route.ts`.

## Deploy to Vercel

Push to GitHub/GitLab/Bitbucket and import into [Vercel](https://vercel.com/new) (Next.js auto-detected).
