"use client";
import { create } from "zustand";

interface ToastState {
  message: string | null;
  id: number;
  show: (m: string) => void;
}
export const useToast = create<ToastState>((set, get) => ({
  message: null,
  id: 0,
  show: (message) => {
    const id = get().id + 1;
    set({ message, id });
    setTimeout(() => get().id === id && set({ message: null }), 2400);
  },
}));
export const toast = (m: string) => useToast.getState().show(m);

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}
