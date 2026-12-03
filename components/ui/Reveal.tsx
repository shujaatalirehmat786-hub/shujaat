"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { EASE, CHOREO } from "@/lib/motion";
import { useStore } from "@/lib/store";

/**
 * Choreographed entry for a block. Children tagged data-reveal="label|headline|body|visual|cta"
 * enter in that order. Reduced motion → simple fade.
 */
export function Reveal({
  children,
  className = "",
  as: Tag = "div",
  start = "top 80%",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "header" | "section" | "article";
  start?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const reduced = useStore.getState().reducedMotion;
      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.reveal, duration: 1.1 } });
      (Object.keys(CHOREO) as (keyof typeof CHOREO)[]).forEach((k) => {
        const items = el.querySelectorAll(`[data-reveal="${k}"]`);
        if (!items.length) return;
        if (reduced) tl.fromTo(items, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0);
        else
          tl.fromTo(
            items,
            { opacity: 0, y: k === "visual" ? 60 : 28, clipPath: k === "visual" ? "inset(18% 0 0 0)" : "inset(0 0 0 0)" },
            { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)", stagger: 0.08, clearProps: "clipPath" },
            CHOREO[k],
          );
      });
      ScrollTrigger.create({ trigger: el, start, once: true, onEnter: () => tl.play() });
    }, el);
    return () => ctx.revert();
  }, [start]);
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
