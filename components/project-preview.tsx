import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { Arrow, ProjectFrame, type Project } from "./project-frame";
import s from "../app/showcase.module.css";

type Props = {
  projects: Project[];
  initial: number;
  trigger: HTMLButtonElement;
  onClose: () => void;
};

function motionAllowed() {
  return !!Element.prototype.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Both the tile and the large view use the same browser frame and image.
function frameTransform(trigger: HTMLElement, frame: HTMLElement) {
  const from = trigger.closest("[data-project]")!.querySelector("[data-frame]")!.getBoundingClientRect();
  const to = frame.getBoundingClientRect();
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
}

export default function ProjectPreview({ projects, initial, trigger, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const direction = useRef(0);
  const closing = useRef(false);
  const [index, setIndex] = useState(initial);
  const project = projects[index];
  const multiple = projects.length > 1;

  useLayoutEffect(() => {
    // Stop a horizontal swipe becoming a fling that consumes the next tap.
    const area = media.current!;
    function followSwipe(event: TouchEvent) {
      if (!event.cancelable || !swipe.current || event.touches.length !== 1) return;
      const { clientX, clientY } = event.touches[0];
      const dx = Math.abs(clientX - swipe.current.x);
      const dy = Math.abs(clientY - swipe.current.y);
      if (dx > Math.max(6, dy * 1.5)) event.preventDefault();
    }
    area.addEventListener("touchmove", followSwipe, { passive: false });
    return () => area.removeEventListener("touchmove", followSwipe);
  }, []);

  useLayoutEffect(() => {
    const element = dialog.current!;
    const html = document.documentElement;
    const { overflow, scrollbarGutter } = html.style;
    const scroll = window.scrollY;
    if (innerWidth > html.clientWidth) html.style.scrollbarGutter = "stable";
    html.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      html.style.overflow = overflow;
      html.style.scrollbarGutter = scrollbarGutter;
      trigger.focus({ preventScroll: true });
      if (window.scrollY !== scroll) window.scrollTo({ top: scroll, behavior: "instant" });
    };
  }, [trigger]);

  useLayoutEffect(() => {
    if (!motionAllowed()) return;
    const frame = media.current!;
    const changing = direction.current !== 0;
    const transform = changing ? `translateX(${direction.current * 30}px)` : frameTransform(trigger, frame);
    const motion = frame.animate([
      { transform, opacity: changing ? 0 : 1 },
      { transform: "none", opacity: 1 },
    ], { duration: changing ? 350 : 480, easing: "cubic-bezier(.2,.72,.2,1)" });
    return () => motion.cancel();
  }, [trigger, index]);

  function move(step: number) {
    if (closing.current || !multiple) return;
    direction.current = step;
    setIndex(current => (current + step + projects.length) % projects.length);
  }

  function close() {
    if (closing.current) return;
    closing.current = true;
    if (!motionAllowed()) return onClose();
    const frame = media.current!;
    dialog.current!.dataset.closing = "";
    const returnToTile = index === initial;
    const transform = returnToTile ? frameTransform(trigger, frame) : "translateY(15px)";
    const motion = frame.animate([
      { transform: getComputedStyle(frame).transform },
      { transform, opacity: returnToTile ? 1 : 0 },
    ], { duration: returnToTile ? 350 : 220, fill: "forwards", easing: "cubic-bezier(.4,0,.2,1)" });
    motion.finished.then(onClose, onClose);
  }

  function handleKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    } else if (event.key === "Tab") {
      const items = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  return (
    <dialog className={s.preview} aria-labelledby="preview-title" ref={dialog}
      onKeyDown={handleKey} onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className={s.topbar}>
        <p aria-live="polite" aria-atomic="true">
          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          <span className="sr-only"> {project.name}</span>
        </p>
        <button type="button" onClick={close} aria-label="Close preview" className={s.close}>
          Close
          <svg width="17" height="17" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="m3 3 10 10M13 3 3 13" />
          </svg>
        </button>
      </div>
      <div className={s.media} ref={media}
        onTouchStart={event => {
          const touch = event.touches[0];
          swipe.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { swipe.current = null; }}
        onTouchEnd={event => {
          if (!swipe.current) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - swipe.current.x;
          const dy = touch.clientY - swipe.current.y;
          swipe.current = null;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1);
        }}>
        <ProjectFrame key={project.domain} project={project} expanded />
      </div>
      <div className={s.controls}>
        <div>
          <p>{project.category} / {project.domain}</p>
          <h3 id="preview-title">{project.name}</h3>
        </div>
        <a href={project.url} target="_blank" rel="noreferrer" className="action bg-white rounded-full">
          Visit Live Website <Arrow />
        </a>
        {multiple && (
          <div className={s.direction}>
            <button type="button" aria-label="Previous project" onClick={() => move(-1)}><Arrow direction="left" /></button>
            <button type="button" aria-label="Next project" onClick={() => move(1)}><Arrow direction="right" /></button>
          </div>
        )}
      </div>
    </dialog>
  );
}
