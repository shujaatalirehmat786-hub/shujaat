"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useStore } from "@/lib/store";

/** A flight path draws itself on scroll; each stage ignites with a particle burst as the path reaches it. */
export function FlightPath({ count, children }: { count: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = useStore.getState().reducedMotion;
    const stages = el.querySelectorAll<HTMLElement>("[data-stage]");
    if (reduced) {
      stages.forEach((s) => s.classList.add("is-lit"));
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".fp-path",
        { drawSVG: "0%" },
        { drawSVG: "100%", ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 60%", scrub: 0.6 } },
      );
      stages.forEach((s) => {
        ScrollTrigger.create({
          trigger: s,
          start: "top 62%",
          onEnter: () => {
            s.classList.add("is-lit");
            const burst = s.querySelector(".ls-burst");
            if (!burst) return;
            for (let i = 0; i < 14; i++) {
              const p = document.createElement("i");
              burst.appendChild(p);
              const a = (i / 14) * Math.PI * 2;
              gsap.fromTo(
                p,
                { x: 0, y: 0, opacity: 1, scale: 1 },
                {
                  x: Math.cos(a) * gsap.utils.random(24, 60),
                  y: Math.sin(a) * gsap.utils.random(24, 60),
                  opacity: 0,
                  scale: 0.2,
                  duration: gsap.utils.random(0.6, 1.1),
                  ease: "expo.out",
                  onComplete: () => p.remove(),
                },
              );
            }
          },
          onLeaveBack: () => s.classList.remove("is-lit"),
        });
      });
    }, el);
    return () => ctx.revert();
  }, [count]);
  return (
    <div ref={ref} className="flight-path">
      <svg className="fp-svg" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
        <path className="fp-guide" d="M50 0 C 10 200, 90 300, 50 500 S 10 800, 50 1000" />
        <path className="fp-path" d="M50 0 C 10 200, 90 300, 50 500 S 10 800, 50 1000" />
      </svg>
      <ol className="ls-list">{children}</ol>
    </div>
  );
}
