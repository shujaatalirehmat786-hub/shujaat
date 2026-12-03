import { getCopy, getProcess } from "@/lib/content";
import { Kinetic } from "@/components/ui/Kinetic";
import { FlightPath } from "./FlightPath";

/** 09 · LAUNCH SEQUENCE // ALT 70,000 m: process */
export function LaunchSequence() {
  const c = getCopy().launchSequence;
  const stages = getProcess();
  return (
    <section id="launch-sequence" className="section shell launch-seq" aria-labelledby="ls-title" tabIndex={-1}>
      <p className="eyebrow">{c.eyebrow}</p>
      <Kinetic id="ls-title" className="display display-lg section-title">
        {c.title} <em className="accent">{c.accent}</em>
      </Kinetic>
      <FlightPath count={stages.length}>
        {stages.map((s) => (
          <li key={s.id} className="ls-stage" data-stage>
            <span className="ls-node" aria-hidden="true">
              <span className="ls-burst" />
            </span>
            <p className="mono ls-t">{s.t}</p>
            <h3 className="display display-sm">{s.name}</h3>
            <p className="muted">{s.description}</p>
            <ul className="mono ls-outputs">
              {s.outputs.map((o) => (
                <li key={o}>▸ {o}</li>
              ))}
            </ul>
          </li>
        ))}
      </FlightPath>
    </section>
  );
}
