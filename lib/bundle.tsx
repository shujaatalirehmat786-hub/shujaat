"use client";
import { createContext, useContext } from "react";
import type { ClientBundle } from "./content";

export const BundleContext = createContext<ClientBundle | null>(null);
export function useBundle() {
  const b = useContext(BundleContext);
  if (!b) throw new Error("useBundle outside Providers");
  return b;
}
