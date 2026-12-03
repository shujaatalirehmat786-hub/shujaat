import type { Service } from "@/content/types";

/** Line icons drawn with DrawSVG when their card enters (static SVG fallback = Rive alternative). */
const PATHS: Record<Service["icon"], string[]> = {
  browser: ["M6 10h52v40H6z", "M6 18h52", "M12 14h2M17 14h2M22 14h2", "M14 28h20M14 34h28M14 40h14"],
  headless: ["M10 12h20v14H10z", "M34 12h20v14H34z", "M22 38h20v14H22z", "M20 26v6h24v-6M32 32v6"],
  wordpress: ["M32 6a26 26 0 1 0 0.01 0z", "M14 22l10 28 8-22 8 22 10-28", "M10 22h12M34 22h14"],
  server: ["M10 10h44v12H10z", "M10 26h44v12H10z", "M10 42h44v12H10z", "M16 16h4M16 32h4M16 48h4", "M44 16h4M44 32h4M44 48h4"],
  pipeline: ["M8 32h12", "M28 32h8", "M44 32h12", "M20 24h8v16h-8z", "M36 24h8v16h-8z", "M50 26l6 6-6 6"],
  gauge: ["M8 44a24 24 0 0 1 48 0", "M32 44l12-16", "M14 44h4M46 44h4M32 22v4", "M30 44a2 2 0 1 0 4 0a2 2 0 1 0-4 0"],
  signal: ["M32 50V30", "M22 22a14 14 0 0 1 20 0", "M16 16a22 22 0 0 1 32 0", "M10 10a30 30 0 0 1 44 0", "M28 30h8"],
  target: ["M32 8a24 24 0 1 0 .01 0z", "M32 18a14 14 0 1 0 .01 0z", "M32 28a4 4 0 1 0 .01 0z", "M32 4v10M32 50v10M4 32h10M50 32h10"],
  film: ["M8 14h48v36H8z", "M8 22h48M8 42h48", "M14 14v8M22 14v8M30 14v8M38 14v8M46 14v8", "M28 28l10 4-10 4z"],
};

export function MissionIcon({ icon }: { icon: Service["icon"] }) {
  return (
    <svg viewBox="0 0 64 64" className="mission-icon" aria-hidden="true">
      {PATHS[icon].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="mi-path" />
      ))}
    </svg>
  );
}
