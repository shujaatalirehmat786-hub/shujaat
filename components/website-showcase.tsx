"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Action } from "./site-header";
import { Arrow, ProjectFrame, projects, type Project } from "./project-frame";
import ProjectPreview from "./project-preview";
import shared from "../app/portfolio.module.css";
import s from "../app/showcase.module.css";

const categories = ["All", ...Array.from(new Set(projects.map(project => project.category)))];
const easing = "cubic-bezier(.2,.72,.2,1)";
type FilterProps = { active: string; onSelect: (category: string) => void };
type CardProps = { project: Project; onOpen: (trigger: HTMLButtonElement) => void };

export function ProjectFilters({ active, onSelect }: FilterProps) {
  return (
    <div role="group" aria-label="Filter websites by industry" className={s.filters} data-enter="">
      {categories.map(category => (
        <button type="button" key={category} aria-pressed={category === active}
          onClick={() => onSelect(category)}>
          {category}
        </button>
      ))}
    </div>
  );
}

export function ProjectCard({ project, onOpen, featured = false }: CardProps & { featured?: boolean }) {
  return (
    <article className={s.card} data-project={project.domain}
      data-feature={featured ? project.featured : undefined} data-enter="">
      <ProjectFrame project={project} />
      <div className={s.caption}>
        <div>
          <p className={shared.date}>{project.number} / {project.category}</p>
          <h3>
            <button type="button" aria-label={`Preview ${project.name}`} aria-haspopup="dialog"
              onClick={event => onOpen(event.currentTarget)}>
              <span>{project.image ? project.name : project.domain}</span>
            </button>
          </h3>
        </div>
        <a className={s.external} href={project.url} target="_blank" rel="noreferrer"
          aria-label={`Visit ${project.domain} (opens in a new tab)`} title={`Visit ${project.domain}`}>
          <Arrow />
        </a>
      </div>
    </article>
  );
}

export function FeaturedProject(props: CardProps) {
  return <ProjectCard {...props} featured />;
}

function reveal(element: HTMLElement, delay: number) {
  element.animate([
    { opacity: 0, transform: "translateY(20px)" },
    { opacity: 1, transform: "translateY(0)" },
  ], { duration: 480, delay, easing, fill: "backwards" });
}

export default function WebsiteShowcase() {
  const section = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const entrances = useRef<IntersectionObserver | null>(null);
  const [category, setCategory] = useState("All");
  const [preview, setPreview] = useState<{ index: number; trigger: HTMLButtonElement } | null>(null);
  const visible = category === "All" ? projects : projects.filter(project => project.category === category);

  useEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!motion.matches && entry.boundingClientRect.bottom > 0) {
          reveal(entry.target as HTMLElement, delay);
          delay += 70;
        }
      }
    });
    entrances.current = observer;
    section.current!.querySelectorAll("[data-enter]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  function filter(next: string) {
    if (next === category) return;
    entrances.current?.disconnect();
    if (!Element.prototype.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCategory(next);
      return;
    }
    // Keep each matching project moving from its previous grid position.
    const cards = () => grid.current!.querySelectorAll<HTMLElement>("[data-project]");
    const before = new Map<string, DOMRect>();
    cards().forEach(el => before.set(el.dataset.project!, el.getBoundingClientRect()));
    cards().forEach(el => el.getAnimations().forEach(animation => animation.cancel()));
    flushSync(() => setCategory(next));
    cards().forEach((el, i) => {
      const to = el.getBoundingClientRect();
      if (to.top > innerHeight || to.bottom < 0) return;
      const from = before.get(el.dataset.project!);
      if (!from || from.top > innerHeight || from.bottom < 0) {
        reveal(el, Math.min(i, 4) * 45);
        return;
      }
      const x = from.left - to.left;
      const y = from.top - to.top;
      el.animate([
        { transform: `translate(${x}px,${y}px) scale(${from.width / to.width})` },
        { transform: "none" },
      ], { duration: 450, easing });
    });
  }

  return (
    <section ref={section} id="projects" className={s.showcase} aria-labelledby="projects-title">
      <div data-enter="">
        <div className={s.kicker}>
          <p className={shared.label}>02.1 / Selected Projects</p>
          <span className={s.rule} aria-hidden="true" />
          <span className={shared.date} role="status" aria-atomic="true">
            {String(visible.length).padStart(2, "0")} {visible.length === 1 ? "Website" : "Websites"}
          </span>
        </div>
        <div className={s.heading}>
          <h2 id="projects-title">Selected<br />Websites.</h2>
          <p>A selection of websites I've worked on across education, <span className="whitespace-nowrap">e-commerce</span>, real estate, tourism and business services.</p>
        </div>
      </div>
      <ProjectFilters active={category} onSelect={filter} />
      <div ref={grid} className={s.grid}>
        {visible.map((project, index) => {
          const Card = category === "All" && project.featured ? FeaturedProject : ProjectCard;
          return <Card key={project.domain} project={project} onOpen={trigger => setPreview({ index, trigger })} />;
        })}
        <div className={s.invitation} data-enter="">
          <p>Your project could be next.</p>
          <Action href="#contact">Let's build something together</Action>
        </div>
      </div>
      {preview && <ProjectPreview projects={visible} initial={preview.index} trigger={preview.trigger}
        onClose={() => setPreview(null)} />}
    </section>
  );
}
