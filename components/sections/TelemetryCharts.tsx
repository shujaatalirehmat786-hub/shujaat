"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/lib/store";

/** Animates the dashboard: lines draw (DrawSVG), Lighthouse rings sweep red → green, bars grow. */
export function TelemetryCharts({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || useStore.getState().reducedMotion) return;
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: "top 70%", once: true };
      const tl = gsap.timeline({ scrollTrigger: st, defaults: { ease: "expo.out" } });
      tl.fromTo(".tm-line", { drawSVG: "0%" }, { drawSVG: "100%", duration: 2 })
        .fromTo(".tm-area", { opacity: 0 }, { opacity: 1, duration: 1 }, 0.6)
        .fromTo(".tm-pt", { scale: 0, transformOrigin: "center" }, { scale: 1, stagger: 0.05, duration: 0.4 }, 0.3)
        .fromTo(
          ".tm-bar",
          { scaleX: 0 },
          { scaleX: (i, t: HTMLElement) => Number(getComputedStyle(t).getPropertyValue("--v")) || 1, duration: 1.4, stagger: 0.2 },
          0.2,
        )
        .fromTo(".tm-uptime span", { scaleY: 0 }, { scaleY: 1, stagger: 0.015, duration: 0.5 }, 0.3);
      el.querySelectorAll<HTMLElement>(".lh-rings li").forEach((li, i) => {
        const before = Number(li.dataset.before);
        const after = Number(li.dataset.after);
        const ring = li.querySelector<SVGCircleElement>(".lh-ring")!;
        const score = li.querySelector<HTMLElement>(".lh-score")!;
        const o = { v: before };
        const color = (v: number) => (v < 50 ? "#FF4E42" : v < 90 ? "#FFA400" : "#0CCE6B");
        gsap.set(ring, { strokeDasharray: `${before} 100`, stroke: color(before) });
        score.textContent = String(before);
        tl.to(
          o,
          {
            v: after,
            duration: 1.8,
            ease: "power2.inOut",
            onUpdate: () => {
              ring.style.strokeDasharray = `${o.v} 100`;
              ring.style.stroke = color(o.v);
              score.textContent = String(Math.round(o.v));
            },
          },
          0.4 + i * 0.12,
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return <div ref={ref}>{children}</div>;
}
