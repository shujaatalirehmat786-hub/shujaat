"use client";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { emit } from "@/lib/events";
import { copyText, toast } from "@/lib/toast";
import { track } from "@/lib/analytics";

export function OrbitActions({
  email,
  cvPdf,
  copy,
}: {
  email: string;
  cvPdf: string | null;
  copy: { bookCall: string; copyEmail: string; copied: string; downloadCv: string };
}) {
  return (
    <>
      <MagneticButton onClick={() => emit("book:open")} cta="book_call" ctaLocation="orbit" cursor="BOOK">
        {copy.bookCall}
      </MagneticButton>
      <MagneticButton
        onClick={async () => {
          if (await copyText(email)) toast(copy.copied);
          track("email_copied", { location: "orbit" });
        }}
        cursor="COPY"
        ariaLabel={`${copy.copyEmail}: ${email}`}
      >
        {copy.copyEmail}
      </MagneticButton>
      <MagneticButton href={cvPdf ?? "/cv"} download={!!cvPdf} onClick={() => track("cv_download", { location: "orbit" })} cursor="DOWNLOAD">
        {copy.downloadCv} <span aria-hidden="true">↓</span>
      </MagneticButton>
    </>
  );
}
