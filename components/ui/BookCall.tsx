"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useBundle } from "@/lib/bundle";
import { consume, on } from "@/lib/events";
import { track } from "@/lib/analytics";

/** Cal.com embed in a modal. Falls back to the contact briefing when NEXT_PUBLIC_CAL_LINK is unset. */
export function BookCall() {
  const { calLink, copy } = useBundle();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => {
      track("call_booked", { location: "book_modal_open" });
      if (!calLink) router.push("/contact");
      else setOpen(true);
    };
    const off = on("book:open", open);
    if (consume("book:open")) open();
    return off;
  }, [calLink, router]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  if (!calLink) return null;
  return (
    <dialog ref={dialog} className="book-dialog" onClose={() => setOpen(false)} aria-label={copy.orbit.bookCall} data-lenis-prevent>
      <div className="book-head">
        <span className="mono">{copy.orbit.bookCall}</span>
        <button type="button" className="mono link-u" onClick={() => setOpen(false)}>
          Close ✕
        </button>
      </div>
      {open && (
        <iframe title={copy.orbit.bookCall} src={`https://cal.com/${calLink}?embed=true&theme=dark&layout=month_view`} className="book-frame" loading="lazy" />
      )}
    </dialog>
  );
}
