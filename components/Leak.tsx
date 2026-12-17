"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { waLink } from "@/content/copy";
import { sections } from "@/content/sections";
import { useSite, prefersReducedMotion } from "./site-context";
import { Arrow } from "./Arrow";

/**
 * THE LEAKY FUNNEL.
 * 1,000 visitors fall through a pipe. Each hole is one real problem of the
 * visitor's segment (picked in the hero); scrolling seals the holes one by
 * one — each turns into the matching solution — and the result counter at
 * the bottom climbs. Holes can also be sealed by tapping them.
 */
const RATES = [9, 17, 28, 41];
const HOLES = [0.24, 0.5, 0.76];
const LEAK = 0.42;

type P = { x: number; y: number; vx: number; vy: number; out: boolean; done: boolean; r: number; hue: number };

export default function Leak() {
  const { t, lang, segment, setSegment } = useSite();
  const L = sections[lang].leak;
  const seg = t.segments.items.find((s) => s.id === segment) ?? t.segments.items[0];
  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [byScroll, setByScroll] = useState(0);
  const [manual, setManual] = useState<boolean[]>([false, false, false]);
  const [shown, setShown] = useState(RATES[0]);

  const fixed = HOLES.map((_, i) => manual[i] || byScroll > i);
  const nFixed = fixed.filter(Boolean).length;
  const fixedRef = useRef(fixed);
  fixedRef.current = fixed;

  // Reset manual seals when the audience changes.
  useEffect(() => setManual([false, false, false]), [segment]);

  // Scroll progress through the tall track → how many holes are sealed.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      setByScroll(p < 0.2 ? 0 : p < 0.42 ? 1 : p < 0.64 ? 2 : 3);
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

  // Count the result towards its new value.
  useEffect(() => {
    const goal = RATES[nFixed];
    let raf = 0;
    const from = shown;
    const start = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / 700);
      setShown(Math.round(from + (goal - from) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nFixed]);

  // Particle pipe.
  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let dpr = 1;
    // Leaks spray towards the cards, wherever the layout puts them.
    let side = -1;
    const size = () => {
      const holes = cv.closest(".lk__body")?.querySelector(".lk__holes");
      if (holes) {
        const a = holes.getBoundingClientRect();
        const b = cv.getBoundingClientRect();
        side = a.left + a.width / 2 < b.left + b.width / 2 ? -1 : 1;
      }
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);

    const ps: P[] = [];
    const spills = [0, 0, 0];
    let raf = 0;
    let running = false;
    let last = performance.now();
    let acc = 0;

    const pipeW = () => Math.min(64, w * 0.42);

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const cx = w / 2;
      const pw = pipeW();
      const top = 8;
      const bottom = h - 26;

      acc += dt;
      while (acc > 0.035 && ps.length < 170) {
        acc -= 0.035;
        ps.push({ x: cx + (Math.random() - 0.5) * (pw - 18), y: top, vx: 0, vy: 90 + Math.random() * 60, out: false, done: false, r: 2 + Math.random() * 1.6, hue: Math.random() });
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // pipe
      const grad = ctx.createLinearGradient(0, top, 0, bottom);
      grad.addColorStop(0, "rgba(0,184,219,0.10)");
      grad.addColorStop(1, "rgba(123,92,255,0.12)");
      ctx.fillStyle = grad;
      ctx.strokeStyle = "rgba(6,20,32,0.14)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cx - pw / 2, top, pw, bottom - top, pw / 2);
      ctx.fill();
      ctx.stroke();

      // holes
      HOLES.forEach((hy, i) => {
        const y = top + (bottom - top) * hy;
        const x = cx + side * (pw / 2);
        const ok = fixedRef.current[i];
        ctx.beginPath();
        ctx.ellipse(x, y, 4, 12, 0, 0, Math.PI * 2);
        ctx.fillStyle = ok ? "#18c27a" : "#ff4d6d";
        ctx.fill();
        if (!ok) {
          spills[i] = (spills[i] + dt * 2) % 1;
          ctx.beginPath();
          ctx.arc(x, y, 12 + spills[i] * 18, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,77,109,${0.45 * (1 - spills[i])})`;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(x, y, 15, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(24,194,122,0.35)";
          ctx.stroke();
        }
      });

      // particles
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        if (!p.out) {
          const before = p.y;
          p.y += p.vy * dt;
          HOLES.forEach((hy, k) => {
            const y = top + (bottom - top) * hy;
            if (before < y && p.y >= y && !fixedRef.current[k] && Math.random() < LEAK) {
              p.out = true;
              p.x = cx + side * (pw / 2 - 2);
              p.vx = side * (60 + Math.random() * 90);
              p.vy = -20 + Math.random() * 40;
            }
          });
          if (p.y > bottom - 4) p.done = true;
        } else {
          p.vy += 420 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.y > h + 10 || p.x < -10 || p.x > w + 10) p.done = true;
        }
        if (p.done) {
          ps.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.out ? "#ff4d6d" : p.hue < 0.5 ? "#00b8db" : p.hue < 0.8 ? "#0089a6" : "#7fd8ea";
        ctx.fill();
      }

      // cup at the bottom
      ctx.beginPath();
      ctx.roundRect(cx - pw / 2 - 6, bottom - 2, pw + 12, 10, 5);
      ctx.fillStyle = "#061420";
      ctx.fill();

      if (running) raf = requestAnimationFrame(frame);
    };

    if (reduce) {
      frame(performance.now());
      return () => ro.disconnect();
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!e.isIntersecting) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(cv);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const toggle = (i: number) =>
    setManual((m) => {
      const n = [...m];
      n[i] = !fixed[i];
      return n;
    });
  const unit = L.units[seg.id];
  const fmt = new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US");

  return (
    <section ref={track} className="lk" id="leak" aria-labelledby="lk-title">
      <div className="lk__sticky">
        <div className="lk__inner">
          <header className="lk__head">
            <div>
              <p className="kicker">{L.kicker}</p>
              <h2 id="lk-title" className="display">
                {L.title} <em>{L.titleAccent}</em>
              </h2>
              <p className="lk__sub">{L.sub}</p>
            </div>
            <div className="lk__who" role="radiogroup" aria-label={L.for}>
              {t.segments.items.map((s) => (
                <button key={s.id} type="button" role="radio" aria-checked={s.id === seg.id} className={s.id === seg.id ? "is-on" : ""} onClick={() => setSegment(s.id)}>
                  {s.tab}
                </button>
              ))}
            </div>
          </header>

          <div className="lk__body">
            <ol className="lk__holes">
              {HOLES.map((hy, i) => (
                <li key={`${seg.id}-${i}`} className={`lk__hole${fixed[i] ? " is-fixed" : ""}`} style={{ "--y": `${hy * 100}%`, "--i": i } as CSSProperties}>
                  <button type="button" onClick={() => toggle(i)} aria-pressed={fixed[i]}>
                    <span className="lk__state">
                      <i aria-hidden />
                      {fixed[i] ? L.fixed : `${L.leaking} −${Math.round(LEAK * 100)}%`}
                    </span>
                    <span className="lk__flip">
                      <s className="lk__problem">{seg.problems[i]}</s>
                      <span className="lk__fix">{seg.solutions[i]}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="lk__pipe">
              <span className="lk__in">
                <b className="tabular">{fmt.format(1000)}</b> {L.visitors}
              </span>
              <canvas ref={canvas} aria-hidden />
            </div>

            <div className="lk__result" aria-live="polite">
              <span className="lk__resultLabel">{L.resultLabel(unit)}</span>
              <b className="lk__num tabular">{fmt.format(shown)}</b>
              <div className="lk__bars">
                <span>
                  <small>{L.before}</small>
                  <i style={{ "--w": RATES[0] / RATES[3] } as CSSProperties} />
                  <em className="tabular">{fmt.format(RATES[0])}</em>
                </span>
                <span>
                  <small>{L.after}</small>
                  <i className="is-after" style={{ "--w": RATES[nFixed] / RATES[3] } as CSSProperties} />
                  <em className="tabular">{fmt.format(RATES[nFixed])}</em>
                </span>
              </div>
              <p className="lk__msg">«{seg.message}»</p>
              <a className="btn btn--accent btn--lg btn--block lk__cta" href={waLink(seg.wa)} target="_blank" rel="noopener noreferrer">
                {seg.cta}
                <Arrow />
              </a>
              <small className="lk__note">{L.note}</small>
            </div>
          </div>
          <p className="lk__hint">{L.hint}</p>
        </div>
      </div>
    </section>
  );
}
