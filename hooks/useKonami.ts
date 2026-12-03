"use client";
import { useEffect, useRef } from "react";

const SEQ = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export function useKonami(onUnlock: () => void) {
  const idx = useRef(0);
  const cb = useRef(onUnlock);
  useEffect(() => {
    cb.current = onUnlock;
  }, [onUnlock]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      idx.current = key === SEQ[idx.current] ? idx.current + 1 : key === SEQ[0] ? 1 : 0;
      if (idx.current === SEQ.length) {
        idx.current = 0;
        cb.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
