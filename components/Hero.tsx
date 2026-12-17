"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { hero, platformName } from "@/content/hero";
import { projects } from "@/content/projects";
import { waLink } from "@/content/copy";
import { useSite, prefersReducedMotion } from "./site-context";
import { Arrow } from "./Arrow";
import { Jump } from "./Jump";

const COLS = 6;
// Column speeds in px/s; the sign alternates the direction.
const SPEED = [26, -34, 22, -30, 28, -24];

/**
 * HERO — "The Wall". Every real project hangs on a tilted 3D wall behind the
 * message; columns drift in opposite directions, speed up while you scroll,
 * the whole wall leans toward the cursor, and any project lifts off the wall
 * on hover. The wall flattens and drifts away as you scroll into the page.
 */
export default function Hero() {
  const { lang, t } = useSite();
  const H = hero[lang];
  const sec = useRef<HTMLElement>(null);
  const tracks = useRef<(HTMLDivElement | null)[]>([]);

  // Spread the projects across the columns so neighbouring columns never share a
  // project (each project appears twice on the wall, in columns 2 apart), then
  // each column's set is doubled in the markup so it can loop seamlessly.
  const cols = Array.from({ length: COLS }, (_, c) => {
    const own = projects.filter((_, i) => i % COLS === c);
    const extra = projects.filter((_, i) => i % COLS === (c + 2) % COLS).reverse();
    return [...own, ...extra];
  });
  const latest = projects.find((p) => p.featured && p.url) ?? projects[0];

  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    const reduce = prefersReducedMotion();
    const off = SPEED.map(() => 0);
    let last = performance.now();
    let lastY = window.scrollY;
    let boost = 0;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let running = false;

    const move = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", move, { passive: true });

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const y = window.scrollY;
      boost += (Math.min(12, Math.abs(y - lastY) * 0.35) - boost) * 0.08;
      lastY = y;
      if (!reduce) {
        tracks.current.forEach((tr, i) => {
          if (!tr) return;
          const half = tr.offsetHeight / 2;
          if (!half) return;
          off[i] = (off[i] + SPEED[i] * (1 + boost) * dt) % half;
          const v = off[i] > 0 ? off[i] - half : off[i];
          tr.style.transform = `translate3d(0, ${v.toFixed(1)}px, 0)`;
        });
      }
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      const p = Math.min(1, Math.max(0, y / (window.innerHeight * 0.9)));
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
      el.style.setProperty("--p", p.toFixed(3));
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section ref={sec} id="top" className="wl" aria-labelledby="wl-title">
      <div className="wl__wall" aria-hidden>
        <div className="wl__plane">
          {cols.map((set, c) => (
            <div key={c} className="wl__col" style={{ "--c": c } as CSSProperties}>
              <div className="wl__track" ref={(n) => void (tracks.current[c] = n)}>
                {[0, 1].map((copy) =>
                  set.map((p, k) => {
                    const Tag = p.url ? "a" : "div";
                    return (
                      <Tag
                        key={`${copy}-${k}-${p.id}`}
                        className="wl__tile"
                        {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer", tabIndex: -1 } : {})}
                      >
                        <span className="wl__img">
                          <Image
                            src={`/wall/${p.id}.webp`}
                            alt=""
                            fill
                            sizes="(max-width: 800px) 40vw, 300px"
                            quality={70}
                            // eager: lazy images inside the 3D-tilted, moving wall popped in late on first visit
                            loading="eager"
                            fetchPriority={copy === 0 && k < 2 ? "high" : "low"}
                          />
                        </span>
                        <span className="wl__cap">
                          <b>{p.name[lang]}</b>
                          <small className={`plat plat--${p.platform}`}>{platformName[p.platform][lang]}</small>
                        </span>
                      </Tag>
                    );
                  }),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="wl__veil" aria-hidden />

      <div className="wl__content">
        {latest.url && (
          <a className="wl__latest" href={latest.url} target="_blank" rel="noopener noreferrer">
            <i aria-hidden />
            {H.latest}: <b>{latest.name[lang]}</b>
            <span className={`plat plat--${latest.platform}`}>{platformName[latest.platform][lang]}</span>
          </a>
        )}
        <h1 id="wl-title" className="wl__title">
          <span className="wl__line">
            <span>{H.line1}</span>
          </span>
          <span className="wl__line">
            <span>
              {H.line2a} <em>{H.line2b}</em>
            </span>
          </span>
        </h1>
        <p className="wl__sub">{H.sub}</p>
        <div className="wl__ctas">
          <a className="btn btn--accent btn--lg" href={waLink(t.hero.wa)} target="_blank" rel="noopener noreferrer">
            {H.cta}
            <Arrow />
          </a>
          <Jump className="btn btn--line btn--lg" to="work">
            {H.work}
          </Jump>
        </div>
        <ul className="wl__proof">
          {H.proof.map((x) => (
            <li key={x.l}>
              <b className="tabular">{x.n}</b>
              <span>{x.l}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="wl__hint" aria-hidden>
        {H.hint}
      </p>
    </section>
  );
}
