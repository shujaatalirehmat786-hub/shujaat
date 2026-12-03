"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/lib/store";
import { Counter } from "@/components/ui/Counter";
import type { FunnelStage } from "@/content/types";

const FLAT = "M0 20 L800 20 L800 180 L0 180 Z";
const FUNNEL = "M0 0 L800 70 L800 130 L0 200 Z";

/** Impressions → Clicks → Leads → Customers. Shape morphs from bar to funnel (MorphSVG) as numbers count up. */
export function Funnel({ stages, caption }: { stages: FunnelStage[]; caption: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const reduced = useStore.getState().reducedMotion;
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 75%", once: true } });
      tl.to(".funnel-shape", { morphSVG: FUNNEL, duration: reduced ? 0 : 1.6, ease: "expo.inOut" }).fromTo(
        ".funnel-flow",
        { drawSVG: "0% 0%" },
        { drawSVG: "0% 100%", duration: reduced ? 0 : 1.2, stagger: 0.1 },
        "<0.4",
      );
    }, el);
    return () => ctx.revert();
  }, []);
  const rate = (i: number) => (i === 0 ? null : ((stages[i].value / stages[i - 1].value) * 100).toFixed(1));
  return (
    <div ref={ref} className="funnel">
      <svg viewBox="0 0 800 200" className="funnel-svg" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="fg" x1="0" x2="1">
            <stop offset="0" stopColor="var(--ion)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--ignition)" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path className="funnel-shape" d={FLAT} fill="url(#fg)" />
        {[60, 100, 140].map((y) => (
          <path
            key={y}
            className="funnel-flow"
            d={`M0 ${y} C 300 ${y}, 500 100, 800 100`}
            stroke="var(--ink)"
            strokeOpacity="0.4"
            fill="none"
            strokeDasharray="2 6"
          />
        ))}
        {[200, 400, 600].map((x) => (
          <line key={x} x1={x} x2={x} y1="0" y2="200" stroke="var(--line)" />
        ))}
      </svg>
      <ol className="funnel-stages">
        {stages.map((s, i) => (
          <li key={s.label}>
            <span className="mono muted">{s.label}</span>
            <span className="display funnel-num">
              <Counter value={s.value} />
            </span>
            {rate(i) && <span className="mono funnel-rate">{rate(i)}% ↓</span>}
          </li>
        ))}
      </ol>
      <p className="mono muted funnel-caption">{caption}</p>
    </div>
  );
}
