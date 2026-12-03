"use client";
import { useEffect } from "react";
import { useStore } from "@/lib/store";

const KEY = "altitude:motion";

/** Syncs OS preference + user override into the store and <html data-motion>. Call once (in providers). */
export function useReducedMotionSync() {
  const override = useStore((s) => s.motionOverride);
  const set = useStore((s) => s.set);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY) as "reduced" | "full" | null;
      if (saved) set({ motionOverride: saved });
    } catch {}
  }, [set]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const reduced = override === "reduced" || (override === "system" && mq.matches);
      set({ reducedMotion: reduced });
      document.documentElement.dataset.motion = reduced ? "reduced" : "full";
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [override, set]);
}

export function toggleReducedMotion() {
  const { reducedMotion, set } = useStore.getState();
  const next = reducedMotion ? "full" : "reduced";
  set({ motionOverride: next });
  try {
    localStorage.setItem(KEY, next);
  } catch {}
}

/** Read the effective reduced-motion flag */
export const useReducedMotion = () => useStore((s) => s.reducedMotion);
