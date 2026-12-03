import { getCopy, getTestimonials } from "@/lib/content";
import { Kinetic } from "@/components/ui/Kinetic";
import { TransmissionPlayer } from "./TransmissionPlayer";

/** 10 · TRANSMISSIONS // ALT 85,000 m: testimonials (placeholders until real quotes arrive). */
export function Transmissions() {
  const c = getCopy().transmissions;
  return (
    <section id="transmissions" className="section shell transmissions" aria-labelledby="tx-title" tabIndex={-1}>
      <p className="eyebrow">{c.eyebrow}</p>
      <Kinetic id="tx-title" className="display display-lg section-title">
        {c.title} <em className="accent">{c.accent}</em>
      </Kinetic>
      <TransmissionPlayer items={getTestimonials()} copy={{ sample: c.sample, pause: c.pause, play: c.play, prev: c.prev, next: c.next }} />
    </section>
  );
}
