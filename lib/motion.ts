import { CustomEase } from "gsap/CustomEase";

/** One home for every ease in the site. */
export const EASE = {
  /** Sharp expo-out for reveals */
  reveal: "altitude.reveal",
  /** Soft ease-in-out for camera moves */
  camera: "altitude.camera",
  /** Quick out for UI */
  ui: "power3.out",
  /** Mask slides */
  mask: "altitude.mask",
} as const;

export const DURATION = { fast: 0.35, base: 0.8, slow: 1.4, camera: 2.2 } as const;

/** Stagger order for choreographed entries: label → headline → body → visual → CTA */
export const CHOREO = { label: 0, headline: 0.12, body: 0.32, visual: 0.45, cta: 0.6 } as const;

let done = false;
export function registerEases() {
  if (done) return;
  CustomEase.create("altitude.reveal", "M0,0 C0.08,0.82 0.17,1 1,1");
  CustomEase.create("altitude.camera", "M0,0 C0.45,0 0.2,1 1,1");
  CustomEase.create("altitude.mask", "M0,0 C0.7,0 0.1,1 1,1");
  done = true;
}

/** Motion (framer) presets */
export const spring = { type: "spring", stiffness: 380, damping: 30, mass: 0.7 } as const;
export const springSoft = { type: "spring", stiffness: 180, damping: 24 } as const;
/** CSS cubic-bezier equivalents for CSS transitions */
export const CSS_EASE = {
  reveal: "cubic-bezier(0.08, 0.82, 0.17, 1)",
  camera: "cubic-bezier(0.45, 0, 0.2, 1)",
} as const;
