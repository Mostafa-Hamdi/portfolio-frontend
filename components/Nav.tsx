"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { waLink } from "@/content/copy";
import { projects } from "@/content/projects";
import { useSite, prefersReducedMotion } from "./site-context";
import { Jump } from "./Jump";

/** Brand hexagon. Strokes redraw themselves on hover (pathLength = 1). */
export function Monogram({ className = "monogram" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 300" aria-hidden>
      <polygon className="mono__hex" pathLength={1} points="150,18 266,86 266,214 150,282 34,214 34,86" />
      <g className="mono__m">
        <line pathLength={1} x1="90" y1="88" x2="90" y2="212" />
        <line pathLength={1} x1="210" y1="88" x2="210" y2="212" />
        <polyline pathLength={1} points="90,88 150,148 210,88" />
        <line pathLength={1} x1="90" y1="150" x2="210" y2="150" />
      </g>
      <polygon className="mono__gem" points="150,136 164,150 150,164 136,150" />
    </svg>
  );
}

type Key = "work" | "services" | "process" | "contact";
const KEYS: Key[] = ["work", "services", "process", "contact"];
const SECTIONS = ["top", "leak", "work", "services", "process", "faq", "contact"] as const;
type SectionId = (typeof SECTIONS)[number];

const RING = 2 * Math.PI * 15;

export default function Nav() {
  const { t, lang } = useSite();
  const n = t.nav;
  const [compact, setCompact] = useState(false);
  const [, setHover] = useState(false);
  const [peek, setPeek] = useState<Key | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId>("top");
  const ring = useRef<SVGCircleElement>(null);
  const links = useRef<HTMLElement>(null);
  const goo = useRef<HTMLSpanElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);
  const lastX = useRef<number | null>(null);
  // The header always stays full width; scrolling only deepens its shadow.
  const expanded = true;

  // Compact island + progress ring
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setCompact(y > 20);
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, y / max) : 0;
      if (ring.current) ring.current.style.strokeDashoffset = String(RING * (1 - p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Which section is on screen
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Liquid highlight: the leading edge races ahead, the trailing edge catches up.
  const moveGoo = (el: HTMLElement) => {
    const g = goo.current;
    const wrap = links.current;
    if (!g || !wrap) return;
    const x = el.offsetLeft;
    const right = wrap.offsetWidth - (x + el.offsetWidth);
    const goingRight = lastX.current === null || x > lastX.current;
    const fast = "0.28s cubic-bezier(.3,1.4,.6,1)";
    const slow = "0.6s cubic-bezier(.3,1.25,.5,1)";
    g.style.transition = lastX.current === null ? "opacity .3s" : `left ${goingRight ? slow : fast}, right ${goingRight ? fast : slow}, opacity .3s`;
    g.style.left = `${x}px`;
    g.style.right = `${right}px`;
    g.style.opacity = "1";
    lastX.current = x;
  };
  const hideGoo = () => {
    if (goo.current) goo.current.style.opacity = "0";
    lastX.current = null;
  };

  // Magnetic CTA
  const onMagnet = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = cta.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${dx * 0.28}px, ${dy * 0.4}px)`;
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const offMagnet = () => {
    if (cta.current) cta.current.style.transform = "";
  };

  const go = () => {
    setOpen(false);
    setPeek(null);
  };
  const wa = waLink(t.hero.wa);
  const live = projects.filter((p) => p.url).length;
  const fan = ["rewaq", "gbw", "cottonil"].map((id) => projects.find((p) => p.id === id)!).filter(Boolean);

  return (
    <>
      <header
        className={`isle${expanded ? " is-wide" : " is-mini"}${compact ? " is-scrolled" : ""}${peek && expanded ? " is-peek" : ""}${open ? " is-menu" : ""}`}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => {
          setHover(false);
          setPeek(null);
          hideGoo();
        }}
      >
        <div
          className="isle__shell"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--gx", `${e.clientX - r.left}px`);
            e.currentTarget.style.setProperty("--gy", `${e.clientY - r.top}px`);
          }}
        >
          {/* expanded bar */}
          <div className="isle__full" aria-hidden={!expanded}>
            <Jump to="top" className="isle__brand" onClick={go} tabIndex={expanded ? 0 : -1}>
              <Monogram />
              <span>Mostafa Hamdi</span>
            </Jump>

            <nav ref={links} className="isle__links" aria-label="Primary">
              <span ref={goo} className="isle__goo" aria-hidden />
              {KEYS.map((k) => (
                <Jump
                  key={k}
                  to={k}
                  className={`isle__link${active === k ? " is-here" : ""}`}
                  aria-label={n[k]}
                  tabIndex={expanded ? 0 : -1}
                  onMouseEnter={(e) => {
                    moveGoo(e.currentTarget);
                    setPeek(k);
                  }}
                  onFocus={(e) => {
                    moveGoo(e.currentTarget);
                    setPeek(k);
                  }}
                  onClick={go}
                >
                  <span className="isle__flip" aria-hidden>
                    <span>{n[k]}</span>
                    <span>{n[k]}</span>
                  </span>
                </Jump>
              ))}
            </nav>

            <div className="isle__actions">
              <Link href={n.langHref} className="isle__lang" hrefLang={lang === "ar" ? "en" : "ar"} tabIndex={expanded ? 0 : -1}>
                {n.lang}
              </Link>
              <a
                ref={cta}
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="isle__cta"
                onPointerMove={onMagnet}
                onPointerLeave={offMagnet}
                tabIndex={expanded ? 0 : -1}
              >
                <span className="isle__ctaTxt">{n.cta}</span>
                <span className="isle__ctaIc" aria-hidden>
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
              <button type="button" className={`isle__burger${open ? " is-open" : ""}`} aria-label={open ? n.close : n.menu} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
                <span />
                <span />
              </button>
            </div>
          </div>

          {/* dynamic island */}
          <div className="isle__mini" aria-hidden={expanded}>
            <Jump to="top" className="isle__miniBrand" tabIndex={expanded ? -1 : 0} aria-label="Mostafa Hamdi">
              <Monogram />
            </Jump>
            <button type="button" className="isle__now" tabIndex={expanded ? -1 : 0} onClick={() => setOpen(true)} aria-label={n.menu}>
              <svg className="isle__ring" viewBox="0 0 36 36" aria-hidden>
                <circle cx="18" cy="18" r="15" />
                <circle ref={ring} cx="18" cy="18" r="15" style={{ strokeDasharray: RING, strokeDashoffset: RING }} />
              </svg>
              <span className="isle__roll">
                <span key={active} className="isle__label">
                  {n.sections[active]}
                </span>
              </span>
              <span className="isle__live">
                <i />
                {n.online}
              </span>
            </button>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="isle__dot" tabIndex={expanded ? -1 : 0} aria-label={n.cta}>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        {/* live preview that drops out of the island */}
        <div className="peek" aria-hidden={!peek}>
          <div className="peek__card">
            <section className={`peek__pane peek__pane--work${peek === "work" ? " is-on" : ""}`}>
              <div className="peek__fan">
                {fan.map((p, i) => (
                  <span key={p.id} className="peek__shot" style={{ "--i": i } as CSSProperties}>
                    <Image src={p.image} alt="" fill sizes="200px" />
                  </span>
                ))}
              </div>
              <div className="peek__txt">
                <b className="peek__num">{live}+</b>
                <span>{n.preview.work}</span>
                <Jump to="work" onClick={go} className="peek__go">
                  {n.preview.workCta} →
                </Jump>
              </div>
            </section>

            <section className={`peek__pane peek__pane--services${peek === "services" ? " is-on" : ""}`}>
              <span className="peek__cap">{n.preview.services}</span>
              <ul className="peek__chips">
                {t.services.items.map((s, i) => (
                  <li key={s.title} style={{ "--i": i } as CSSProperties}>
                    <Jump to="services" onClick={go}>
                      {s.title}
                    </Jump>
                  </li>
                ))}
              </ul>
            </section>

            <section className={`peek__pane peek__pane--process${peek === "process" ? " is-on" : ""}`}>
              <span className="peek__cap">{n.preview.process}</span>
              <ol className="peek__steps">
                {t.process.steps.map((s, i) => (
                  <li key={s.title} style={{ "--i": i } as CSSProperties}>
                    <i>{i + 1}</i>
                    <b>{s.title}</b>
                    <small>{s.meta}</small>
                  </li>
                ))}
              </ol>
            </section>

            <section className={`peek__pane peek__pane--contact${peek === "contact" ? " is-on" : ""}`}>
              <div className="peek__chat">
                <div className="peek__who">
                  <span className="peek__avatar">
                    <Monogram />
                  </span>
                  <span>
                    <b>{n.preview.contactTitle}</b>
                    <small>
                      <i /> {n.preview.contactSub}
                    </small>
                  </span>
                </div>
                <div className="peek__typing" aria-hidden>
                  <i />
                  <i />
                  <i />
                </div>
                <p className="peek__bubble">{n.preview.contactMsg}</p>
              </div>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="peek__wa">
                {n.preview.contactCta}
              </a>
            </section>
          </div>
        </div>
      </header>

      <div className={`menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <ul>
          {KEYS.map((k, i) => (
            <li key={k} style={{ "--i": i } as CSSProperties}>
              <Jump to={k} onClick={go} tabIndex={open ? 0 : -1}>
                <small>0{i + 1}</small>
                {n[k]}
              </Jump>
            </li>
          ))}
        </ul>
        <div className="menu__foot">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--accent btn--lg" tabIndex={open ? 0 : -1}>
            {n.cta}
          </a>
          <Link href={n.langHref} className="btn btn--glass btn--lg" tabIndex={open ? 0 : -1}>
            {n.lang}
          </Link>
        </div>
      </div>
    </>
  );
}
