"use client";

import type { AnchorHTMLAttributes, KeyboardEvent, MouseEvent } from "react";
import { prefersReducedMotion } from "./site-context";

type LenisLike = { scrollTo: (target: number | HTMLElement, o?: { offset?: number; duration?: number; force?: boolean }) => void };

/** Scroll to a section by id with JS (Lenis when it's running) — no #hash in the URL. */
export function jumpTo(id: string, tries = 0) {
  // The mobile menu pauses scrolling while it's open; wait until it has closed.
  if (document.documentElement.classList.contains("menu-open") && tries < 30) {
    requestAnimationFrame(() => jumpTo(id, tries + 1));
    return;
  }
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (id === "top") {
    if (lenis) lenis.scrollTo(0, { force: true });
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -40, force: true });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string };

/**
 * In-page link that scrolls with JS instead of href="#id". It stays an <a>
 * (so every existing style keeps working) with link semantics, focus and
 * Enter-key support, and still runs the caller's own onClick.
 */
export function Jump({ to, onClick, onKeyDown, tabIndex = 0, ...rest }: Props) {
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    jumpTo(to);
  };
  const key = (e: KeyboardEvent<HTMLAnchorElement>) => {
    onKeyDown?.(e);
    if (e.key === "Enter") {
      e.preventDefault();
      jumpTo(to);
    }
  };
  return <a role="link" data-jump={to} tabIndex={tabIndex} onClick={go} onKeyDown={key} {...rest} />;
}
