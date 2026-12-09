import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { resetRig, rig, type ParcelPose } from "./rig";
import { scrollState } from "./scrollState";

gsap.registerPlugin(ScrollTrigger);

type PoseMode = "desktop" | "mobile" | "shortMobile";

interface BeatPoseMap {
  hero: ParcelPose;
  story: ParcelPose;
  range: ParcelPose;
  radar: ParcelPose;
  dive: ParcelPose;
  spot: ParcelPose;
  read: ParcelPose;
  burst: ParcelPose;
  orbit: ParcelPose;
  phone: ParcelPose;
  handover: ParcelPose;
}

const POSE_SETS: Record<PoseMode, BeatPoseMap> = {
  desktop: {
    // Card left + switcher bottom-right -> parcel cleanly in upper-right open space above switcher
    hero: { x: 0.24, y: 0.17, s: 0.58, rx: 0.26, ry: -0.44, rz: -0.04 },
    // Card left -> parcel glides across to right half
    story: { x: 0.25, y: 0.02, s: 0.72, rx: 0.22, ry: 0.48, rz: 0.05 },
    // Multi-category recommerce -> parcel DEAD CENTER above 6 cards
    range: { x: 0.0, y: 0.04, s: 0.62, rx: 0.24, ry: Math.PI * 1.95, rz: -0.04 },
    // Card left -> parcel sweeps right and dives into Bengaluru map
    radar: { x: 0.25, y: 0.02, s: 0.70, rx: 0.30, ry: 0.42, rz: 0.05 },
    dive: { x: 0.26, y: -0.02, s: 0.56, rx: 0.46, ry: 0.90, rz: 0.09 },
    // Card left -> parcel turns back-side listing sheet on right
    read: { x: 0.25, y: 0.02, s: 0.80, rx: 0.05, ry: Math.PI - 0.16, rz: 0.02 },
    // Card right -> parcel sweeps to LEFT open space and keeps rotating
    spot: { x: -0.26, y: 0.02, s: 0.72, rx: 0.18, ry: Math.PI * 2 - 0.34, rz: -0.04 },
    burst: { x: -0.26, y: 0.02, s: 0.70, rx: 0.22, ry: Math.PI * 2 + 0.38, rz: -0.05 },
    // Card right -> parcel orbits cleanly on LEFT
    orbit: { x: -0.27, y: 0.02, s: 0.68, rx: 0.20, ry: Math.PI * 2 + 1.25, rz: 0.04 },
    // Card left -> parcel moves smoothly to center-right (+0.10) beside phone (+0.35)
    phone: { x: 0.10, y: -0.02, s: 0.54, rx: 0.14, ry: Math.PI * 2 + 0.30, rz: -0.02 },
    handover: { x: 0.10, y: -0.02, s: 0.54, rx: 0.14, ry: Math.PI * 2 + 0.12, rz: 0 },
  },
  mobile: {
    hero: { x: 0.0, y: 0.23, s: 0.44, rx: 0.24, ry: -0.42, rz: -0.03 },
    story: { x: 0.0, y: 0.25, s: 0.40, rx: 0.20, ry: 0.45, rz: 0.04 },
    range: { x: 0.0, y: 0.24, s: 0.42, rx: 0.22, ry: Math.PI * 1.9, rz: -0.03 },
    radar: { x: 0.0, y: 0.25, s: 0.40, rx: 0.28, ry: 0.38, rz: 0.04 },
    dive: { x: 0.0, y: 0.25, s: 0.35, rx: 0.42, ry: 0.82, rz: 0.06 },
    read: { x: 0.0, y: 0.25, s: 0.42, rx: 0.05, ry: Math.PI - 0.12, rz: 0.01 },
    spot: { x: 0.0, y: 0.25, s: 0.40, rx: 0.16, ry: Math.PI * 2 - 0.28, rz: -0.03 },
    burst: { x: 0.0, y: 0.25, s: 0.39, rx: 0.18, ry: Math.PI * 2 + 0.32, rz: -0.03 },
    orbit: { x: 0.0, y: 0.25, s: 0.38, rx: 0.18, ry: Math.PI * 2 + 1.15, rz: 0.03 },
    phone: { x: -0.14, y: 0.25, s: 0.36, rx: 0.12, ry: Math.PI * 2 + 0.34, rz: -0.02 },
    handover: { x: -0.12, y: 0.25, s: 0.38, rx: 0.14, ry: Math.PI * 2 + 0.16, rz: 0 },
  },
  shortMobile: {
    hero: { x: 0.0, y: 0.24, s: 0.38, rx: 0.24, ry: -0.40, rz: -0.02 },
    story: { x: 0.0, y: 0.26, s: 0.35, rx: 0.18, ry: 0.40, rz: 0.03 },
    range: { x: 0.0, y: 0.24, s: 0.36, rx: 0.20, ry: Math.PI * 1.9, rz: -0.02 },
    radar: { x: 0.0, y: 0.26, s: 0.34, rx: 0.26, ry: 0.35, rz: 0.03 },
    dive: { x: 0.0, y: 0.26, s: 0.30, rx: 0.40, ry: 0.80, rz: 0.05 },
    read: { x: 0.0, y: 0.26, s: 0.38, rx: 0.04, ry: Math.PI - 0.10, rz: 0.01 },
    spot: { x: 0.0, y: 0.26, s: 0.35, rx: 0.14, ry: Math.PI * 2 - 0.25, rz: -0.02 },
    burst: { x: 0.0, y: 0.26, s: 0.34, rx: 0.16, ry: Math.PI * 2 + 0.30, rz: -0.02 },
    orbit: { x: 0.0, y: 0.26, s: 0.34, rx: 0.16, ry: Math.PI * 2 + 1.10, rz: 0.02 },
    phone: { x: -0.12, y: 0.26, s: 0.32, rx: 0.10, ry: Math.PI * 2 + 0.30, rz: -0.02 },
    handover: { x: -0.10, y: 0.26, s: 0.33, rx: 0.12, ry: Math.PI * 2 + 0.14, rz: 0 },
  },
};

let masterTimeline: gsap.core.Timeline | null = null;
let masterTrigger: ScrollTrigger | null = null;

function pickPoseMode(): PoseMode {
  const vw = scrollState.viewportWidth;
  const vh = scrollState.viewportHeight;
  if (vw >= 1024) return "desktop";
  if (vh / Math.max(1, vw) < 1.95) return "shortMobile";
  return "mobile";
}

export function destroyDirector(): void {
  if (masterTrigger) {
    masterTrigger.kill();
    masterTrigger = null;
  }
  if (masterTimeline) {
    masterTimeline.kill();
    masterTimeline = null;
  }
}

export function buildDirector(): void {
  if (typeof window === "undefined") return;

  destroyDirector();
  resetRig();

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const mode = pickPoseMode();
  const poses = POSE_SETS[mode];

  Object.assign(rig.can, poses.hero);
  rig.intro = 1;

  if (prefersReduced) {
    return;
  }

  const vh = scrollState.viewportHeight;
  const docHeight = document.documentElement.scrollHeight;
  const maxScroll = Math.max(1, docHeight - vh);

  const stages = Array.from(
    document.querySelectorAll<HTMLElement>("[data-stage-beat]")
  );

  const isStickyMode =
    scrollState.viewportWidth >= 1024 && scrollState.viewportHeight >= 640;

  const getBeat = (name: string) => {
    const el = stages.find((s) => s.dataset.stageBeat === name);
    if (!el) return null;
    const top = el.offsetTop;
    const height = el.offsetHeight;
    const pinned = isStickyMode
      ? Math.max(1, height - vh)
      : Math.max(vh * 0.5, height);
    return { top, height, pinned };
  };

  const tl = gsap.timeline({ paused: true });

  // Continuous parcel choreography spanning the FULL height of every Stage (zero dead scroll zones)
  const bHero = getBeat("hero");
  const bStory = getBeat("story");
  const bRange = getBeat("range");
  const bMap = getBeat("map-dive");
  const bRead = getBeat("read");
  const bMatch = getBeat("smart-match");
  const bCompare = getBeat("compare");
  const bHandover = getBeat("handover");

  if (bHero && bStory) {
    tl.to(
      rig.can,
      {
        ...poses.story,
        duration: bStory.top - bHero.top + bStory.pinned * 0.4,
        ease: "none",
      },
      bHero.top
    );
  }

  if (bStory) {
    tl.to(
      rig,
      { story: 1, duration: bStory.pinned * 0.65, ease: "none" },
      bStory.top + bStory.pinned * 0.05
    );
    tl.to(
      rig,
      { story: 0, duration: bStory.pinned * 0.25, ease: "none" },
      bStory.top + bStory.pinned * 0.78
    );
  }

  // Story -> Centered Category Tour
  if (bStory && bRange) {
    tl.to(
      rig.can,
      {
        ...poses.range,
        duration: bRange.top + bRange.pinned * 0.9 - (bStory.top + bStory.pinned * 0.4),
        ease: "none",
      },
      bStory.top + bStory.pinned * 0.4
    );
    tl.to(
      rig,
      { range: 1, duration: bRange.pinned * 0.9, ease: "none" },
      bRange.top
    );
    tl.to(
      rig,
      { range: 0, duration: bRange.pinned * 0.1, ease: "none" },
      bRange.top + bRange.pinned * 0.92
    );
  }

  // Categories -> Radar & Bengaluru Map Dive
  if (bRange && bMap) {
    tl.to(
      rig.can,
      {
        ...poses.radar,
        duration: bMap.top + bMap.pinned * 0.25 - (bRange.top + bRange.pinned * 0.9),
        ease: "none",
      },
      bRange.top + bRange.pinned * 0.9
    );
    tl.to(
      rig,
      { radar: 1, duration: bMap.pinned * 0.35, ease: "none" },
      bMap.top
    );
    tl.to(
      rig.can,
      {
        ...poses.dive,
        duration: bMap.pinned * 0.65,
        ease: "none",
      },
      bMap.top + bMap.pinned * 0.25
    );
    tl.to(
      rig,
      { dive: 1, duration: bMap.pinned * 0.45, ease: "none" },
      bMap.top + bMap.pinned * 0.25
    );
    tl.to(
      rig,
      { deep: 1, duration: bMap.pinned * 0.4, ease: "none" },
      bMap.top + bMap.pinned * 0.5
    );
    tl.to(
      rig,
      { radar: 0, dive: 0, deep: 0, duration: bMap.pinned * 0.18, ease: "none" },
      bMap.top + bMap.pinned * 0.9
    );
  }

  // Map Dive -> Read Listing (Safety & Condition)
  if (bMap && bRead) {
    tl.to(
      rig.can,
      {
        ...poses.read,
        duration: bRead.top + bRead.pinned * 0.35 - (bMap.top + bMap.pinned * 0.9),
        ease: "none",
      },
      bMap.top + bMap.pinned * 0.9
    );
    tl.to(
      rig,
      { read: 1, duration: bRead.pinned * 0.25, ease: "none" },
      bRead.top + bRead.pinned * 0.05
    );
    tl.to(
      rig,
      { readLineH: 1, duration: bRead.pinned * 0.6, ease: "none" },
      bRead.top + bRead.pinned * 0.2
    );
    tl.to(
      rig,
      { read: 0, readLineH: 0, duration: bRead.pinned * 0.18, ease: "none" },
      bRead.top + bRead.pinned * 0.85
    );
  }

  // Read -> Smart Match (Spot -> Burst)
  if (bRead && bMatch) {
    tl.to(
      rig.can,
      {
        ...poses.spot,
        duration: bMatch.top + bMatch.pinned * 0.25 - (bRead.top + bRead.pinned * 0.6),
        ease: "none",
      },
      bRead.top + bRead.pinned * 0.6
    );
    tl.to(
      rig,
      { spot: 1, duration: bMatch.pinned * 0.25, ease: "none" },
      bMatch.top
    );
    tl.to(
      rig.can,
      {
        ...poses.burst,
        duration: bMatch.pinned * 0.65,
        ease: "none",
      },
      bMatch.top + bMatch.pinned * 0.25
    );
    tl.to(
      rig,
      { burst: 1, pop: 1, duration: bMatch.pinned * 0.42, ease: "none" },
      bMatch.top + bMatch.pinned * 0.25
    );
    tl.to(
      rig,
      { match: 1, duration: bMatch.pinned * 0.35, ease: "none" },
      bMatch.top + bMatch.pinned * 0.55
    );
    tl.to(
      rig,
      { spot: 0, burst: 0, pop: 0, match: 0, duration: bMatch.pinned * 0.16, ease: "none" },
      bMatch.top + bMatch.pinned * 0.9
    );
  }

  // Smart Match -> Comparison Orbit
  if (bMatch && bCompare) {
    tl.to(
      rig.can,
      {
        ...poses.orbit,
        duration: bCompare.top + bCompare.pinned * 0.7 - (bMatch.top + bMatch.pinned * 0.9),
        ease: "none",
      },
      bMatch.top + bMatch.pinned * 0.9
    );
    tl.to(
      rig,
      { orbit: 1, hold: 1, duration: bCompare.pinned * 0.55, ease: "none" },
      bCompare.top + bCompare.pinned * 0.08
    );
    tl.to(
      rig,
      { orbit: 0, hold: 0, duration: bCompare.pinned * 0.2, ease: "none" },
      bCompare.top + bCompare.pinned * 0.85
    );
  }

  // Comparison -> Handover (Phone + Reserve + Arc) -> Exit before How It Works
  if (bCompare && bHandover) {
    tl.to(
      rig.can,
      {
        ...poses.phone,
        duration: bHandover.top + bHandover.pinned * 0.35 - (bCompare.top + bCompare.pinned * 0.7),
        ease: "none",
      },
      bCompare.top + bCompare.pinned * 0.7
    );
    tl.to(
      rig,
      { reserve: 1, phone: 1, phoneY: 0, duration: bHandover.pinned * 0.35, ease: "none" },
      bHandover.top + bHandover.pinned * 0.05
    );
    tl.to(
      rig.can,
      {
        ...poses.handover,
        duration: bHandover.pinned * 0.5,
        ease: "none",
      },
      bHandover.top + bHandover.pinned * 0.35
    );
    tl.to(
      rig,
      { handover: 1, duration: bHandover.pinned * 0.45, ease: "none" },
      bHandover.top + bHandover.pinned * 0.45
    );
    tl.to(
      rig,
      {
        reserve: 0,
        phone: 0,
        handover: 0,
        sceneOpacity: 0,
        phoneY: -0.75,
        duration: bHandover.pinned * 0.2,
        ease: "none",
      },
      bHandover.top + bHandover.pinned * 0.82
    );
  }

  const howItWorksEl = document.getElementById("how-it-works");
  if (howItWorksEl) {
    tl.set(rig, { sceneOpacity: 0 }, howItWorksEl.offsetTop);
  }

  tl.set({}, {}, maxScroll);

  masterTimeline = tl;
  masterTrigger = ScrollTrigger.create({
    animation: tl,
    start: 0,
    end: maxScroll,
    scrub: true,
    invalidateOnRefresh: true,
  });
}
