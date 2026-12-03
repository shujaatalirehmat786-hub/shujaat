"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useBundle } from "@/lib/bundle";
import { copyText, toast } from "@/lib/toast";
import { track } from "@/lib/analytics";
import { emit, on } from "@/lib/events";

/** "Available for missions" status pill → quick contact panel. */
export function Beacon() {
  const { profile, copy } = useBundle();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => on("beacon:open", () => setOpen(true)), []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), btn.current?.focus());
    const click = (e: MouseEvent) => {
      if (!panel.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", click);
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", click);
    };
  }, [open]);

  const copyEmail = async () => {
    if (await copyText(profile.email)) toast(copy.orbit.copied);
    track("email_copied", { location: "beacon" });
  };

  return (
    <div className="beacon">
      {open && (
        <div ref={panel} id="beacon-panel" role="dialog" aria-label={copy.beacon.title} className="beacon-panel">
          <p className="mono muted">{copy.beacon.title}</p>
          <p className="beacon-detail">{profile.availability.detail}</p>
          <button type="button" className="beacon-row" onClick={copyEmail} data-cursor={copy.cursor.copy}>
            <span className="mono">{copy.beacon.email}</span>
            <span>{profile.email}</span>
          </button>
          <button type="button" className="beacon-row" onClick={() => (setOpen(false), emit("book:open"))}>
            <span className="mono">{copy.beacon.book}</span>
            <span aria-hidden="true">↗</span>
          </button>
          <Link href="/contact" className="beacon-row" onClick={() => setOpen(false)}>
            <span className="mono">{copy.beacon.brief}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
      <button
        ref={btn}
        type="button"
        className="beacon-pill"
        aria-expanded={open}
        aria-controls="beacon-panel"
        onClick={() => setOpen((o) => !o)}
        data-cursor={open ? copy.beacon.close : copy.cursor.open}
      >
        <span className={`beacon-dot ${profile.availability.available ? "is-live" : ""}`} aria-hidden="true" />
        <span className="mono">{profile.availability.available ? profile.availability.label : "Fully booked"}</span>
      </button>
    </div>
  );
}
