import { getCopy, getMarketing, getProfile } from "@/lib/content";
import { Kinetic } from "@/components/ui/Kinetic";
import { SampleTag } from "@/components/ui/SampleTag";
import { Funnel } from "./Funnel";
import { GlobeFallback } from "./GlobeFallback";

/** 07 · STRATOSPHERE // ALT 30,000 m: digital marketing. The 3D globe lives in the shared canvas. */
export function Stratosphere() {
  const m = getMarketing();
  const c = getCopy().stratosphere;
  const p = getProfile();
  return (
    <section id="stratosphere" className="section shell stratosphere" aria-labelledby="strat-title" tabIndex={-1}>
      <div className="strat-grid">
        <div className="strat-copy">
          <p className="eyebrow">{c.eyebrow}</p>
          <Kinetic id="strat-title" className="display display-lg section-title">
            {m.headline} <em className="accent">{m.accent}</em>
          </Kinetic>
          <p className="lede">{m.intro}</p>
          <ul className="channels">
            {m.channels.map((ch) => (
              <li key={ch.id} className={`channel ch-${ch.id}`}>
                <span className="channel-swatch" aria-hidden="true" />
                <span className="mono">{ch.label}</span>
                <span className="muted">{ch.description}</span>
              </li>
            ))}
          </ul>
          <p className="mono muted strat-origin">
            {c.origin}: {p.location.city} · {p.location.lat.toFixed(2)}°N {p.location.lon.toFixed(2)}°E → {m.arcs.map((a) => a.label).join(" · ")}
          </p>
          {m.arcs.some((a) => a.source === "sample") && <SampleTag label="Some markets illustrative" />}
        </div>
        <div className="strat-visual">
          <GlobeFallback arcs={m.arcs} origin={{ lat: p.location.lat, lon: p.location.lon }} />
        </div>
      </div>
      <div className="funnel-wrap panel">
        <div className="funnel-head">
          <h3 className="mono">{c.funnelTitle}</h3>
          {m.funnel.sample && <SampleTag />}
        </div>
        <Funnel stages={m.funnel.stages} caption={m.funnel.caption} />
      </div>
    </section>
  );
}
