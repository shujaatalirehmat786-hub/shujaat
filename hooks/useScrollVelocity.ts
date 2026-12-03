"use client";
import { useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/lib/store";

/**
 * Smoothed scroll velocity → skew / stretch on visible [data-velocity] media, relaxing to rest.
 * Writes only transforms (compositor-only, no blur repaint) to on-screen elements, never a :root variable.
 */
export function useScrollVelocity() {
  useEffect(() => {
    const visible = new Set<HTMLElement>();
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target as HTMLElement) : visible.delete(e.target as HTMLElement))),
    );
    const observed = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll<HTMLElement>("[data-velocity]").forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          io.observe(el);
        }
      });
    scan();
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    let smoothed = 0;
    let last = 0;
    let lastY = window.scrollY;
    const tick = () => {
      const { reducedMotion, velocity } = useStore.getState();
      const y = window.scrollY;
      const raw = velocity || y - lastY;
      lastY = y;
      const target = reducedMotion ? 0 : gsap.utils.clamp(-1, 1, raw / 60);
      smoothed += (target - smoothed) * 0.12;
      if (Math.abs(smoothed) < 0.002) smoothed = 0;
      if (smoothed === last) return;
      last = smoothed;
      const a = Math.abs(smoothed);
      const tf = smoothed ? `skewY(${(smoothed * 3).toFixed(3)}deg) scaleY(${(1 + a * 0.06).toFixed(4)})` : "";
      visible.forEach((el) => {
        el.style.transform = tf;
      });
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
