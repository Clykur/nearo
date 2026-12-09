/**
 * Central mutable rig singleton.
 * Driven by one pixel-scrubbed GSAP timeline; read every frame by R3F and DOM beats.
 * Never store this in React state to avoid per-frame re-renders.
 */
export interface ParcelPose {
  x: number; // viewport width fraction (-0.5..0.5, 0 = center)
  y: number; // viewport height fraction (-0.5..0.5, 0 = center)
  s: number; // scale relative to viewport height
  rx: number; // radians
  ry: number; // radians
  rz: number; // radians
}

export interface RigState {
  can: ParcelPose;
  intro: number;
  productMode: number;
  story: number;
  range: number;
  radar: number;
  dive: number;
  deep: number;
  spot: number;
  read: number;
  burst: number;
  pop: number;
  orbit: number;
  hold: number;
  match: number;
  phone: number;
  reserve: number;
  handover: number;
  sceneOpacity: number;
  phoneY: number;
  phoneH: number;
  readLineH: number;
  velocity: number;
  pointerX: number;
  pointerY: number;
}

export const RIG_DEFAULTS: Readonly<RigState> = {
  can: { x: 0, y: 0.02, s: 1, rx: 0.26, ry: -0.46, rz: -0.04 },
  intro: 0,
  productMode: 1,
  story: 0,
  range: 0,
  radar: 0,
  dive: 0,
  deep: 0,
  spot: 0,
  read: 0,
  burst: 0,
  pop: 0,
  orbit: 0,
  hold: 0,
  match: 0,
  phone: 0,
  reserve: 0,
  handover: 0,
  sceneOpacity: 1,
  phoneY: -0.65,
  phoneH: 0.64,
  readLineH: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
};

export const rig: RigState = {
  can: { ...RIG_DEFAULTS.can },
  intro: 0,
  productMode: 1,
  story: 0,
  range: 0,
  radar: 0,
  dive: 0,
  deep: 0,
  spot: 0,
  read: 0,
  burst: 0,
  pop: 0,
  orbit: 0,
  hold: 0,
  match: 0,
  phone: 0,
  reserve: 0,
  handover: 0,
  sceneOpacity: 1,
  phoneY: RIG_DEFAULTS.phoneY,
  phoneH: RIG_DEFAULTS.phoneH,
  readLineH: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
};

export function resetRig(): void {
  rig.can.x = RIG_DEFAULTS.can.x;
  rig.can.y = RIG_DEFAULTS.can.y;
  rig.can.s = RIG_DEFAULTS.can.s;
  rig.can.rx = RIG_DEFAULTS.can.rx;
  rig.can.ry = RIG_DEFAULTS.can.ry;
  rig.can.rz = RIG_DEFAULTS.can.rz;

  rig.intro = 0;
  rig.productMode = 1;
  rig.story = 0;
  rig.range = 0;
  rig.radar = 0;
  rig.dive = 0;
  rig.deep = 0;
  rig.spot = 0;
  rig.read = 0;
  rig.burst = 0;
  rig.pop = 0;
  rig.orbit = 0;
  rig.hold = 0;
  rig.match = 0;
  rig.phone = 0;
  rig.reserve = 0;
  rig.handover = 0;
  rig.sceneOpacity = 1;
  rig.phoneY = RIG_DEFAULTS.phoneY;
  rig.phoneH = RIG_DEFAULTS.phoneH;
  rig.readLineH = 0;
}
