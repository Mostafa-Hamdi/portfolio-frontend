"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { waLink } from "@/content/copy";
import { sections } from "@/content/sections";
import { projectById } from "@/content/projects";
import { platformName } from "@/content/hero";
import { useSite, prefersReducedMotion } from "./site-context";
import { Arrow } from "./Arrow";

type Ov = "sticky" | "lang" | "qr" | "perf" | "host";
/** Service index → the real project it is shown on, and the overlay that explains it. */
const MAP: { id: string; ov: Ov }[] = [
  { id: "gbw", ov: "sticky" },
  { id: "sharkup", ov: "lang" },
  { id: "rewaq", ov: "qr" },
  { id: "ggs", ov: "perf" },
  { id: "tarik", ov: "host" },
];

const host = (url?: string) => (url ? new URL(url).hostname.replace(/^www\./, "") : "");

/** A fixed, QR-looking pattern (decorative). */
const QR = (() => {
  const n = 21;
  const cells: [number, number][] = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const finder = (x: number, y: number) => {
    const inBox = (ox: number, oy: number) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7;
    for (const [ox, oy] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
      if (inBox(ox, oy)) {
        const dx = x - ox;
        const dy = y - oy;
        return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx > 1 && dx < 5 && dy > 1 && dy < 5) ? 1 : 0;
      }
    }
    return -1;
  };
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const f = finder(x, y);
      if (f === 1 || (f === -1 && rnd() > 0.52)) cells.push([x, y]);
    }
  return cells;
})();

function Overlay({ kind, ui, goal }: { kind: Ov; ui: (typeof sections)["ar"]["svc"]["ui"]; goal: string }) {
  switch (kind) {
    case "sticky":
      return (
        <div className="ov ov--sticky">
          <span className="ov__chip">{ui.sticky}</span>
          <div className="ov-sticky">
            <span className="ov-sticky__img" />
            <span className="ov-sticky__txt">
              <i />
              <b>{ui.price}</b>
            </span>
            <span className="ov-sticky__btn">
              {ui.add}
              <em>+1</em>
            </span>
          </div>
        </div>
      );
    case "lang":
      return (
        <div className="ov ov--lang">
          <span className="ov-lang" dir="ltr">
            <b>ع</b>
            <b>EN</b>
          </span>
          <span className="ov__chip">{ui.lang}</span>
        </div>
      );
    case "qr":
      return (
        <div className="ov ov--qr">
          <div className="ov-qr">
            <svg viewBox="0 0 21 21" className="ov-qr__code" aria-hidden>
              {QR.map(([x, y]) => (
                <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
              ))}
            </svg>
            <span className="ov-qr__scan" />
          </div>
          <div className="ov-qr__card">
            <span className="ov-qr__ok">✓</span>
            <span>
              <b>{ui.qrTitle}</b>
              <small>
                {ui.qrWho} · {ui.qrTime}
              </small>
            </span>
          </div>
        </div>
      );
    case "perf":
      return (
        <div className="ov ov--perf">
          <div className="ov-perf">
            {[
              [98, ui.perf],
              [100, ui.seo],
              [100, ui.best],
              [96, ui.a11y],
            ].map(([n, l], i) => (
              <span key={l} className="ov-perf__g" style={{ "--v": n, "--i": i } as CSSProperties}>
                <svg viewBox="0 0 36 36" aria-hidden>
                  <circle cx="18" cy="18" r="15.9" pathLength={100} />
                  <circle cx="18" cy="18" r="15.9" pathLength={100} />
                </svg>
                <b>{n}</b>
                <small>{l}</small>
              </span>
            ))}
          </div>
          <span className="ov__chip ov__chip--soft">{goal}</span>
        </div>
      );
    case "host":
      return (
        <div className="ov ov--host">
          <div className="ov-host">
            <div className="ov-host__top">
              <small>{ui.uptime}</small>
              <b>99.9%</b>
            </div>
            <div className="ov-host__bars">
              {Array.from({ length: 30 }, (_, i) => (
                <i key={i} style={{ "--i": i } as CSSProperties} />
              ))}
            </div>
            <ul>
              <li>{ui.ssl}</li>
              <li>{ui.backup}</li>
              <li>{ui.monitor}</li>
            </ul>
          </div>
        </div>
      );
  }
}

/**
 * SERVICES — an index and a monitor. Each service is shown working on a real
 * project from the portfolio. It auto-plays while on screen; hovering or
 * tapping a service takes over. On phones each row opens in place.
 */
export default function Services() {
  const { lang, t } = useSite();
  const S = sections[lang].svc;
  const items = t.services.items;
  const [on, setOn] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = (i: number, manual = true) => {
    if (manual) setAuto(false);
    if (i === on) return;
    setPrev(on);
    setOn(i);
  };
  const next = () => {
    if (prefersReducedMotion()) return;
    pick((on + 1) % items.length, false);
  };

  const cur = projectById(MAP[on].id);

  return (
    <section className="sv section" id="services" aria-labelledby="sv-title">
      <header className="section__head section__head--split" data-reveal>
        <div>
          <p className="kicker">{S.kicker}</p>
          <h2 id="sv-title" className="display">
            {S.title} <em>{S.titleAccent}</em>
          </h2>
        </div>
        <p className="section__sub">{S.sub}</p>
      </header>

      <div className="sv__wrap" data-reveal>
      <div ref={grid} className={`sv__grid${auto && inView ? "" : " is-paused"}`}>
        <ol className="sv__list">
          {items.map((it, i) => {
            const pr = projectById(MAP[i].id);
            const active = i === on;
            return (
              <li key={it.title} className={`sv__row${active ? " is-on" : ""}`}>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`sv-more-${i}`}
                  onClick={() => pick(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
                >
                  <span className="sv__n tabular">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sv__name">
                    <b>{it.title}</b>
                    <small>{it.tag}</small>
                  </span>
                  <span className="sv__go" aria-hidden>
                    <Arrow />
                  </span>
                  {active && auto && <i className="sv__prog" onAnimationEnd={next} aria-hidden />}
                </button>

                {/* Phones: the row opens in place. */}
                <div className="sv__more" id={`sv-more-${i}`}>
                  <div>
                    <div className="sv__m-shot">
                      {pr && <Image src={pr.image} alt={pr.name[lang]} fill sizes="90vw" quality={70} />}
                    </div>
                    <p>{it.desc}</p>
                    <ul className="sv__bullets">
                      {it.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <a className="btn btn--accent btn--sm" href={waLink(`${S.askWa} ${it.title}`)} target="_blank" rel="noopener noreferrer">
                      {S.ask}
                      <Arrow />
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="sv__monitor">
          <div className="sv__frame">
            <div className="sv__bar">
              <span className="sv__dots" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              <span className="sv__url" key={cur?.id}>
                {host(cur?.url)}
              </span>
              {cur && <span className={`plat plat--${cur.platform}`}>{platformName[cur.platform][lang]}</span>}
            </div>
            <div className="sv__view">
              {MAP.map((m, i) => {
                const pr = projectById(m.id);
                return (
                  <div key={m.id + i} className={`sv__shot${i === on ? " is-on" : i === prev ? " is-prev" : ""}`} aria-hidden={i !== on}>
                    {pr && <Image src={pr.image} alt="" fill sizes="(max-width: 1100px) 1px, 760px" quality={78} />}
                    <Overlay kind={m.ov} ui={S.ui} goal={S.goal} />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="sv__info" key={on}>
            <p>{items[on].desc}</p>
            <ul className="sv__bullets">
              {items[on].bullets.map((b, k) => (
                <li key={b} style={{ "--k": k } as CSSProperties}>
                  {b}
                </li>
              ))}
            </ul>
            <div className="sv__actions">
              <a className="btn btn--accent" href={waLink(`${S.askWa} ${items[on].title}`)} target="_blank" rel="noopener noreferrer">
                {S.ask}
                <Arrow />
              </a>
              {cur?.url && (
                <a className="sv__from" href={cur.url} target="_blank" rel="noopener noreferrer">
                  {S.from}: <b>{cur.name[lang]}</b> ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
