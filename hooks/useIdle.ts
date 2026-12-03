"use client";
import { useEffect } from "react";
import { useStore } from "@/lib/store";

/** Flags the visitor idle after `ms` with no input. */
export function useIdleSync(ms = 20000) {
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const set = useStore.getState().set;
    const wake = () => {
      if (useStore.getState().idle) set({ idle: false });
      clearTimeout(t);
      t = setTimeout(() => set({ idle: true }), ms);
    };
    const evs = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;
    evs.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    wake();
    return () => {
      clearTimeout(t);
      evs.forEach((e) => window.removeEventListener(e, wake));
    };
  }, [ms]);
}

export const useIdle = () => useStore((s) => s.idle);
