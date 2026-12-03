"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/lib/store";

/** Precision reticle with live x/y readout; expands + labels over interactive elements. Fine pointers only. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || !ring.current || !dot.current) return;
    const root = document.documentElement;
    root.dataset.cursor = "on";
    const r = ring.current;
    const d = dot.current;
    const rx = gsap.quickTo(r, "x", { duration: 0.35, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.35, ease: "power3.out" });
    const dx = gsap.quickTo(d, "x", { duration: 0.08 });
    const dy = gsap.quickTo(d, "y", { duration: 0.08 });
    let shown = false;

    const move = (e: PointerEvent) => {
      if (!shown) {
        gsap.to([r, d], { autoAlpha: 1, duration: 0.3 });
        shown = true;
      }
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
      if (readout.current)
        readout.current.textContent = `X${String(Math.round(e.clientX)).padStart(4, "0")} Y${String(Math.round(e.clientY)).padStart(4, "0")}`;
      useStore.getState().set({ pointer: { x: e.clientX, y: e.clientY, nx: (e.clientX / innerWidth) * 2 - 1, ny: -(e.clientY / innerHeight) * 2 + 1 } });
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const labelled = t?.closest<HTMLElement>("[data-cursor]");
      const interactive = t?.closest("a, button, [role='button'], input, textarea, select, label, summary");
      const text = labelled?.dataset.cursor ?? "";
      r.dataset.state = labelled ? "label" : interactive ? "hover" : "idle";
      if (label.current) label.current.textContent = text;
    };
    const leave = () => {
      gsap.to([r, d], { autoAlpha: 0, duration: 0.2 });
      shown = false;
    };
    const down = () => gsap.to(r, { scale: 0.85, duration: 0.15 });
    const up = () => gsap.to(r, { scale: 1, duration: 0.4, ease: "elastic.out(1,0.5)" });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      delete root.dataset.cursor;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      gsap.killTweensOf([r, d]);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={ring} className="reticle" data-state="idle" aria-hidden="true">
        <svg viewBox="0 0 40 40" className="reticle-svg">
          <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M20 0v8M20 32v8M0 20h8M32 20h8" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span ref={label} className="reticle-label" />
        <span ref={readout} className="reticle-readout" />
      </div>
      <div ref={dot} className="reticle-dot" aria-hidden="true" />
    </>
  );
}
