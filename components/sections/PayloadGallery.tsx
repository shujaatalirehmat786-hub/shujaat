"use client";
import { useEffect, useMemo, useRef, useState, ViewTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap, Flip, ScrollTrigger } from "@/lib/gsap";
import { useStore } from "@/lib/store";
import type { Discipline, Project } from "@/content/types";

interface Props {
  projects: Project[];
  copy: { all: string; filters: Record<Discipline, string>; view: string; pending: string };
  search?: boolean;
  searchLabel?: string;
  emptyLabel?: string;
  /** the gallery is above the fold (e.g. /work): load the first cover eagerly, it is the LCP image */
  eagerFirst?: boolean;
}

/**
 * Curved payload gallery. Cards tilt with their position (a gently curved surface) and bend with
 * scroll velocity; hover = liquid ripple + RGB-split edge + spec label. Filters re-layout with GSAP Flip.
 * Images morph into the case-study hero via a shared <ViewTransition>.
 */
export function PayloadGallery({ projects, copy, search = false, searchLabel = "Search", emptyLabel = "No results", eagerFirst = false }: Props) {
  const [filter, setFilter] = useState<Discipline | "all">("all");
  const [query, setQuery] = useState("");
  const grid = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) => (filter === "all" || p.disciplines.includes(filter)) && (!q || [p.title, p.client, p.summary, ...p.stack].join(" ").toLowerCase().includes(q)),
    );
  }, [projects, filter, query]);

  const capture = () => {
    if (grid.current) flipState.current = Flip.getState(grid.current.querySelectorAll(".payload"));
  };

  useEffect(() => {
    if (!flipState.current || !grid.current) return;
    const reduced = useStore.getState().reducedMotion;
    Flip.from(flipState.current, {
      duration: reduced ? 0 : 0.8,
      ease: "expo.out",
      scale: true,
      absolute: true,
      stagger: 0.03,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.9, duration: 0.4 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
    flipState.current = null;
  }, [visible]);

  // curved surface: cards rotate around X as they cross the viewport
  useEffect(() => {
    const el = grid.current;
    if (!el || useStore.getState().reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".payload-media").forEach((m) => {
        gsap.fromTo(
          m,
          { rotateX: 10, z: -60 },
          { rotateX: -10, z: -60, ease: "none", scrollTrigger: { trigger: m, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    }, el);
    return () => ctx.revert();
  }, [visible.length]);

  const filters: (Discipline | "all")[] = ["all", "web", "cloud", "wordpress", "marketing"];

  return (
    <div className="payload-gallery">
      <div className="payload-controls">
        <div className="chips" role="group" aria-label="Filter payloads">
          {filters.map((f) => (
            <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => (capture(), setFilter(f))}>
              {f === "all" ? copy.all : copy.filters[f]}
            </button>
          ))}
        </div>
        {search && (
          <label className="payload-search">
            <span className="sr-only">{searchLabel}</span>
            <input type="search" placeholder={searchLabel} value={query} onChange={(e) => (capture(), setQuery(e.target.value))} />
          </label>
        )}
      </div>
      <ul ref={grid} className="payload-grid">
        {visible.map((p, i) => (
          <li key={p.slug} className={`payload ${i % 3 === 0 ? "is-wide" : ""}`} data-flip-id={p.slug}>
            <Link href={`/work/${p.slug}`} className="payload-link" data-cursor={copy.view}>
              <div className="payload-media-wrap" data-velocity="">
                <ViewTransition name={`payload-${p.slug}`} share="morph" default="none">
                  <div className="payload-media">
                    <Image
                      src={p.cover.src}
                      alt={p.cover.alt}
                      width={p.cover.width}
                      height={p.cover.height}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="payload-img"
                      loading={eagerFirst && i === 0 ? "eager" : undefined}
                      fetchPriority={eagerFirst && i === 0 ? "high" : undefined}
                    />
                    <Image
                      src={p.cover.src}
                      alt=""
                      aria-hidden="true"
                      width={p.cover.width}
                      height={p.cover.height}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="payload-img payload-rgb r"
                    />
                    <Image
                      src={p.cover.src}
                      alt=""
                      aria-hidden="true"
                      width={p.cover.width}
                      height={p.cover.height}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="payload-img payload-rgb b"
                    />
                  </div>
                </ViewTransition>
                <span className="payload-spec mono" aria-hidden="true">
                  <span>STACK {p.stack.slice(0, 3).join(" / ")}</span>
                  <span>YEAR {p.year}</span>
                  <span>ROLE {p.role}</span>
                </span>
              </div>
              <div className="payload-meta">
                <span className="mono muted">
                  P-{String(i + 1).padStart(2, "0")} · {p.client}
                </span>
                <h3 className="payload-title">{p.title}</h3>
                <p className="muted payload-summary">{p.summary}</p>
                {p.needsDetail && <span className="tag-sample">{copy.pending}</span>}
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {!visible.length && <p className="mono muted">{emptyLabel}</p>}
    </div>
  );
}
