"use client";

import { useEffect, useRef, useState } from "react";
import { waLink } from "@/content/copy";
import { useSite, prefersReducedMotion } from "./site-context";

const FLOORS = ["top", "work", "about", "now", "contact"] as const;
type Floor = (typeof FLOORS)[number];

type LenisLike = { scrollTo: (y: number, o?: { duration?: number; onComplete?: () => void }) => void };

/**
 * Fixed actions: a sticky WhatsApp button, and "the lift" — scroll-to-top as
 * an elevator. Each section is a floor; the panel's LED shows the floor you're
 * on. Press it: the doors close, the LED counts the floors down as the page
 * rides up, then it dings and the doors open at the ground floor.
 */
export default function Floaters() {
  const { t } = useSite();
  const f = t.footer;
  const [show, setShow] = useState(false);
  const [up, setUp] = useState(false);
  const [floor, setFloor] = useState(0);
  const [ride, setRide] = useState<"idle" | "closing" | "moving" | "ding">("idle");
  const [bubble, setBubble] = useState(false);
  const ring = useRef<SVGCircleElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    let raf = 0;
    let last = window.scrollY;
    const set = () => {
      raf = 0;
      const y = window.scrollY;
      setShow(y > window.innerHeight * 0.6);
      if (Math.abs(y - last) > 6) {
        setUp(y < last);
        last = y;
      }
      let cur = 0;
      FLOORS.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) cur = i;
      });
      setFloor(cur);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ring.current?.style.setProperty("stroke-dashoffset", String(100 - (max > 0 ? (y / max) * 100 : 0)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(set);
    };
    set();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    // The WhatsApp bubble says hi once, a little after the visitor settles in.
    const hi = setTimeout(() => setBubble(true), 9000);
    const bye = setTimeout(() => setBubble(false), 16000);
    const ts = timers.current;
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
      clearTimeout(hi);
      clearTimeout(bye);
      ts.forEach(clearTimeout);
    };
  }, []);

  const goUp = () => {
    if (ride !== "idle") return;
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));
    if (prefersReducedMotion() || !lenis) {
      window.scrollTo({ top: 0 });
      return;
    }
    setRide("closing");
    later(() => {
      setRide("moving");
      lenis.scrollTo(0, {
        duration: 1.2 + floor * 0.22,
        onComplete: () => {
          setRide("ding");
          later(() => setRide("idle"), 1100);
        },
      });
    }, 420);
  };

  const id: Floor = FLOORS[floor];
  const led = floor === 0 ? "G" : String(floor).padStart(2, "0");
  const label = ride === "moving" || ride === "closing" ? f.going : floor === 0 ? f.ground : `${f.floor} ${led} · ${t.nav.sections[id]}`;

  return (
    <div className={`fl${show || ride !== "idle" ? " is-show" : ""}${up || ride !== "idle" ? " is-up" : ""}`}>
      <a
        className={`fl__wa${bubble ? " is-hi" : ""}`}
        href={waLink(t.wa)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={f.chat}
        onPointerEnter={() => setBubble(true)}
        onPointerLeave={() => setBubble(false)}
      >
        <span className="fl__bubble" aria-hidden>
          {f.chat}
        </span>
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm0 16.4a7.4 7.4 0 0 1-3.8-1l-.3-.2-2.7.7.7-2.6-.2-.3A7.4 7.4 0 1 1 12 19.4zm4.1-5.5c-.2-.1-1.3-.7-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6 6 0 0 1-3-2.6c-.2-.4.2-.4.7-1.2.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.4a.8.8 0 0 0-.6.3 2.4 2.4 0 0 0-.8 1.8 4.3 4.3 0 0 0 .9 2.2 9.6 9.6 0 0 0 3.7 3.3c1.4.6 1.9.6 2.6.5a2.2 2.2 0 0 0 1.4-1 1.8 1.8 0 0 0 .1-1c0-.1-.2-.2-.4-.3z" />
        </svg>
        <i className="fl__dot" aria-hidden />
      </a>

      <button type="button" className={`fl__lift is-${ride}`} onClick={goUp} aria-label={`${f.lift} — ${label}`}>
        <span className="fl__tip" aria-hidden>
          {label}
        </span>
        <svg className="fl__ring" viewBox="0 0 64 64" aria-hidden>
          <circle cx="32" cy="32" r="30" pathLength={100} />
          <circle ref={ring} cx="32" cy="32" r="30" pathLength={100} />
        </svg>
        <span className="fl__panel" aria-hidden>
          <span className="fl__led">
            <i className="fl__arrow">▲</i>
            <b key={led} className="tabular">
              {led}
            </b>
          </span>
          <span className="fl__doors">
            <i />
            <i />
          </span>
        </span>
      </button>
    </div>
  );
}
