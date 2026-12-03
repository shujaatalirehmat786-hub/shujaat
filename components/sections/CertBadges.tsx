"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/lib/store";
import type { Certification } from "@/content/types";

/** Certification badges drift in from the haze and lock into place. */
export function CertBadges({ certs, pending }: { certs: Certification[]; pending: string }) {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || useStore.getState().reducedMotion) return;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".cert");
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      tl.from(items, {
        x: () => gsap.utils.random(-160, 160),
        y: () => gsap.utils.random(-80, 80),
        rotation: () => gsap.utils.random(-25, 25),
        opacity: 0,
        filter: "blur(8px)",
        duration: 1.6,
        ease: "expo.out",
        stagger: 0.12,
      }).to(items, { scale: 1.06, duration: 0.12, yoyo: true, repeat: 1, stagger: 0.12 }, "-=0.4");
    }, el);
    return () => ctx.revert();
  }, []);
  if (!certs.length) return null;
  return (
    <ul ref={ref} className="cert-list">
      {certs.map((c) => (
        <li key={c.id} className={`cert ${c.placeholder ? "is-pending" : ""}`} data-float="">
          <svg viewBox="0 0 48 48" className="cert-seal" aria-hidden="true">
            <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeDasharray="3 3" />
            <circle cx="24" cy="24" r="15" fill="none" stroke="currentColor" />
            <path d="M17 24l5 5 9-10" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span>
            <span className="cert-name">{c.name}</span>
            <span className="mono muted cert-issuer">{c.placeholder ? pending : `${c.issuer} · ${c.issued}`}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
