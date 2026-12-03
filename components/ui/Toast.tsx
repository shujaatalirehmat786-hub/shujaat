"use client";
import { useToast } from "@/lib/toast";

/** Status toast (CSS-animated so the home page ships without a motion library). */
export function Toast() {
  const { message, id } = useToast();
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {message && (
        <div key={id} className="toast">
          <span className="toast-dot" aria-hidden="true" />
          {message}
        </div>
      )}
    </div>
  );
}
