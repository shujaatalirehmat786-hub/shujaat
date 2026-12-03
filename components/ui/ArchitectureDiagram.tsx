/** Case-study architecture diagram: a left-to-right technical flow, server-rendered SVG.
 *  MDX usage: <ArchitectureDiagram nodes="Visitor | CDN | WordPress | Database" /> */
export function ArchitectureDiagram({ nodes: raw }: { nodes: string | string[] }) {
  const nodes = (Array.isArray(raw) ? raw : String(raw ?? "").split("|")).map((n) => n.trim()).filter(Boolean);
  const w = 1000;
  const gap = w / nodes.length;
  return (
    <figure className="arch">
      <svg viewBox={`0 0 ${w} 180`} role="img" aria-label={`Architecture: ${nodes.join(" → ")}`}>
        <defs>
          <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="var(--ignition)" />
          </marker>
        </defs>
        {nodes.map((n, i) => {
          const x = gap * i + gap / 2;
          return (
            <g key={n}>
              {i < nodes.length - 1 && (
                <line
                  x1={x + 64}
                  y1="80"
                  x2={x + gap - 64}
                  y2="80"
                  stroke="var(--ink)"
                  strokeOpacity="0.5"
                  strokeDasharray="4 5"
                  markerEnd="url(#arch-arrow)"
                  className="arch-wire"
                />
              )}
              <rect x={x - 60} y="50" width="120" height="60" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeOpacity="0.6" />
              <text x={x} y="40" textAnchor="middle" className="arch-index">
                {`N${String(i + 1).padStart(2, "0")}`}
              </text>
              <text x={x} y="85" textAnchor="middle" className="arch-label">
                {n}
              </text>
            </g>
          );
        })}
        <line x1="20" y1="150" x2={w - 20} y2="150" stroke="var(--line)" />
        <text x={w / 2} y="170" textAnchor="middle" className="arch-index">
          REQUEST FLOW →
        </text>
      </svg>
    </figure>
  );
}
