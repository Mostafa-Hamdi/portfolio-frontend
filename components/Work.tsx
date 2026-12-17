"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { waLink } from "@/content/copy";
import { projects, type Platform } from "@/content/projects";
import { sections } from "@/content/sections";
import { useSite, observeReveals } from "./site-context";
import { Arrow } from "./Arrow";

const PLAT: Record<Platform, string> = { shopify: "Shopify", salla: "Salla", wordpress: "WordPress", custom: "Next.js" };
const PLAT_AR: Record<Platform, string> = { shopify: "Shopify", salla: "سلة", wordpress: "WordPress", custom: "برمجة خاصة" };

type Key = "all" | Platform;

// Simple line glyphs for each filter (generic shapes, not brand marks).
const ICONS: Record<Key, ReactNode> = {
  all: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="2" />
      <rect x="13" y="4" width="7" height="7" rx="2" />
      <rect x="4" y="13" width="7" height="7" rx="2" />
      <rect x="13" y="13" width="7" height="7" rx="2" />
    </>
  ),
  shopify: (
    <>
      <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z" />
      <path d="M9 10V7a3 3 0 0 1 6 0v3" />
    </>
  ),
  salla: (
    <>
      <path d="M3 9h18l-2 10H5z" />
      <path d="M8 9l3-5M16 9l-3-5M9 13v3M15 13v3M12 13v3" />
    </>
  ),
  wordpress: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M7 9l2.8 8L12 11l2.2 6L17 9" />
    </>
  ),
  custom: <path d="M9 7l-5 5 5 5M15 7l5 5-5 5M13.5 5l-3 14" />,
};

/**
 * CASE FILES.
 * The three featured projects are full-width "files" that stick and stack
 * while scrolling — each new file slides over the previous one, which
 * sinks back. Below them, the full archive as a filterable spotlight grid.
 */
export default function Work() {
  const { lang, t, segment } = useSite();
  const C = sections[lang].cases;
  const featured = useMemo(() => projects.filter((p) => p.featured), []);
  // The archive lists every project (featured ones included) so each platform shows up in the filter.
  const rest = projects;
  const [filter, setFilter] = useState<Key>("all");
  const deck = useRef<HTMLDivElement>(null);
  const ind = useRef<HTMLSpanElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const plat = lang === "ar" ? PLAT_AR : PLAT;

  const shown = useMemo(() => (filter === "all" ? rest : rest.filter((p) => p.platform === filter)), [filter, rest]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rest.length };
    rest.forEach((p) => (c[p.platform] = (c[p.platform] ?? 0) + 1));
    return c;
  }, [rest]);

  useEffect(() => observeReveals(), [filter]);

  // Slide the glowing indicator under the active filter.
  useLayoutEffect(() => {
    const place = () => {
      const btn = deck.current?.querySelector<HTMLElement>(`[data-k="${filter}"]`);
      const el = ind.current;
      if (!btn || !el) return;
      el.style.left = `${btn.offsetLeft}px`;
      el.style.top = `${btn.offsetTop}px`;
      el.style.width = `${btn.offsetWidth}px`;
      el.style.height = `${btn.offsetHeight}px`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [filter, lang]);

  // Each file sinks back as the next one covers it.
  useEffect(() => {
    const root = stack.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".cf"));
    let raf = 0;
    const update = () => {
      raf = 0;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return card.style.setProperty("--c", "0");
        const a = card.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        const c = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
        card.style.setProperty("--c", c.toFixed(3));
      });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const untilt = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--tx", "0");
    e.currentTarget.style.setProperty("--ty", "0");
  };

  return (
    <section className="work section" id="work" aria-labelledby="work-title">
      <header className="section__head section__head--split" data-reveal>
        <div>
          <p className="kicker">{C.kicker}</p>
          <h2 id="work-title" className="display">
            {C.title} <em>{C.titleAccent}</em>
          </h2>
        </div>
        <p className="section__sub">{C.sub}</p>
      </header>

      <div ref={stack} className="cf-stack">
        {featured.map((p, i) => {
          const feats = C.features[p.id] ?? [];
          return (
            <article key={p.id} className={`cf cf--${p.platform}`} style={{ "--i": i } as CSSProperties}>
              <div className="cf__info">
                <div className="cf__meta">
                  <span className="cf__n tabular">
                    0{i + 1}
                    <small>/0{featured.length}</small>
                  </span>
                  <span className={`plat plat--${p.platform}`}>{plat[p.platform]}</span>
                  {p.segments.includes(segment) && <span className="badge">{C.forYou}</span>}
                </div>
                <h3 className="cf__name">{p.name[lang]}</h3>
                <p className="cf__sector">{p.sector[lang]}</p>
                <p className="cf__summary">{p.summary[lang]}</p>
                <p className="label">{C.built}</p>
                <ul className="cf__feats">
                  {feats.map((f, k) => (
                    <li key={f} style={{ "--k": k } as CSSProperties}>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="cf__ctas">
                  {p.url ? (
                    <a className="btn btn--ink" href={p.url} target="_blank" rel="noopener noreferrer">
                      {C.visit} ↗
                    </a>
                  ) : (
                    <span className="btn btn--line">{C.private}</span>
                  )}
                  <a className="btn btn--line" href={waLink(`${t.builder.waIntro} ${p.name[lang]}`)} target="_blank" rel="noopener noreferrer">
                    {lang === "ar" ? "أريد مثله" : "I want one like it"}
                    <Arrow />
                  </a>
                </div>
              </div>

              <a
                className="cf__shot"
                href={p.url}
                target={p.url ? "_blank" : undefined}
                rel="noopener noreferrer"
                onPointerMove={tilt}
                onPointerLeave={untilt}
                aria-label={`${C.visit}: ${p.name[lang]}`}
              >
                <span className="cf__bar" aria-hidden>
                  <i />
                  <i />
                  <i />
                  <span dir="ltr">{p.url ? new URL(p.url).host : "private.app"}</span>
                </span>
                <span className="cf__img">
                  <Image src={p.image} alt={p.name[lang]} fill sizes="(max-width: 1100px) 100vw, 720px" quality={80} />
                </span>
                <span className="cf__glare" aria-hidden />
              </a>
              <span className="cf__shade" aria-hidden />
            </article>
          );
        })}
      </div>

      {/* archive */}
      <div className="arc">
        <div className="arc__head">
          <h3 className="arc__title">
            {C.archive} <small className="tabular">{C.count(rest.length)}</small>
          </h3>
          <div className="dk" role="tablist" aria-label={C.archive} ref={deck}>
            <span className="dk__ind" ref={ind} aria-hidden />
            {(["all", "shopify", "salla", "wordpress", "custom"] as const)
              .filter((f) => counts[f])
              .map((f) => {
                const peek = (f === "all" ? rest : rest.filter((p) => p.platform === f)).slice(0, 3);
                return (
                  <button
                    key={f}
                    data-k={f}
                    type="button"
                    role="tab"
                    aria-selected={filter === f}
                    className={`dk__btn${filter === f ? " is-on" : ""}`}
                    onClick={() => setFilter(f)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden>
                      {ICONS[f]}
                    </svg>
                    <span>{f === "all" ? C.all : plat[f]}</span>
                    <b className="tabular">{counts[f]}</b>
                    <span className="dk__peek" aria-hidden>
                      {peek.map((p, i) => (
                        <span key={p.id} className="dk__card" style={{ "--k": i - (peek.length - 1) / 2, "--a": Math.abs(i - (peek.length - 1) / 2) } as CSSProperties}>
                          <Image src={`/wall/${p.id}.webp`} alt="" fill sizes="140px" />
                        </span>
                      ))}
                    </span>
                  </button>
                );
              })}
          </div>
        </div>

        <ul key={filter} className="arc__grid">
          {shown.map((p, i) => {
            const inner = (
              <>
                <span className="arc__img">
                  <Image src={p.image} alt="" fill sizes="(max-width: 800px) 90vw, 420px" quality={70} />
                </span>
                <span className="arc__info">
                  <span className="arc__top">
                    <b>{p.name[lang]}</b>
                    <span className="arc__go" aria-hidden>
                      ↗
                    </span>
                  </span>
                  <span className="arc__sub">
                    {p.sector[lang]}
                    <span className={`plat plat--${p.platform}`}>{plat[p.platform]}</span>
                  </span>
                </span>
                {p.segments.includes(segment) && <span className="badge arc__badge">{C.forYou}</span>}
              </>
            );
            return (
              <li key={p.id} style={{ "--i": i } as CSSProperties}>
                {p.url ? (
                  <a className="arc__card" href={p.url} target="_blank" rel="noopener noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div className="arc__card is-private">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
