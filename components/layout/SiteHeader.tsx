"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ClientBundle } from "@/lib/content";
import { emit } from "@/lib/events";
import { useStore } from "@/lib/store";
import { toggleSound } from "@/components/effects/SoundSystem";

/** Top bar: monogram, page links, sound toggle and the ⌘K hint. */
export function SiteHeader({ bundle }: { bundle: ClientBundle }) {
  const pathname = usePathname();
  const sound = useStore((s) => s.sound);
  const { copy, pages, profile } = bundle;
  return (
    <header className="site-header" data-chrome>
      <Link href="/" className="brand">
        <span className="brand-mark" aria-hidden="true">
          SAR
        </span>
        <span className="brand-name">{profile.name}</span>
        <span className="sr-only">, home</span>
      </Link>
      <nav aria-label="Primary" className="site-nav">
        <ul>
          {pages
            .filter((p) => p.href !== "/")
            .map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="mono link-u" aria-current={pathname.startsWith(p.href) ? "page" : undefined}>
                  {p.label.replace(/ \(.+\)/, "")}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
      <div className="header-tools">
        <button type="button" className="sound-toggle" aria-pressed={sound} aria-label={sound ? copy.sound.on : copy.sound.off} onClick={toggleSound}>
          <span className={`sound-bars ${sound ? "is-on" : ""}`} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        </button>
        <button type="button" className="kbd-hint mono" onClick={() => emit("palette:open")}>
          <kbd>{copy.palette.hint}</kbd>
          <span className="sr-only"> Open command palette</span>
        </button>
      </div>
    </header>
  );
}
