"use client";
import { useEffect, useRef } from "react";
import { useStore } from "@/lib/store";
import { windowed, sstep } from "./sceneMath";

/**
 * Illustrated CSS/SVG fallback scene (low GPU tier, reduced motion, and the first paint before WebGL).
 * Layers fade with altitude: skyline → cloud bank → stars → Earth limb.
 */
export function ScenePoster() {
  const city = useRef<HTMLDivElement>(null);
  const clouds = useRef<HTMLDivElement>(null);
  const stars = useRef<HTMLDivElement>(null);
  const earth = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      useStore.subscribe((s, prev) => {
        if (s.altitude === prev.altitude) return; // ignore pointer/velocity updates
        const a = s.altitude;
        if (city.current) {
          city.current.style.opacity = String(windowed(a, -1, 0, 600, 2600));
          city.current.style.transform = `translateY(${Math.min(a, 3000) * 0.08}px)`;
        }
        if (clouds.current) {
          const o = windowed(a, 5000, 8500, 12500, 16500);
          clouds.current.style.opacity = String(o);
          // hidden → drift animations paused. A data attribute, not a `[style*=…]` selector: attribute selectors on
          // `style` make every inline-style write on the page re-match descendants (a full-page restyle cost).
          const hidden = o <= 0.001;
          if (hidden !== "hidden" in clouds.current.dataset) {
            clouds.current.style.visibility = hidden ? "hidden" : "visible";
            if (hidden) clouds.current.dataset.hidden = "";
            else delete clouds.current.dataset.hidden;
          }
        }
        if (stars.current) stars.current.style.opacity = String(sstep(16000, 45000, a));
        if (earth.current) earth.current.style.opacity = String(sstep(75000, 96000, a));
      }),
    [],
  );

  return (
    <div className="scene-poster" aria-hidden="true">
      <div ref={stars} className="poster-stars" style={{ opacity: 0 }} />
      <div ref={clouds} className="poster-clouds" data-hidden="" style={{ opacity: 0, visibility: "hidden" }}>
        <span />
        <span />
        <span />
        <span />
      </div>
      <div ref={earth} className="poster-earth" style={{ opacity: 0 }} />
      <div ref={city} className="poster-city">
        <svg viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="pc-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a1c12" stopOpacity="0" />
              <stop offset="1" stopColor="#ff5a1f" stopOpacity="0.18" />
            </linearGradient>
            <pattern id="pc-w" width="10" height="12" patternUnits="userSpaceOnUse">
              <rect x="3" y="3" width="3" height="4" fill="#ffb37a" opacity="0.55" />
            </pattern>
          </defs>
          <rect y="200" width="1440" height="160" fill="url(#pc-g)" />
          {Array.from({ length: 64 }).map((_, i) => {
            const w = 14 + ((i * 37) % 26);
            const x = i * 22.5;
            const c = 1 - Math.abs(i - 32) / 32;
            const h = 30 + ((i * 53) % 70) + c * c * 190;
            return (
              <g key={i}>
                <rect x={x} y={360 - h} width={w} height={h} fill="#20161a" stroke="rgba(242,239,232,0.12)" strokeWidth="0.6" />
                <rect x={x} y={360 - h} width={w} height={h} fill="url(#pc-w)" opacity={0.3 + (i % 3) * 0.2} />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
