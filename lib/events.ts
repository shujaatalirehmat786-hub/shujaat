"use client";
/** Tiny cross-component event bus for global systems. */
export type AltitudeEvent = "palette:open" | "terminal:open" | "beacon:open" | "book:open" | "dive" | "zerog:toggle";
export const emit = (e: AltitudeEvent) => window.dispatchEvent(new CustomEvent(`altitude:${e}`));
export const on = (e: AltitudeEvent, fn: () => void) => {
  const h = () => fn();
  window.addEventListener(`altitude:${e}`, h);
  return () => window.removeEventListener(`altitude:${e}`, h);
};

/** A request made before its (lazily mounted) system existed; consumed by that system on mount. */
let queued: AltitudeEvent | null = null;
export const queue = (e: AltitudeEvent) => (queued = e);
export const consume = (e: AltitudeEvent) => {
  if (queued !== e) return false;
  queued = null;
  return true;
};
