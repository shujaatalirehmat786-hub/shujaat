"use client";
import { useEffect, useRef } from "react";
import { useStore } from "@/lib/store";

/** A drifting capsule the cursor can nudge: simple inertial physics, no WebGL needed. */
export function LostCapsule() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const s = { x: innerWidth * 0.68, y: innerHeight * 0.42, vx: 0.25, vy: -0.15, r: 0, vr: 0.08 };
    let raf = 0;
    const push = (px: number, py: number, f = 1) => {
      const dx = s.x - px;
      const dy = s.y - py;
      const d = Math.hypot(dx, dy);
      if (d < 180) {
        const k = ((180 - d) / 180) * 0.9 * f;
        s.vx += (dx / (d || 1)) * k;
        s.vy += (dy / (d || 1)) * k;
        s.vr += (Math.random() - 0.5) * k;
      }
    };
    const move = (e: PointerEvent) => push(e.clientX, e.clientY);
    const tick = () => {
      const reduced = useStore.getState().reducedMotion;
      if (!reduced) {
        s.x += s.vx;
        s.y += s.vy;
        s.r += s.vr;
        s.vx *= 0.995;
        s.vy *= 0.995;
        s.vr *= 0.99;
        const w = el.offsetWidth / 2;
        if (s.x < w || s.x > innerWidth - w) s.vx *= -1;
        if (s.y < w || s.y > innerHeight - w) s.vy *= -1;
        s.x = Math.min(Math.max(s.x, w), innerWidth - w);
        s.y = Math.min(Math.max(s.y, w), innerHeight - w);
      }
      el.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%) rotate(${s.r}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div className="lost-space" aria-hidden="true">
      <div className="poster-stars" />
      <div ref={ref} className="capsule" data-cursor="NUDGE">
        <svg viewBox="0 0 120 160">
          <rect x="30" y="8" width="60" height="16" rx="6" fill="var(--graphite)" />
          <path d="M20 40 Q20 24 36 24 H84 Q100 24 100 40 V128 Q100 150 78 150 H42 Q20 150 20 128 Z" fill="var(--paper)" />
          <rect x="34" y="40" width="52" height="40" rx="18" fill="#0b1240" stroke="var(--ion)" strokeWidth="3" />
          <path d="M44 52 q8 -6 16 0" stroke="var(--ion)" strokeWidth="2" fill="none" opacity="0.7" />
          <rect x="40" y="96" width="40" height="18" rx="3" fill="var(--ignition)" />
          <circle cx="50" cy="105" r="3" fill="var(--paper)" />
          <circle cx="70" cy="105" r="3" fill="var(--aurora)" />
          <path d="M100 80 C130 70 120 30 104 20" stroke="var(--graphite)" strokeWidth="2" fill="none" strokeDasharray="4 4" />
        </svg>
      </div>
    </div>
  );
}
