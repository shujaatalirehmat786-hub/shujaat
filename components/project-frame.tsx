import Image from "next/image";
import { useState } from "react";
import source from "../data/projects.json";
import s from "../app/showcase.module.css";

export const projects = [...source]
  .sort((a, b) => (a.featured ?? Infinity) - (b.featured ?? Infinity))
  .map((entry, i) => ({
    ...entry,
    number: String(i + 1).padStart(2, "0"),
    domain: new URL(entry.url).hostname.replace(/^www\./, ""),
    category: entry.category === "Real estate" ? "Real Estate" : entry.category,
  }));

export type Project = (typeof projects)[number];

export function Arrow({ direction = "out" }: { direction?: "out" | "left" | "right" }) {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 12h17m-7-7 7 7-7 7"
        transform={`rotate(${direction === "out" ? -45 : direction === "left" ? 180 : 0} 12 12)`} />
    </svg>
  );
}

export function ProjectFrame({ project, expanded = false }: { project: Project; expanded?: boolean }) {
  const [failed, setFailed] = useState(false);
  const photo = project.image && !failed;
  return (
    <div className={s.frame} data-frame="">
      {photo ? (
        <>
          <div className={s.chrome}>
            <span aria-hidden="true" className={s.dots}><i /><i /><i /></span>
            <span>{project.domain}</span>
            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor">
              <rect x="1.5" y="2.5" width="13" height="11" rx="1.5" />
              <path d="M1.5 6h13M5 6v7.5" />
            </svg>
          </div>
          <div className={s.screen}>
            <Image unoptimized src={project.image} alt={`${project.name} homepage`}
              width={1440} height={900} loading={expanded ? "eager" : "lazy"} decoding="async"
              onError={() => setFailed(true)} draggable={false} />
          </div>
        </>
      ) : (
        <div className={s.letterpress}>
          <span aria-hidden="true" className={s.orbit} />
          <span>{project.name}</span>
        </div>
      )}
      {!expanded && (
        <span aria-hidden="true" className={s.hint}>
          View Project
          <svg width="15" height="15" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" fill="none">
            <path d="M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4" />
          </svg>
        </span>
      )}
    </div>
  );
}
