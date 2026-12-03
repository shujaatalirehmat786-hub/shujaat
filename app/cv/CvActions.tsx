"use client";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { track } from "@/lib/analytics";

/** Downloads the real PDF when present; otherwise opens the print dialog (print CSS → clean 1–2 pages). */
export function CvActions({ pdf, labels }: { pdf: string | null; labels: { download: string; print: string } }) {
  return pdf ? (
    <MagneticButton href={pdf} download variant="ignition" onClick={() => track("cv_download", { location: "cv_page" })} cursor="DOWNLOAD">
      {labels.download} ↓
    </MagneticButton>
  ) : (
    <MagneticButton
      variant="ignition"
      onClick={() => {
        track("cv_download", { location: "cv_page_print" });
        window.print();
      }}
      cursor="PRINT"
    >
      {labels.print} ↓
    </MagneticButton>
  );
}
