"use client";
import { scrollToTarget } from "@/hooks/useLenis";

export function ScrollCue({ label }: { label: string }) {
  return (
    <button type="button" className="scroll-cue mono" onClick={() => scrollToTarget("#flight-log")}>
      <span className="scroll-cue-line" aria-hidden="true" />
      {label}
    </button>
  );
}
