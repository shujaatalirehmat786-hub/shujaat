import type { MarketArc } from "@/content/types";

const COLORS = { seo: "#6EE7F9", ads: "#FF5A1F", social: "#C6F36B", email: "#F2EFE8" } as const;

/** Orthographic SVG globe. Shown when WebGL is off (low tier / reduced motion); hidden when html[data-gl="on"]. */
export function GlobeFallback({ arcs, origin }: { arcs: MarketArc[]; origin: { lat: number; lon: number } }) {
  const R = 160;
  const lon0 = 20;
  const lat0 = 20;
  const proj = (lat: number, lon: number) => {
    const φ = (lat * Math.PI) / 180;
    const λ = ((lon - lon0) * Math.PI) / 180;
    const φ0 = (lat0 * Math.PI) / 180;
    const x = R * Math.cos(φ) * Math.sin(λ);
    const y = R * (Math.cos(φ0) * Math.sin(φ) - Math.sin(φ0) * Math.cos(φ) * Math.cos(λ));
    const vis = Math.sin(φ0) * Math.sin(φ) + Math.cos(φ0) * Math.cos(φ) * Math.cos(λ) > 0;
    return { x: 200 + x, y: 200 - y, vis };
  };
  const dots: { x: number; y: number }[] = [];
  for (let lat = -80; lat <= 80; lat += 6)
    for (let lon = -180; lon < 180; lon += 6) {
      const p = proj(lat, lon);
      const land = Math.sin(lat * 0.09 + 1.3) * Math.cos(lon * 0.05 - 0.4) + Math.sin(lon * 0.08 + lat * 0.03) * 0.6;
      if (p.vis && land > 0.1) dots.push(p);
    }
  const o = proj(origin.lat, origin.lon);
  return (
    <svg viewBox="0 0 400 400" className="globe-fallback" role="img" aria-label="Globe showing marketing reach from Rawalpindi">
      <circle cx="200" cy="200" r={R} fill="none" stroke="var(--line)" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="1.3" fill="var(--ink)" opacity="0.5" />
      ))}
      {arcs.map((a) => {
        const t = proj(a.lat, a.lon);
        const mx = (o.x + t.x) / 2;
        const my = Math.min(o.y, t.y) - 60;
        return (
          <path key={a.id} d={`M${o.x} ${o.y} Q${mx} ${my} ${t.x} ${t.y}`} fill="none" stroke={COLORS[a.channel]} strokeWidth="1.2" className="globe-arc" />
        );
      })}
      <circle cx={o.x} cy={o.y} r="4" fill="var(--ignition)" />
      <circle cx={o.x} cy={o.y} r="10" fill="none" stroke="var(--ignition)" className="globe-ping" />
    </svg>
  );
}
