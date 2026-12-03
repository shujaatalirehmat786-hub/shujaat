"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/lib/store";

interface Copy {
  checks: readonly string[];
  countdown: readonly string[];
  ignition: string;
  skip: string;
}

/**
 * Pre-flight sequence (~1.2s, first visit per session, skippable).
 * Server-rendered so it covers the hero before paint; the boot script hides it on repeat visits.
 */
export function Preloader({ copy }: { copy: Copy }) {
  const root = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    const set = useStore.getState().set;
    const el = root.current;
    if (html.dataset.preflight === "done" || !el) {
      set({ heroReady: true });
      return;
    }
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    html.style.overflow = "hidden";
    lenis?.stop();

    const finish = () => {
      try {
        sessionStorage.setItem("altitude:preflight", "1");
      } catch {}
      html.dataset.preflight = "done";
      html.style.overflow = "";
      (window as unknown as { __lenis?: { start: () => void } }).__lenis?.start();
      set({ heroReady: true });
    };

    const q = gsap.utils.selector(el);
    const tl = gsap.timeline({ onComplete: finish });
    tlRef.current = tl;
    tl.from(q(".pf-check"), { opacity: 0, x: -12, duration: 0.18, stagger: 0.14, ease: "power2.out" })
      .to(q(".pf-tick"), { opacity: 1, duration: 0.01, stagger: 0.14 }, 0.12)
      .fromTo(q(".pf-count"), { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, duration: 0.12, stagger: { each: 0.22 }, ease: "power3.out" }, 0.75)
      .to(q(".pf-count"), { opacity: 0, duration: 0.08, stagger: 0.22 }, 0.95)
      .fromTo(q(".pf-ignite"), { opacity: 0, letterSpacing: "0.6em" }, { opacity: 1, letterSpacing: "0.2em", duration: 0.3 }, 1.42)
      .fromTo(q(".pf-flash"), { scaleX: 0 }, { scaleX: 1, duration: 0.28, ease: "expo.out" }, 1.6)
      .to(q(".pf-top"), { yPercent: -100, duration: 0.65, ease: "expo.inOut" }, 1.82)
      .to(q(".pf-bottom"), { yPercent: 100, duration: 0.65, ease: "expo.inOut" }, 1.82)
      .to(q(".pf-flash"), { scaleY: 30, opacity: 0, duration: 0.5 }, 1.85)
      .set(el, { display: "none" });
    // The sequence is authored at a leisurely pace; play it at 2× so first-visit content appears in ~1.2s.
    tl.timeScale(2);

    const skip = (e: KeyboardEvent) => (e.key === "Escape" || e.key === "Enter" || e.key === " ") && tl.progress(1);
    window.addEventListener("keydown", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      tl.kill();
      html.style.overflow = "";
    };
  }, []);

  return (
    <div ref={root} className="preloader" role="status" aria-label="Loading">
      <div className="pf-top" />
      <div className="pf-bottom" />
      <div className="pf-flash" aria-hidden="true" />
      <div className="pf-content">
        <ul className="pf-list mono" aria-hidden="true">
          {copy.checks.map((c) => (
            <li key={c} className="pf-check">
              <span>{c}</span>
              <span className="pf-dots" />
              <span className="pf-tick">✓</span>
            </li>
          ))}
        </ul>
        <div className="pf-countdown display" aria-hidden="true">
          {copy.countdown.map((c) => (
            <span key={c} className="pf-count">
              {c}
            </span>
          ))}
          <span className="pf-ignite mono">{copy.ignition}</span>
        </div>
        <button type="button" className="pf-skip mono link-u" onClick={() => tlRef.current?.progress(1)}>
          {copy.skip} ↵
        </button>
      </div>
    </div>
  );
}
