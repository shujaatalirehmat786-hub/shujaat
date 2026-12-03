"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useBundle } from "@/lib/bundle";
import { consume, on } from "@/lib/events";
import { track } from "@/lib/analytics";
import { useStore } from "@/lib/store";
import { getLenis } from "@/hooks/useLenis";

type Line = { kind: "in" | "out" | "ok" | "err"; text: string };

/** Developer terminal easter egg. Toggle with the backtick key. */
export function Terminal() {
  const b = useBundle();
  const t = b.copy.terminal;
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([{ kind: "out", text: t.welcome }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  const toggle = useCallback((next?: boolean) => {
    setOpen((o) => {
      const v = next ?? !o;
      if (v) opener.current = document.activeElement;
      return v;
    });
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const tgt = e.target as HTMLElement;
      const typing = /INPUT|TEXTAREA|SELECT/.test(tgt.tagName) || tgt.isContentEditable;
      if (e.key === "`" && (!typing || tgt === input.current)) {
        e.preventDefault();
        toggle();
      } else if (e.key === "Escape" && open) toggle(false);
    };
    window.addEventListener("keydown", key);
    const off = on("terminal:open", () => toggle(true));
    if (consume("terminal:open")) toggle(true);
    return () => {
      window.removeEventListener("keydown", key);
      off();
    };
  }, [open, toggle]);

  useEffect(() => {
    useStore.getState().set({ terminalOpen: open });
    if (open) {
      track("easter_egg", { egg: "terminal" });
      getLenis()?.stop();
      setTimeout(() => input.current?.focus(), 50);
    } else {
      getLenis()?.start();
      (opener.current as HTMLElement | null)?.focus?.();
    }
  }, [open]);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);

  const print = (...l: Line[]) => setLines((p) => [...p, ...l]);

  const exec = async (raw: string) => {
    const cmd = raw.trim().toLowerCase().replace(/\s+/g, " ");
    print({ kind: "in", text: `${t.prompt} ${raw}` });
    if (!cmd) return;
    setHistory((h) => [raw, ...h].slice(0, 30));
    switch (cmd) {
      case "help":
        return print(...t.help.map((text) => ({ kind: "out" as const, text })));
      case "whoami":
        return print(
          { kind: "ok", text: `${b.profile.name}: ${b.profile.title}` },
          { kind: "out", text: b.profile.location.label },
          ...b.profile.summary.map((text) => ({ kind: "out" as const, text })),
        );
      case "skills":
      case "stack":
        return print(...b.skillLayers.map((l) => ({ kind: "out" as const, text: `[${l.name}] ${l.skills.join(" · ")}` })));
      case "cloud": {
        const layer = b.skillLayers.find((l) => /hosting|cloud/i.test(l.name));
        return print({ kind: "ok", text: layer?.name ?? "Cloud" }, ...(layer?.skills ?? []).map((s) => ({ kind: "out" as const, text: `  ▸ ${s}` })));
      }
      case "projects":
      case "ls payloads":
        return print(...b.projects.map((p) => ({ kind: "out" as const, text: `  ${p.year.padEnd(8)} ${p.title}  (${p.stack.slice(0, 3).join(", ")})` })));
      case "contact":
        return print(...b.socials.map((s) => ({ kind: "out" as const, text: `  ${s.label.padEnd(10)} ${s.handle}` })), {
          kind: "out",
          text: "  Briefing   /contact",
        });
      case "deploy": {
        setBusy(true);
        track("easter_egg", { egg: "deploy" });
        for (const line of t.deployLog) {
          await new Promise((r) => setTimeout(r, 260 + Math.random() * 260));
          print({ kind: line.startsWith("Deployed") ? "ok" : "out", text: line });
        }
        setBusy(false);
        return;
      }
      case "sudo hire":
      case "sudo hire me":
        print({ kind: "ok", text: "Permission granted. Opening mission briefing…" });
        setTimeout(() => {
          toggle(false);
          router.push("/contact");
        }, 600);
        return;
      case "clear":
        return setLines([]);
      case "exit":
        return toggle(false);
      default:
        print({ kind: "err", text: `${t.unknown} ${cmd}. Try \`help\`.` });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.title}
          className="terminal"
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ type: "spring", stiffness: 260, damping: 32 }}
          data-lenis-prevent
        >
          <div className="terminal-bar">
            <span className="terminal-lights" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="mono">{t.title}</span>
            <button type="button" className="mono link-u" onClick={() => toggle(false)}>
              close [`]
            </button>
          </div>
          <div ref={body} className="terminal-body" aria-live="polite" onClick={() => input.current?.focus()}>
            {lines.map((l, i) => (
              <p key={i} className={`tl tl-${l.kind}`}>
                {l.text}
              </p>
            ))}
            <form
              className="terminal-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (busy) return;
                const v = value;
                setValue("");
                setHIdx(-1);
                void exec(v);
              }}
            >
              <label htmlFor="term-in" className="tl-prompt">
                {t.prompt}
              </label>
              <input
                id="term-in"
                ref={input}
                value={value}
                autoComplete="off"
                spellCheck={false}
                disabled={busy}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    const n = Math.min(hIdx + 1, history.length - 1);
                    setHIdx(n);
                    setValue(history[n] ?? "");
                  } else if (e.key === "ArrowDown") {
                    e.preventDefault();
                    const n = Math.max(hIdx - 1, -1);
                    setHIdx(n);
                    setValue(n < 0 ? "" : history[n]);
                  }
                }}
              />
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
