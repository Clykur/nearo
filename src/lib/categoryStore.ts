import { CATEGORY_COLOURWAYS } from "@/config/categories";

export interface ExperienceStoreState {
  activeCategoryIndex: number;
  smartMatchIndex: 1 | 2;
  direction: 1 | -1;
  ready: boolean;
  entered: boolean;
}

type Listener = (state: ExperienceStoreState) => void;

const state: ExperienceStoreState = {
  activeCategoryIndex: 1, // Start on Footwear (White Sneakers UK 8)
  smartMatchIndex: 1, // Footwear (Sneakers UK 8) by default in Smart Match
  direction: 1,
  ready: false,
  entered: false,
};

const listeners = new Set<Listener>();

function notify() {
  for (const listener of listeners) {
    listener({ ...state });
  }
}

export function getExperienceState(): ExperienceStoreState {
  return state;
}

export function subscribeExperience(listener: Listener): () => void {
  listeners.add(listener);
  listener({ ...state });
  return () => {
    listeners.delete(listener);
  };
}

export function setActiveCategory(index: number, dir?: 1 | -1): void {
  const len = CATEGORY_COLOURWAYS.length;
  const wrapped = ((index % len) + len) % len;
  if (wrapped === state.activeCategoryIndex) return;

  if (dir) {
    state.direction = dir;
  } else {
    const forward = (wrapped - state.activeCategoryIndex + len) % len;
    const backward = (state.activeCategoryIndex - wrapped + len) % len;
    state.direction = forward <= backward ? 1 : -1;
  }
  state.activeCategoryIndex = wrapped;

  if (typeof document !== "undefined") {
    const cat = CATEGORY_COLOURWAYS[wrapped];
    document.documentElement.style.setProperty("--parcel-accent", cat.colors.field);
  }

  notify();
}

export function setSmartMatchCategory(index: 1 | 2): void {
  if (state.smartMatchIndex === index) return;
  state.smartMatchIndex = index;
  notify();
}

export function stepActiveCategory(delta: 1 | -1): void {
  setActiveCategory(state.activeCategoryIndex + delta, delta);
}

export function setSceneReady(ready: boolean): void {
  if (state.ready === ready) return;
  state.ready = ready;
  notify();
}

export function setPreloaderEntered(entered: boolean): void {
  if (state.entered === entered) return;
  state.entered = entered;
  notify();
}
