"use client";

import type { AnchorHTMLAttributes, PointerEvent, ReactNode } from "react";
import { Jump } from "./Jump";
import { Arrow } from "./Arrow";

/** Leans towards the cursor; the label moves a little more than the pill. */
export const magnet = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--tx", `${(e.clientX - r.left - r.width / 2) * 0.22}px`);
    el.style.setProperty("--ty", `${(e.clientY - r.top - r.height / 2) * 0.32}px`);
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.setProperty("--tx", "0px");
    e.currentTarget.style.setProperty("--ty", "0px");
  },
};

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "onPointerMove" | "onPointerLeave"> & {
  to?: string;
  tone?: "ink" | "cyan" | "white";
  arrow?: boolean;
  children: ReactNode;
};

/** Pill with a round arrow; a circle of colour rises through it on hover. */
export function Btn({ to, tone = "ink", arrow = true, className = "", children, ...rest }: Props) {
  const cls = `pb pb--${tone} ${className}`;
  const body = (
    <>
      <span className="pb__t">{children}</span>
      {arrow && (
        <span className="pb__a" aria-hidden>
          <Arrow />
        </span>
      )}
    </>
  );
  return to ? (
    <Jump to={to} className={cls} {...magnet} {...rest}>
      {body}
    </Jump>
  ) : (
    <a className={cls} {...magnet} {...rest}>
      {body}
    </a>
  );
}
