"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useStore } from "@/lib/store";
import { detectGpuTier } from "@/hooks/useGpuTier";
import { ScenePoster } from "./ScenePoster";
import type { GlobeArc } from "./DotGlobe";

const Experience = dynamic(() => import("./Experience"), { ssr: false });

/**
 * Persistent home-page scene. The illustrated poster renders first and the hero headline is the LCP element.
 * WebGL (three.js + GPU tiering) boots only on the visitor's first interaction, or once the page has been idle
 * for a moment after the pre-flight, so it never competes with first paint or input.
 * Low tier and reduced motion keep the poster.
 */
export function SceneHost({ origin, arcs }: { origin: { lat: number; lon: number }; arcs: GlobeArc[] }) {
  const tier = useStore((s) => s.gpuTier);
  const reduced = useStore((s) => s.reducedMotion);
  const heroReady = useStore((s) => s.heroReady);
  const [boot, setBoot] = useState(false);

  useEffect(() => {
    if (boot || !heroReady) return;
    const go = () => setBoot(true);
    const evs = ["pointermove", "pointerdown", "wheel", "touchstart", "keydown", "scroll"] as const;
    evs.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    // desktop (fine pointer) also boots after a short idle; touch devices wait for the first touch/scroll
    const fine = window.matchMedia("(pointer: fine)").matches;
    const t = fine ? setTimeout(() => (ric ? ric(go, { timeout: 2000 }) : go()), 3200) : undefined;
    return () => {
      clearTimeout(t);
      evs.forEach((e) => window.removeEventListener(e, go));
    };
  }, [boot, heroReady]);

  useEffect(() => {
    if (boot && tier === 0) void detectGpuTier();
  }, [boot, tier]);

  const gl = boot && tier >= 2 && !reduced;
  return (
    <>
      <ScenePoster />
      {gl && <Experience origin={origin} arcs={arcs} />}
    </>
  );
}
