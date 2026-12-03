import { getCertifications, getCopy } from "@/lib/content";
import { deliveryPipeline } from "@/content/skills";
import { Kinetic } from "@/components/ui/Kinetic";
import { DeliveryDiagram } from "./DeliveryDiagram";
import { CertBadges } from "./CertBadges";
import { GridOverlay } from "@/components/ui/GridOverlay";

/** 04 · THE CLOUD LAYER // ALT 10,000 m: the page turns white for the first time. */
export function CloudLayer() {
  const c = getCopy().cloud;
  return (
    <section id="cloud-layer" className="section shell cloud-layer" aria-labelledby="cloud-title" tabIndex={-1}>
      <GridOverlay />
      <p className="eyebrow">{c.eyebrow}</p>
      <Kinetic id="cloud-title" className="display display-lg section-title">
        {c.title} <em className="accent">{c.accent}</em> {c.titleEnd}
      </Kinetic>
      <p className="lede">{c.intro}</p>
      <DeliveryDiagram nodes={deliveryPipeline.map((n) => ({ ...n, tools: [...n.tools] }))} label={c.diagramLabel} />
      <div className="certs">
        <h3 className="mono muted">{c.certsTitle}</h3>
        <CertBadges certs={getCertifications()} pending={c.certPending} />
      </div>
    </section>
  );
}
