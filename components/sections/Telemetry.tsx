import { getCopy, getTelemetry } from "@/lib/content";
import { Kinetic } from "@/components/ui/Kinetic";
import { SampleTag } from "@/components/ui/SampleTag";
import { Counter } from "@/components/ui/Counter";
import { TelemetryCharts } from "./TelemetryCharts";

/** 08 · TELEMETRY // ALT 50,000 m: SVG + GSAP dashboard, all numbers from content. */
export function Telemetry() {
  const t = getTelemetry();
  const c = getCopy().telemetry;
  const max = Math.max(...t.traffic.points);
  const W = 600;
  const H = 200;
  const pts = t.traffic.points.map((v, i) => [(i / (t.traffic.points.length - 1)) * W, H - (v / max) * (H - 20)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const growth = Math.round(((t.traffic.points.at(-1)! - t.traffic.points[0]) / t.traffic.points[0]) * 100);
  return (
    <section id="telemetry" className="section shell telemetry" aria-labelledby="telemetry-title" tabIndex={-1}>
      <p className="eyebrow">{c.eyebrow}</p>
      <Kinetic id="telemetry-title" className="display display-lg section-title">
        {c.title} <em className="accent">{c.accent}</em>
      </Kinetic>
      <TelemetryCharts>
        <div className="tm-grid">
          <article className="tm-card tm-traffic panel" data-float="">
            <header className="tm-head">
              <h3 className="mono">{c.traffic}</h3>
              {t.traffic.sample && <SampleTag label={c.illustrative} />}
            </header>
            <p className="tm-big display">
              <Counter value={growth} prefix="+" suffix="%" />
            </p>
            <p className="mono muted">{t.traffic.label}</p>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="tm-chart"
              role="img"
              aria-label={`${t.traffic.label}: from ${t.traffic.points[0]} to ${t.traffic.points.at(-1)} ${t.traffic.unit}`}
            >
              {[0.25, 0.5, 0.75].map((g) => (
                <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="var(--line)" strokeDasharray="2 4" />
              ))}
              <path d={`${line} L${W} ${H} L0 ${H} Z`} className="tm-area" />
              <path d={line} className="tm-line" />
              {pts.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="2.5" className="tm-pt" />
              ))}
            </svg>
          </article>

          <article className="tm-card panel" data-float="">
            <header className="tm-head">
              <h3 className="mono">{c.conversion}</h3>
              {t.conversion.sample && <SampleTag label={c.illustrative} />}
            </header>
            <div className="tm-conv">
              <p>
                <span className="mono muted">BEFORE</span>
                <span className="display tm-mid">{t.conversion.before}%</span>
              </p>
              <span className="tm-arrow" aria-hidden="true">
                →
              </span>
              <p>
                <span className="mono muted">AFTER</span>
                <span className="display tm-mid tm-good">
                  <Counter value={t.conversion.after} decimals={1} suffix="%" />
                </span>
              </p>
            </div>
            <div className="tm-bars" aria-hidden="true">
              <span className="tm-bar" style={{ ["--v" as string]: t.conversion.before / t.conversion.after }} />
              <span className="tm-bar tm-bar-good" style={{ ["--v" as string]: 1 }} />
            </div>
          </article>

          <article className="tm-card panel" data-float="">
            <header className="tm-head">
              <h3 className="mono">{c.uptime}</h3>
              {t.uptime.sample && <SampleTag label={c.illustrative} />}
            </header>
            <p className="display tm-big tm-good">
              <Counter value={t.uptime.value} decimals={2} suffix="%" />
            </p>
            <div className="tm-uptime" aria-hidden="true">
              {Array.from({ length: 30 }).map((_, i) => (
                <span key={i} className={i === 17 ? "warn" : ""} />
              ))}
            </div>
            <p className="mono muted">30-DAY STATUS</p>
          </article>

          <article className="tm-card tm-lh panel" data-float="">
            <header className="tm-head">
              <h3 className="mono">{c.lighthouse}</h3>
              {t.lighthouseSample && <SampleTag label={c.illustrative} />}
            </header>
            <ul className="lh-rings">
              {t.lighthouse.map((l) => (
                <li key={l.label} data-before={l.before} data-after={l.after}>
                  <svg viewBox="0 0 80 80" aria-hidden="true">
                    <circle cx="40" cy="40" r="34" className="lh-track" />
                    <circle cx="40" cy="40" r="34" className="lh-ring" pathLength={100} strokeDasharray={`${l.after} 100`} />
                  </svg>
                  <span className="lh-score display">{l.after}</span>
                  <span className="mono muted">{l.label}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="tm-card panel" data-float="">
            <header className="tm-head">
              <h3 className="mono">{t.costSaving.label}</h3>
              {t.costSaving.sample && <SampleTag label={c.illustrative} />}
            </header>
            <p className="display tm-big tm-good">
              <Counter value={t.costSaving.value} prefix="−" suffix={t.costSaving.suffix} />
            </p>
          </article>

          <article className="tm-card panel" data-float="">
            <header className="tm-head">
              <h3 className="mono">{c.vitals}</h3>
              {t.cwvSample && <SampleTag label={c.illustrative} />}
            </header>
            <ul className="cwv">
              {t.coreWebVitals.map((v) => (
                <li key={v.label} className={v.good ? "good" : "poor"}>
                  <span className="mono">{v.label}</span>
                  <span className="display">{v.value}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </TelemetryCharts>
    </section>
  );
}
