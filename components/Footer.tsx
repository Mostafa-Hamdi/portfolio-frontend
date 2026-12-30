"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { contact, waLink } from "@/content/copy";
import { useSite, prefersReducedMotion } from "./site-context";
import { Btn } from "./Btn";
import { Jump, jumpTo } from "./Jump";

const LINKS = ["work", "about", "now", "contact"] as const;

export const SOCIAL_ICONS: Record<string, ReactNode> = {
  LinkedIn: (
    <>
      <rect x="4" y="9" width="3.2" height="11" rx=".6" />
      <circle cx="5.6" cy="5.6" r="1.9" />
      <path d="M10 9h3v1.6c.6-1 1.8-1.9 3.6-1.9 2.8 0 4.4 1.7 4.4 5V20h-3.3v-5.6c0-1.6-.6-2.6-2-2.6s-2.4 1-2.4 2.6V20H10z" />
    </>
  ),
  Instagram: (
    <path
      fillRule="evenodd"
      d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm4 3.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM17 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
    />
  ),
  TikTok: <path d="M14 3h3c.3 2.2 1.7 3.7 4 4v3c-1.5 0-2.9-.4-4-1.2V15a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 3 2.8z" />,
  Facebook: <path d="M14 8.5h2.5V5H14c-2.6 0-4 1.7-4 4.2V11H8v3.3h2V21h3.4v-6.7H16l.5-3.3h-3.1V9.6c0-.7.3-1.1.6-1.1z" />,
};

/**
 * FOOTER — the page opened with a laptop, so it ends with one. Its lid opens
 * as you arrive; press the power button and it shuts, takes you back to the
 * start, and the first laptop opens again.
 */
export default function Footer() {
  const { t } = useSite();
  const f = t.footer;
  const root = useRef<HTMLElement>(null);
  const [shut, setShut] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const el = root.current!;
    const ts = timers.current;
    if (prefersReducedMotion()) return;
    let raf = 0;
    const set = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / Math.min(r.height, innerHeight) / 0.85));
      el.style.setProperty("--f", p.toFixed(3));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(set);
    };
    set();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      ts.forEach(clearTimeout);
    };
  }, []);

  const close = () => {
    if (prefersReducedMotion()) return jumpTo("top");
    if (shut) return;
    setShut(true);
    const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));
    later(() => jumpTo("top"), 650);
    later(() => dispatchEvent(new Event("lid:open")), 1500);
    later(() => setShut(false), 2600);
  };

  return (
    <footer className="ft" ref={root}>
      <div className="ft__hi">
        <h2>{f.big}</h2>
        <p>{f.lead}</p>
        <Btn href={waLink(t.wa)} target="_blank" rel="noopener noreferrer" tone="cyan">
          {t.nav.cta}
        </Btn>
      </div>

      <button type="button" className={`lap ft__lap${shut ? " is-shut" : ""}`} onClick={close}>
        <span className="lap__lid">
          <span className="ft__screen">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0" />
            </svg>
            {f.shut}
          </span>
        </span>
        <span className="lap__base" aria-hidden />
      </button>

      <nav className="ft__nav" aria-label={f.nav}>
        {LINKS.map((id) => (
          <Jump key={id} to={id} data-t={t.nav.sections[id]}>
            <span>{t.nav.sections[id]}</span>
          </Jump>
        ))}
      </nav>

      <div className="ft__base">
        <ul>
          {contact.socials.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                <svg viewBox="0 0 24 24" aria-hidden>
                  {SOCIAL_ICONS[s.name]}
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <span>{f.made}</span>
        <span>
          © {new Date().getFullYear()} {t.hero.name}
        </span>
      </div>
    </footer>
  );
}
