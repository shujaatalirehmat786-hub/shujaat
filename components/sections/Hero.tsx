import { getCopy, getProfile } from "@/lib/content";
import { HeroTitle } from "./HeroTitle";
import { DisciplineMorph } from "./DisciplineMorph";
import { LocalTime } from "@/components/ui/LocalTime";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollCue } from "./ScrollCue";

/** 01 · LAUNCHPAD // ALT 0 m */
export function Hero() {
  const p = getProfile();
  const c = getCopy();
  const lat = `${Math.abs(p.location.lat).toFixed(2)}° ${p.location.lat >= 0 ? "N" : "S"}`;
  const lon = `${Math.abs(p.location.lon).toFixed(2)}° ${p.location.lon >= 0 ? "E" : "W"}`;
  return (
    <section id="launchpad" className="hero shell" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hud hud-top" data-hero="hud">
        <p className="eyebrow">{c.hero.eyebrow}</p>
        <p className="mono hud-status">
          <span className="beacon-dot is-live" aria-hidden="true" /> {c.hud.status}
        </p>
      </div>

      <div className="hero-body">
        <HeroTitle first={p.name.split(" ")[0]} rest={p.name.split(" ").slice(1).join(" ")} />
        <div className="hero-meta">
          <p className="hero-title-line" data-hero="line">
            <span className="mono muted">{p.title}</span>
            <DisciplineMorph items={p.disciplines} />
          </p>
          <p className="lede hero-hook" data-hero="line">
            {p.heroLead} <em className="accent">{p.heroAccent}</em>. {p.hook}
          </p>
          <div className="hero-ctas" data-hero="cta">
            <MagneticButton href="/contact" variant="ignition" cursor={c.cursor.launch} cta="request_launch" ctaLocation="hero">
              {c.hero.primaryCta}{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </MagneticButton>
            <MagneticButton href="#payloads" cursor={c.cursor.view} cta="view_payloads" ctaLocation="hero">
              {c.hero.secondaryCta}
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="hud hud-bottom" data-hero="hud">
        <dl className="hud-grid mono">
          <div>
            <dt className="muted">{c.hud.localTime}</dt>
            <dd>
              <LocalTime tz={p.location.timezone} /> <span className="muted">{p.location.timezoneLabel}</span>
            </dd>
          </div>
          <div>
            <dt className="muted">{c.hud.coords}</dt>
            <dd>
              {lat} · {lon}
            </dd>
          </div>
          <div>
            <dt className="muted">BASE</dt>
            <dd>{p.location.label}</dd>
          </div>
        </dl>
        <ScrollCue label={c.hero.scroll} />
      </div>
    </section>
  );
}
