"use client";

import { createContext, useContext } from "react";
import type { Copy, Lang } from "@/content/copy";

export interface SiteState {
  lang: Lang;
  t: Copy;
}

export const SiteContext = createContext<SiteState | null>(null);

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <Site>");
  return ctx;
}

/** True when the user asked the OS for less motion. Safe on the server. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
