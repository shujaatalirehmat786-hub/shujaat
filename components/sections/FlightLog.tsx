import Image from "next/image";
import { getCopy, getExperience, getProfile, getStats } from "@/lib/content";
import { Kinetic } from "@/components/ui/Kinetic";
import { Counter } from "@/components/ui/Counter";
import { SampleTag } from "@/components/ui/SampleTag";
import { CropMarks } from "@/components/ui/CropMarks";
import { StoryLines } from "./StoryLines";
import { TimelineTape } from "./TimelineTape";
import { GridOverlay } from "@/components/ui/GridOverlay";

const fmtDate = (d: string) => {
  if (d === "Present") return d;
  const [y, m] = d.split("-");
  return m ? `${new Date(Number(y), Number(m) - 1).toLocaleString("en-US", { month: "short" })} ${y}` : y;
};

/** 02 · FLIGHT LOG // ALT 1,000 m: about + experience */
export function FlightLog() {
  const c = getCopy().flightLog;
  const p = getProfile();
  const roles = getExperience();
  return (
    <section id="flight-log" className="section shell flight-log" aria-labelledby="flight-log-title" tabIndex={-1}>
      <GridOverlay />
      <p className="eyebrow">{c.eyebrow}</p>
      <Kinetic id="flight-log-title" className="display display-lg section-title">
        {c.title} <em className="accent">{c.accent}</em>
      </Kinetic>

      <div className="fl-intro grid-12">
        <figure className="inspection crop-all" data-float="">
          <CropMarks />
          <div className="inspection-frame">
            <Image
              src={p.portrait.src}
              alt={p.portrait.alt}
              width={p.portrait.width}
              height={p.portrait.height}
              sizes="(min-width: 1024px) 30vw, 80vw"
              className="inspection-img"
            />
            <svg className="duotone-defs" aria-hidden="true" width="0" height="0">
              <filter id="duotone" colorInterpolationFilters="sRGB">
                <feColorMatrix type="matrix" values=".33 .33 .33 0 0 .33 .33 .33 0 0 .33 .33 .33 0 0 0 0 0 1 0" />
                <feComponentTransfer>
                  <feFuncR type="table" tableValues="0.06 1" />
                  <feFuncG type="table" tableValues="0.05 0.35" />
                  <feFuncB type="table" tableValues="0.12 0.12" />
                </feComponentTransfer>
              </filter>
            </svg>
          </div>
          <div className="dim dim-v" aria-hidden="true">
            <span className="mono">2000 PX</span>
          </div>
          <div className="dim dim-h" aria-hidden="true">
            <span className="mono">1600 PX</span>
          </div>
          <figcaption className="mono muted">
            {c.inspection}
            {p.portrait.placeholder && (
              <>
                {" "}
                <SampleTag label="Portrait pending" />
              </>
            )}
          </figcaption>
        </figure>
        <StoryLines lines={p.story} summary={p.summary} />
      </div>

      <div className="fl-stats" aria-label={c.statsTitle}>
        {getStats().map((s) => (
          <div key={s.id} className="stat" data-float="">
            <p className="stat-value display">
              <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <p className="mono muted">{s.label}</p>
            {s.source === "sample" && <SampleTag />}
          </div>
        ))}
      </div>

      <div className="fl-timeline">
        <h3 className="mono muted timeline-title">{c.timelineTitle}</h3>
        <TimelineTape>
          {roles.map((r) => (
            <li key={r.id} className="tl-role" data-role>
              <span className="tl-marker" aria-hidden="true" />
              <div className="tl-dates mono">
                <time dateTime={r.start}>{fmtDate(r.start)}</time> —{" "}
                {r.end === "Present" ? <span className="tl-live">Present</span> : <time dateTime={r.end}>{fmtDate(r.end)}</time>}
              </div>
              <div className="tl-card panel" data-float="">
                <h4 className="tl-role-title">
                  {r.role} <span className="muted">· {r.company}</span>
                </h4>
                <p className="mono muted tl-loc">
                  {r.location} · {r.type}
                </p>
                <ul className="tl-achievements">
                  {r.achievements.slice(0, 3).map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </TimelineTape>
      </div>
    </section>
  );
}
