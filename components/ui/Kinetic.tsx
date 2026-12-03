"use client";
import { useRef, type ElementType, type ReactNode } from "react";
import { useKineticText } from "@/hooks/useKineticText";

interface Props {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** "hero" plays as soon as `play` is true; "scroll" reveals on enter */
  mode?: "hero" | "scroll";
  play?: boolean;
  delay?: number;
  id?: string;
  /** joins zero-gravity mode */
  float?: boolean;
}

/** Server-rendered heading text upgraded with a kinetic reveal and cursor-proximity weight. */
export function Kinetic({ as: Tag = "h2", children, className = "", mode = "scroll", play = true, delay = 0, id, float = true }: Props) {
  const ref = useRef<HTMLElement>(null);
  useKineticText(ref, { immediate: mode === "hero", delay, enabled: play });
  return (
    <Tag ref={ref} id={id} className={className} data-kinetic={mode} data-float={float ? "" : undefined}>
      {children}
    </Tag>
  );
}
