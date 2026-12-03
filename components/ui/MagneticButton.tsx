"use client";
import { useRef, type ReactNode, type MouseEvent } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { useMagnetic } from "@/hooks/useMagnetic";
import { track } from "@/lib/analytics";
import { useStore } from "@/lib/store";

interface Props {
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  variant?: "ignition" | "ghost";
  cursor?: string;
  /** analytics CTA name */
  cta?: string;
  ctaLocation?: string;
  className?: string;
  external?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  ariaLabel?: string;
  download?: boolean;
}

/** Magnetic pill with a fluid fill that follows the pointer and a shockwave ring on click. */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "ghost",
  cursor,
  cta,
  ctaLocation = "unknown",
  className = "",
  external,
  disabled,
  type = "button",
  ariaLabel,
  download,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  useMagnetic(ref, 0.3);

  const handle = (e: MouseEvent<HTMLElement>) => {
    if (cta) track("cta_click", { cta, location: ctaLocation });
    const el = ref.current;
    if (el && !useStore.getState().reducedMotion) {
      const ring = document.createElement("span");
      ring.className = "shock";
      ring.setAttribute("aria-hidden", "true");
      el.appendChild(ring);
      gsap.fromTo(ring, { scale: 0.2, opacity: 1 }, { scale: 2.4, opacity: 0, duration: 0.8, ease: "power2.out", onComplete: () => ring.remove() });
    }
    onClick?.(e);
  };

  const cls = `btn ${variant === "ignition" ? "btn-ignition" : ""} ${className}`;
  if (href) {
    if (external || download)
      return (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          className={cls}
          onClick={handle}
          data-cursor={cursor}
          aria-label={ariaLabel}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          download={download || undefined}
          aria-disabled={disabled || undefined}
        >
          {children}
        </a>
      );
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={cls}
        onClick={handle}
        data-cursor={cursor}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
      >
        {children}
      </Link>
    );
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      className={cls}
      onClick={handle}
      data-cursor={cursor}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
