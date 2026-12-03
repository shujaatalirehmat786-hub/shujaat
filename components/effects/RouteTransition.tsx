"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { useStore } from "@/lib/store";

/**
 * GSAP fallback for browsers without the View Transitions API: a cloud-burst wipe that
 * clears on every route change. When VT is supported, React's <ViewTransition> + CSS iris handles it.
 */
export function RouteTransition() {
  const pathname = usePathname();
  const first = useRef(true);
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    const supportsVT = typeof document !== "undefined" && "startViewTransition" in document;
    if (supportsVT || useStore.getState().reducedMotion || !el.current) return;
    const tl = gsap.timeline();
    tl.set(el.current, { autoAlpha: 1, clipPath: "circle(150% at 50% 50%)" })
      .fromTo(
        el.current.querySelectorAll(".rt-puff"),
        { scale: 1.4, opacity: 1 },
        { scale: 0.2, opacity: 0, duration: 0.9, stagger: 0.04, ease: EASE.reveal },
        0,
      )
      .to(el.current, { clipPath: "circle(0% at 50% 50%)", duration: 0.8, ease: EASE.camera }, 0.1)
      .set(el.current, { autoAlpha: 0 });
    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <div ref={el} className="route-transition" aria-hidden="true">
      {Array.from({ length: 9 }).map((_, i) => (
        <span key={i} className="rt-puff" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }} />
      ))}
    </div>
  );
}
