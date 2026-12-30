"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { contact } from "@/content/copy";
import { projectById } from "@/content/projects";
import { useSite, prefersReducedMotion } from "./site-context";
import { Btn, magnet } from "./Btn";
import { Jump } from "./Jump";
import { Arrow } from "./Arrow";
import { SOCIAL_ICONS } from "./Footer";

/**
 * HERO — the name, me, and a laptop that opens on the real work. Every skill pill
 * around it puts the project built with that skill on the screen. The laptop
 * turns gently towards the cursor and grows as you scroll away.
 */
export default function Hero() {
  const { t, lang } = useSite();
  const h = t.hero;
  const [on, setOn] = useState(0);
  const [touched, setTouched] = useState(false);
  // The footer closes its laptop and sends you here: this one opens again.
  const [opens, setOpens] = useState(0);
  useEffect(() => {
    const again = () => setOpens((n) => n + 1);
    addEventListener("lid:open", again);
    return () => removeEventListener("lid:open", again);
  }, []);
  const sec = useRef<HTMLElement>(null);
  const cur = projectById(h.skills[on].p)!;

  // The screen changes by itself until the visitor picks something.
  useEffect(() => {
    if (touched || prefersReducedMotion()) return;
    const id = setInterval(() => setOn((i) => (i + 1) % h.skills.length), 3400);
    return () => clearInterval(id);
  }, [touched, h.skills.length]);

  useEffect(() => {
    const el = sec.current!;
    if (prefersReducedMotion()) return;
    let raf = 0;
    const goal = { x: 0, y: 0, s: 0 };
    const now = { x: 0, y: 0, s: 0 };
    const step = () => {
      raf = 0;
      let busy = false;
      for (const k of ["x", "y", "s"] as const) {
        now[k] += (goal[k] - now[k]) * 0.1;
        if (Math.abs(goal[k] - now[k]) > 0.0008) busy = true;
        el.style.setProperty(`--${k}`, now[k].toFixed(4));
      }
      if (busy) kick();
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      goal.x = e.clientX / innerWidth - 0.5;
      goal.y = e.clientY / innerHeight - 0.5;
      kick();
    };
    const scroll = () => {
      goal.s = Math.min(1, scrollY / innerHeight);
      kick();
    };
    el.addEventListener("pointermove", move);
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <section id="top" className="pn he" ref={sec}>
      <div className="he__head">
        <h1>
          <span>
            <i>{h.im}</i>
          </span>{" "}
          <span>
            <i className="he__name">{h.name}</i>
          </span>
        </h1>
        <p>{h.role}</p>
      </div>

      <Jump to="contact" className="he__badge" aria-label={h.talk} {...magnet}>
        <svg viewBox="0 0 120 120" aria-hidden>
          <defs>
            <path id="he-c" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" />
          </defs>
          <text>
            <textPath href="#he-c" startOffset="50%" textAnchor="middle" textLength="262" lengthAdjust={lang === "ar" ? "spacingAndGlyphs" : "spacing"}>
              {h.badge}
            </textPath>
          </text>
        </svg>
        <Arrow />
      </Jump>

      <div className="he__a">
        <dl>
          {h.does.map((d) => (
            <div key={d.t}>
              <dt>{d.t}</dt>
              <dd>{d.d}</dd>
            </div>
          ))}
        </dl>
        <b>{h.follow}</b>
        <ul>
          {contact.socials.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} {...magnet}>
                <svg viewBox="0 0 24 24" aria-hidden>
                  {SOCIAL_ICONS[s.name]}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="he__stage">
        <svg className="he__hex" viewBox="0 0 520 580" aria-hidden>
          <path d="M260 24 484 153a28 28 0 0 1 14 24v226a28 28 0 0 1-14 24L274 548a28 28 0 0 1-28 0L36 427a28 28 0 0 1-14-24V177a28 28 0 0 1 14-24L246 32a28 28 0 0 1 28 0z" />
        </svg>
        <Image className="he__me" src="/me/mostafa-hamdi-3.webp" alt={h.name} width={1122} height={1350} priority sizes="(max-width: 820px) 70vw, 36vw" />
        <div className="lap">
          <a key={opens} className="lap__lid" href={cur.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.work.visit}: ${cur.name[lang]}`}>
            <span className="lap__bar" dir="ltr">
              <i />
              <i />
              <i />
              <b key={cur.id}>{cur.url?.replace(/^https?:\/\/|\/$/g, "")}</b>
            </span>
            <span className="lap__view">
              {h.skills.map((s, i) => (
                <Image
                  key={s.p}
                  src={projectById(s.p)!.image}
                  alt=""
                  fill
                  sizes="(max-width: 820px) 92vw, 52vw"
                  loading="eager"
                  className={i === on ? "is-on" : ""}
                />
              ))}
              <span className="lap__shine" />
            </span>
          </a>
          <span className="lap__base" aria-hidden />
        </div>
        <div className="he__cta">
          <Btn to="work" tone="cyan">
            {h.work}
          </Btn>
          <Btn to="contact" tone="white" arrow={false}>
            {h.talk}
          </Btn>
        </div>
      </div>

      <div className="he__b">
        <p>{h.skillsT}</p>
        <div role="group" aria-label={h.skillsT}>
          {h.skills.map((s, i) => (
            <button
              key={s.p}
              type="button"
              aria-pressed={on === i}
              className={`chip${on === i ? " is-on" : ""}`}
              style={{ "--i": i } as CSSProperties}
              onClick={() => {
                setTouched(true);
                setOn(i);
              }}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                setTouched(true);
                setOn(i);
              }}
            >
              {s.n}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
