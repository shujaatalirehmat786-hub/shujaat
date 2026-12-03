"use client";
import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useStore } from "@/lib/store";

type LenisWindow = Window & { __lenis?: Lenis };

/** Lenis synced to GSAP's ticker and ScrollTrigger. Disabled under reduced motion. */
export function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = useStore((s) => s.reducedMotion);

  useEffect(() => {
    if (reduced) return; // previous instance (if any) was destroyed in cleanup
    const l = new Lenis({ autoRaf: false, lerp: 0.09, wheelMultiplier: 1, touchMultiplier: 1.4 });
    const onScroll = () => {
      ScrollTrigger.update();
      useStore.getState().set({ velocity: l.velocity });
    };
    l.on("scroll", onScroll);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as LenisWindow).__lenis = l;
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      delete (window as LenisWindow).__lenis;
    };
  }, [reduced]);

  return <>{children}</>;
}

/** Current Lenis instance (null under reduced motion or before mount). Read it inside effects/handlers. */
export const getLenis = () => (typeof window === "undefined" ? null : ((window as LenisWindow).__lenis ?? null));

/** Scroll to a target with Lenis when available, native otherwise. */
export function scrollToTarget(target: string | number | HTMLElement, opts: { duration?: number; immediate?: boolean } = {}) {
  const l = getLenis();
  if (l) {
    l.scrollTo(target, { duration: opts.duration ?? 1.6, immediate: opts.immediate, easing: (t) => 1 - Math.pow(1 - t, 4) });
    return;
  }
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : typeof target === "number" ? null : target;
  const top = typeof target === "number" ? target : el ? el.getBoundingClientRect().top + window.scrollY : 0;
  window.scrollTo({ top, behavior: opts.immediate ? "auto" : "smooth" });
}
