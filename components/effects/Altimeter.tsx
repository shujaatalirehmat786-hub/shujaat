"use client";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";
import { scrollToTarget } from "@/hooks/useLenis";
import { formatAltitude } from "@/lib/altitude";
import type { NavSection } from "@/content/types";

/**
 * Fixed instrument tape (left rail on desktop, slim top bar on mobile).
 * Live altitude readout + section ticks that jump on click. Doubles as scroll progress.
 */
export function Altimeter({ sections }: { sections: NavSection[] }) {
  const num = useRef<HTMLSpanElement>(null);
  const numM = useRef<HTMLSpanElement>(null);
  const needle = useRef<HTMLDivElement>(null);
  const tape = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const n = sections.length - 1;
    let lastTxt = "";
    return useStore.subscribe((s, prev) => {
      // the store also carries pointer/velocity updates; only react to what this instrument shows
      if (s.altitude === prev.altitude && s.progress === prev.progress && s.section === prev.section) return;
      const txt = formatAltitude(s.altitude);
      if (txt !== lastTxt) {
        lastTxt = txt;
        if (num.current) num.current.textContent = txt;
        if (numM.current) numM.current.textContent = txt;
      }
      // needle position: piecewise by section so ticks line up with labels
      let i = 0;
      for (let k = 0; k < sections.length; k++) if (s.altitude >= sections[k].altitude) i = k;
      const a0 = sections[i].altitude;
      const a1 = sections[Math.min(i + 1, n)].altitude;
      const f = a1 > a0 ? (s.altitude - a0) / (a1 - a0) : 0;
      const pos = Math.min(1, (i + f) / n);
      if (needle.current) needle.current.style.transform = `translateY(${pos * 100}cqh)`;
      if (tape.current) tape.current.style.transform = `translateY(${(s.altitude / 40) % 40}px)`;
      if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`;
      setActive((prev) => (prev === s.section ? prev : s.section));
    });
  }, [sections]);

  return (
    <nav className="altimeter" aria-label="Altimeter: jump to section" data-chrome>
      <div className="alt-readout">
        <span className="mono muted">ALT</span>
        <span ref={num} className="alt-num" aria-hidden="true">
          0
        </span>
        <span className="mono muted">M</span>
      </div>
      <div className="alt-track">
        <div className="alt-tape" aria-hidden="true">
          <div ref={tape} className="alt-tape-inner" />
        </div>
        <ol className="alt-marks">
          {sections.map((s, i) => (
            <li key={s.id} style={{ top: `${(i / (sections.length - 1)) * 100}%` }}>
              <button
                type="button"
                className="alt-mark"
                aria-current={active === i ? "location" : undefined}
                onClick={() => {
                  scrollToTarget(`#${s.id}`, { duration: 2 });
                  document.getElementById(s.id)?.focus({ preventScroll: true });
                }}
                data-cursor={s.label.toUpperCase()}
              >
                <span className="alt-mark-tick" aria-hidden="true" />
                <span className="alt-mark-label">
                  <span className="mono">{s.index}</span> {s.label}
                  <span className="mono muted"> · {formatAltitude(s.altitude)} m</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div ref={needle} className="alt-needle" aria-hidden="true" />
      </div>
      {/* Mobile: slim top bar */}
      <div className="alt-mobile" aria-hidden="true">
        <div ref={bar} className="alt-mobile-bar" />
        <span className="mono">
          {sections[active]?.index} {sections[active]?.label}
        </span>
        <span className="mono">
          ALT <span ref={numM}>0</span> M
        </span>
      </div>
    </nav>
  );
}
