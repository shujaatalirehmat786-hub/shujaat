"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

interface Node {
  id: string;
  label: string;
  role: string;
  tools: string[];
}

/** Live delivery diagram: nodes joined by animated packet streams. Hover/focus explains each node. */
export function DeliveryDiagram({ nodes, label }: { nodes: Node[]; label: string }) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const node = nodes[active];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".dd-node", {
        opacity: 0,
        y: 30,
        stagger: 0.07,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 75%", once: true },
      });
      gsap.from(".dd-wire", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 75%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="delivery" ref={ref}>
      <p className="mono muted dd-caption">{label}</p>
      <div className="dd-track">
        <span className="dd-wire" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <i key={i} className="dd-lane" style={{ animationDelay: `${i * -0.7}s` }}>
              <i className="dd-packet" />
            </i>
          ))}
        </span>
        <ol className="dd-nodes">
          {nodes.map((n, i) => (
            <li key={n.id}>
              <button
                type="button"
                className={`dd-node ${i === active ? "is-active" : ""}`}
                aria-pressed={i === active}
                aria-controls="dd-info"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                data-float=""
              >
                <span className="dd-dot" aria-hidden="true" />
                <span className="mono dd-index">N{String(i + 1).padStart(2, "0")}</span>
                <span className="dd-label">{n.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div id="dd-info" className="dd-info panel" aria-live="polite">
        <p className="mono muted">
          NODE {String(active + 1).padStart(2, "0")} / {String(nodes.length).padStart(2, "0")}
        </p>
        <p className="dd-role">{node.role}</p>
        <ul className="chips">
          {node.tools.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
