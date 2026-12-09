/**
 * Single cached scroll & viewport state.
 * Updated ONLY inside Lenis scroll listener and debounced resize handler.
 * Per-frame code (R3F useFrame, velocity effect, director) reads ONLY this object
 * to avoid layout thrashing from reading window.scrollY / window.innerHeight.
 */
export const scrollState = {
  scrollY: 0,
  viewportHeight: 900,
  viewportWidth: 1440,
};

export function initScrollState(): void {
  if (typeof window === "undefined") return;
  scrollState.scrollY = window.scrollY || 0;
  scrollState.viewportHeight = window.innerHeight || 900;
  scrollState.viewportWidth = window.innerWidth || 1440;
}
