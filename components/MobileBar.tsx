"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { waLink } from "@/content/copy";
import { useSite } from "./site-context";
import { Jump } from "./Jump";

type Id = "work" | "services" | "faq" | "contact";
const LEFT: Id[] = ["work", "services"];
const RIGHT: Id[] = ["faq", "contact"];
const ORDER: Id[] = [...LEFT, ...RIGHT];

const ICON: Record<Id, ReactNode> = {
  work: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
    </>
  ),
  services: (
    <>
      <path d="M12 3 3 7.5l9 4.5 9-4.5z" />
      <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
    </>
  ),
  faq: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.3a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.2-2.5 3.8M12 17h.01" />
    </>
  ),
  contact: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
};

/**
 * Phones only: a sticky tab bar at the thumb. It slides in once the hero is
 * behind you, follows the section you're reading, and keeps WhatsApp one tap
 * away in the middle.
 */
export default function MobileBar() {
  const { t } = useSite();
  const [show, setShow] = useState(false);
  const [active, setActive] = useState<Id | null>(null);

  useEffect(() => {
    let raf = 0;
    const set = () => {
      raf = 0;
      const y = window.scrollY;
      setShow(y > window.innerHeight * 0.5);
      let cur: Id | null = null;
      for (const id of ORDER) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) cur = id;
      }
      // Past the end of the contact section (footer) → nothing is active.
      const c = document.getElementById("contact");
      if (c && c.getBoundingClientRect().bottom < window.innerHeight * 0.3) cur = null;
      setActive(cur);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(set);
    };
    set();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  const idx = active ? ORDER.indexOf(active) : -1;
  // Slot of the indicator among the 5 cells (the middle one is WhatsApp).
  const slot = idx < 0 ? -1 : idx < 2 ? idx : idx + 1;

  const item = (id: Id) => (
    <li key={id}>
      <Jump to={id} className={`mb__item${active === id ? " is-on" : ""}`} aria-current={active === id ? "location" : undefined}>
        <svg viewBox="0 0 24 24" aria-hidden>
          {ICON[id]}
        </svg>
        <span>{t.nav.sections[id]}</span>
      </Jump>
    </li>
  );

  return (
    <nav className={`mb${show ? " is-show" : ""}`} aria-label={t.nav.menu} style={{ "--slot": slot } as CSSProperties}>
      <span className={`mb__blob${slot < 0 ? " is-off" : ""}`} aria-hidden />
      <ul>
        {LEFT.map(item)}
        <li>
          <a className="mb__wa" href={waLink(t.hero.wa)} target="_blank" rel="noopener noreferrer" aria-label={t.nav.cta}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm0 16.4a7.4 7.4 0 0 1-3.8-1l-.3-.2-2.7.7.7-2.6-.2-.3A7.4 7.4 0 1 1 12 19.4zm4.1-5.5c-.2-.1-1.3-.7-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6 6 0 0 1-3-2.6c-.2-.4.2-.4.7-1.2.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.4a.8.8 0 0 0-.6.3 2.4 2.4 0 0 0-.8 1.8 4.3 4.3 0 0 0 .9 2.2 9.6 9.6 0 0 0 3.7 3.3c1.4.6 1.9.6 2.6.5a2.2 2.2 0 0 0 1.4-1 1.8 1.8 0 0 0 .1-1c0-.1-.2-.2-.4-.3z" />
            </svg>
          </a>
        </li>
        {RIGHT.map(item)}
      </ul>
    </nav>
  );
}
