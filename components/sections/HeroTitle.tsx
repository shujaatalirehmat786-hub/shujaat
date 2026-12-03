"use client";
import { useEffect, useRef } from "react";
import { useStore } from "@/lib/store";
import { useKineticText } from "@/hooks/useKineticText";
import { gsap } from "@/lib/gsap";
import { EASE } from "@/lib/motion";

/** Hero h1 (the LCP element: server-rendered, never hidden by CSS). Kinetic reveal after pre-flight. */
export function HeroTitle({ first, rest }: { first: string; rest: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const ready = useStore((s) => s.heroReady);
  useKineticText(ref, { immediate: true, enabled: ready, delay: 0.05 });

  useEffect(() => {
    if (!ready) return;
    const reduced = useStore.getState().reducedMotion;
    const els = gsap.utils.toArray<HTMLElement>("[data-hero]");
    // transform/filter only: the copy is already painted (LCP-safe)
    const tw = gsap.fromTo(
      els,
      { y: reduced ? 0 : 18, filter: reduced ? "blur(0px)" : "blur(6px)" },
      {
        y: 0,
        filter: "blur(0px)",
        duration: reduced ? 0.01 : 1.2,
        ease: EASE.reveal,
        stagger: 0.12,
        delay: reduced ? 0 : 0.3,
        onStart: () => els.forEach((e) => (e.style.animation = "none")),
        // Settle on explicit `none`: clearing the props would hand control back to the CSS start state
        // (blur + offset), and the failsafe animation that resolves it has just been removed.
        onComplete: () =>
          els.forEach((e) => {
            e.style.transform = "none";
            e.style.filter = "none";
          }),
      },
    );
    return () => {
      tw.kill();
    };
  }, [ready]);

  return (
    <h1 ref={ref} id="hero-title" className="display display-xl hero-name" data-kinetic="hero" data-float="">
      <span className="hero-name-line">{first}</span> <span className="hero-name-line hero-name-rest">{rest}</span>
    </h1>
  );
}
