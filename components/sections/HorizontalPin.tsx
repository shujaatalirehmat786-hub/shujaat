"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/lib/store";

/** Pins the section and converts vertical scroll into horizontal travel (desktop). Mobile: swipe row. */
export function HorizontalPin({ header, children }: { header: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const reduced = useStore.getState().reducedMotion;
      const dist = () => Math.max(0, tr.scrollWidth - window.innerWidth + 120);
      const tween = gsap.to(tr, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: reduced ? true : 0.7,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      // icons draw as each card slides in
      tr.querySelectorAll<HTMLElement>(".mission-card").forEach((card) => {
        gsap.fromTo(
          card.querySelectorAll(".mi-path"),
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            duration: 1.2,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 85%", once: true },
          },
        );
      });
      return () => tween.scrollTrigger?.kill();
    });
    mm.add("(max-width: 1023px)", () => {
      tr.querySelectorAll<HTMLElement>(".mission-card").forEach((card) => {
        gsap.fromTo(
          card.querySelectorAll(".mi-path"),
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 1.2, stagger: 0.08, scrollTrigger: { trigger: card, start: "top 85%", once: true } },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="hpin">
      <div className="shell">{header}</div>
      <ul ref={track} className="hpin-track" tabIndex={0} aria-label="Missions. Scroll horizontally">
        {children}
      </ul>
    </div>
  );
}
