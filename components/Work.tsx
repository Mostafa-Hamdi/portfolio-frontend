"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { projects, projectById, type Platform } from "@/content/projects";
import { useSite } from "./site-context";
import { Btn } from "./Btn";

type Filter = "all" | Platform;
const TABS: Filter[] = ["all", "custom", "shopify", "salla", "wordpress"];
const BEST = ["rewaq", "repin", "fasttracks", "gbw", "sharkup"];
const FIRST = 6;

/** The colour enters a row from the side the cursor came from, and leaves the same way. */
const flood = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--fx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--fy", `${e.clientY - r.top}px`);
};

/** The screenshot leans a little towards the cursor. */
const tilt = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`);
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
};
const untilt = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
};

/**
 * WORK — five favourites as big cards that stack on each other while you
 * scroll, each with its full, uncropped screenshot. Then every project in a
 * simple list that unfolds.
 */
export default function Work() {
  const { t, lang } = useSite();
  const w = t.work;
  const deck = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<Filter>("all");
  const [open, setOpen] = useState<string | null>(null);
  const [more, setMore] = useState(false);
  const list = projects.filter((p) => tab === "all" || p.platform === tab);
  const shown = more ? list : list.slice(0, FIRST);

  useEffect(() => {
    const cards = Array.from(deck.current!.children) as HTMLElement[];
    let raf = 0;
    // How far the next card has slid over this one (0 → 1): it sinks back a little.
    const set = () => {
      raf = 0;
      const box = cards.map((c) => c.getBoundingClientRect());
      cards.forEach((c, i) => {
        const next = box[i + 1];
        const p = next ? Math.min(1, Math.max(0, 1 - (next.top - box[i].top) / box[i].height)) : 0;
        c.style.setProperty("--p", p.toFixed(3));
      });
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
    };
  }, []);

  return (
    <>
      <section id="work" className="pn pn--navy wo">
        <div className="wo__head">
          <h2 className="tt">
            {w.title} <em>{w.accent}</em>
          </h2>
          <p>{w.sub}</p>
        </div>
        <div className="st" ref={deck}>
          {BEST.map((id, i) => {
            const p = projectById(id)!;
            return (
              <article key={id} className="st__slot" style={{ "--i": i } as CSSProperties}>
                <div className="st__card">
                  <a className="st__win" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${w.visit}: ${p.name[lang]}`} onPointerMove={tilt} onPointerLeave={untilt}>
                    <span className="lap__bar" dir="ltr" aria-hidden>
                      <i />
                      <i />
                      <i />
                      <b>{p.url?.replace(/^https?:\/\/|\/$/g, "")}</b>
                    </span>
                    <Image src={p.image} alt={p.name[lang]} width={1900} height={1000} sizes="(max-width: 820px) 88vw, 800px" />
                  </a>
                  <div className="st__txt">
                    <small>{p.sector[lang]}</small>
                    <h3>{p.name[lang]}</h3>
                    <p>{p.summary[lang]}</p>
                    <ul className="st__tech" dir="ltr">
                      {p.tech?.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <Btn href={p.url} target="_blank" rel="noopener noreferrer">
                      {w.visit}
                    </Btn>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="pn al" aria-label={w.all}>
        <div className="al__head">
          <h2 className="tt">{w.all}</h2>
          <div className="seg" role="group" aria-label={w.all}>
            {TABS.map((f) => (
              <button
                key={f}
                type="button"
                className={tab === f ? "is-on" : ""}
                aria-pressed={tab === f}
                onClick={() => {
                  setTab(f);
                  setOpen(null);
                  setMore(false);
                }}
              >
                {w.filters[f]}
              </button>
            ))}
          </div>
        </div>
        <ul className="al__list" key={tab}>
          {shown.map((p, i) => {
            const is = open === p.id;
            return (
              <li key={p.id} className={`ro${is ? " is-open" : ""}`} style={{ "--i": i % FIRST } as CSSProperties} onPointerEnter={flood} onPointerLeave={flood}>
                <button type="button" aria-expanded={is} aria-controls={`ro-${p.id}`} onClick={() => setOpen(is ? null : p.id)}>
                  <i className="tabular">{String(i + 1).padStart(2, "0")}</i>
                  <span className="ro__shot">
                    <Image src={p.image} alt="" fill sizes="120px" />
                  </span>
                  <b>{p.name[lang]}</b>
                  <small>{p.sector[lang]}</small>
                  <span className="ro__a" aria-hidden />
                </button>
                <div className="ro__more" id={`ro-${p.id}`} inert={!is}>
                  <div>
                    <div className="ro__in">
                      <span className="ro__big">{is && <Image src={p.image} alt={p.name[lang]} fill sizes="(max-width: 820px) 90vw, 560px" />}</span>
                      <div>
                        <span className="chip">{w.filters[p.platform]}</span>
                        <p>{p.summary[lang]}</p>
                        {p.url ? (
                          <Btn href={p.url} target="_blank" rel="noopener noreferrer" tone="cyan">
                            {w.visit}
                          </Btn>
                        ) : (
                          <small>{w.private}</small>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {list.length > FIRST && (
          <button type="button" className="al__more" aria-expanded={more} onClick={() => setMore((m) => !m)}>
            {more ? w.less : w.more}
            {!more && <span className="tabular">+{list.length - FIRST}</span>}
          </button>
        )}
      </section>
    </>
  );
}
