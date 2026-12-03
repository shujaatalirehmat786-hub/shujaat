import Link from "next/link";
import { getCopy, getServices } from "@/lib/content";
import { Kinetic } from "@/components/ui/Kinetic";
import { MissionIcon } from "@/components/ui/MissionIcon";
import { HorizontalPin } from "./HorizontalPin";

/** 05 · MISSIONS // ALT 15,000 m: services */
export function Missions() {
  const c = getCopy().missions;
  const services = getServices();
  return (
    <section id="missions" className="section missions" aria-labelledby="missions-title" tabIndex={-1}>
      <HorizontalPin
        header={
          <div className="missions-head">
            <p className="eyebrow">{c.eyebrow}</p>
            <Kinetic id="missions-title" className="display display-lg section-title">
              {c.title} <em className="accent">{c.accent}</em>
            </Kinetic>
            <p className="mono muted">{String(services.length).padStart(2, "0")} MISSIONS AVAILABLE · SCROLL →</p>
          </div>
        }
      >
        {services.map((s) => (
          <li key={s.id} className="mission-card panel" data-float="">
            <div className="mission-top">
              <span className="mono muted">{s.code}</span>
              <MissionIcon icon={s.icon} />
            </div>
            <h3 className="display display-sm mission-title">{s.title}</h3>
            <p className="mission-desc">{s.description}</p>
            <p className="mono muted mission-dl-label">{c.deliverables}</p>
            <ul className="mission-dl mono">
              {s.deliverables.map((d) => (
                <li key={d}>
                  <span aria-hidden="true">▸</span> {d}
                </li>
              ))}
            </ul>
            <Link href={`/contact?mission=${s.id}`} className="mission-cta mono link-u" data-cursor="LAUNCH">
              {c.cta} <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </HorizontalPin>
    </section>
  );
}
