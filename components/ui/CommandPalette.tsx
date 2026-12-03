"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Command } from "cmdk";
import { useBundle } from "@/lib/bundle";
import { consume, emit, on } from "@/lib/events";
import { copyText, toast } from "@/lib/toast";
import { track } from "@/lib/analytics";
import { scrollToTarget } from "@/hooks/useLenis";
import { toggleReducedMotion } from "@/hooks/useReducedMotion";
import { toggleSound } from "@/components/effects/SoundSystem";
import { useStore } from "@/lib/store";
import { formatAltitude } from "@/lib/altitude";

/** Mission Control: ⌘K / Ctrl+K command palette. */
export function CommandPalette() {
  const { sections, pages, copy, profile } = useBundle();
  const [open, setOpen] = useState(() => consume("palette:open"));
  const router = useRouter();
  const pathname = usePathname();
  const sound = useStore((s) => s.sound);
  const reduced = useStore((s) => s.reducedMotion);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", key);
    const off = on("palette:open", () => setOpen(true));
    return () => {
      window.removeEventListener("keydown", key);
      off();
    };
  }, []);

  useEffect(() => {
    useStore.getState().set({ paletteOpen: open });
  }, [open]);

  const run = (fn: () => void) => {
    setOpen(false);
    setTimeout(fn, 60);
  };

  const goSection = (id: string) =>
    run(() => {
      if (pathname === "/") scrollToTarget(`#${id}`);
      else router.push(`/#${id}`);
    });

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Mission Control command palette"
      className="cmdk"
      overlayClassName="cmdk-overlay"
      contentClassName="cmdk-content"
    >
      <div className="cmdk-head">
        <span className="mono muted">MISSION CONTROL</span>
        <kbd className="mono">ESC</kbd>
      </div>
      <Command.Input placeholder={copy.palette.placeholder} className="cmdk-input" />
      <Command.List className="cmdk-list" data-lenis-prevent>
        <Command.Empty className="cmdk-empty">{copy.palette.empty}</Command.Empty>
        <Command.Group heading={copy.palette.groups.sections}>
          {sections.map((s) => (
            <Command.Item key={s.id} value={`${s.label} ${s.layer}`} onSelect={() => goSection(s.id)}>
              <span className="mono muted">{s.index}</span>
              <span>{s.label}</span>
              <span className="mono muted cmdk-right">{formatAltitude(s.altitude)} m</span>
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading={copy.palette.groups.pages}>
          {pages.map((p) => (
            <Command.Item key={p.href} value={`page ${p.label}`} onSelect={() => run(() => router.push(p.href))}>
              <span className="mono muted">↗</span>
              <span>{p.label}</span>
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading={copy.palette.groups.actions}>
          <Command.Item
            value={copy.palette.copyEmail}
            onSelect={() =>
              run(async () => {
                if (await copyText(profile.email)) toast(copy.orbit.copied);
                track("email_copied", { location: "palette" });
              })
            }
          >
            <span className="mono muted">@</span>
            <span>{copy.palette.copyEmail}</span>
          </Command.Item>
          <Command.Item
            value={copy.palette.downloadCv}
            onSelect={() =>
              run(() => {
                track("cv_download", { location: "palette" });
                if (profile.cvPdf) window.open(profile.cvPdf, "_blank");
                else router.push("/cv");
              })
            }
          >
            <span className="mono muted">↓</span>
            <span>{copy.palette.downloadCv}</span>
          </Command.Item>
          <Command.Item value={copy.palette.bookCall} onSelect={() => run(() => emit("book:open"))}>
            <span className="mono muted">☎</span>
            <span>{copy.palette.bookCall}</span>
          </Command.Item>
          <Command.Item value={copy.palette.toggleSound} onSelect={() => run(toggleSound)}>
            <span className="mono muted">♪</span>
            <span>{copy.palette.toggleSound}</span>
            <span className="mono muted cmdk-right">{sound ? "ON" : "OFF"}</span>
          </Command.Item>
          <Command.Item value={copy.palette.toggleMotion} onSelect={() => run(toggleReducedMotion)}>
            <span className="mono muted">◐</span>
            <span>{copy.palette.toggleMotion}</span>
            <span className="mono muted cmdk-right">{reduced ? "REDUCED" : "FULL"}</span>
          </Command.Item>
          <Command.Item value={copy.palette.openTerminal} onSelect={() => run(() => emit("terminal:open"))}>
            <span className="mono muted">{">_"}</span>
            <span>{copy.palette.openTerminal}</span>
            <kbd className="mono muted cmdk-right">`</kbd>
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
