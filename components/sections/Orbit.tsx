import { getCopy, getProfile, getSocials } from "@/lib/content";
import { Kinetic } from "@/components/ui/Kinetic";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { OrbitActions } from "./OrbitActions";

/** 11 · ORBIT // ALT 100,000 m: contact */
export function Orbit() {
  const c = getCopy().orbit;
  const p = getProfile();
  const socials = getSocials().filter((s) => s.id !== "email");
  return (
    <section id="orbit" className="section shell orbit" aria-labelledby="orbit-title" tabIndex={-1}>
      <p className="eyebrow">{c.eyebrow}</p>
      <Kinetic id="orbit-title" className="display display-xl orbit-title">
        {c.title} <em className="accent">{c.accent}</em> {c.titleEnd}
      </Kinetic>
      <div className="orbit-actions">
        <MagneticButton href="/contact" variant="ignition" cursor="LAUNCH" cta="start_project" ctaLocation="orbit">
          {c.startProject}{" "}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </MagneticButton>
        <OrbitActions email={p.email} cvPdf={p.cvPdf} copy={{ bookCall: c.bookCall, copyEmail: c.copyEmail, copied: c.copied, downloadCv: c.downloadCv }} />
      </div>
      <ul className="orbit-socials">
        {socials.map((s) => (
          <li key={s.id}>
            <a href={s.href!} target="_blank" rel="noopener noreferrer me" className="orbit-social">
              <span className="mono muted">{s.label}</span>
              <span>{s.handle} ↗</span>
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:${p.email}`} className="orbit-social">
            <span className="mono muted">Email</span>
            <span>{p.email}</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
