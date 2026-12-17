"use client";

import { createContext, useContext } from "react";
import type { Copy, Lang } from "@/content/copy";
import type { SegmentId } from "@/content/projects";

export interface SiteState {
  lang: Lang;
  t: Copy;
  segment: SegmentId;
  setSegment: (s: SegmentId) => void;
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

/** Adds `is-in` to elements with [data-reveal] once they scroll into view. */
export function observeReveals(root: ParentNode = document) {
  const els = root.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-in"));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
