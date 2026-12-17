"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { sections } from "@/content/sections";
import { useSite, prefersReducedMotion } from "./site-context";
import { Monogram } from "./Nav";

/**
 * PROCESS AS A WHATSAPP THREAD.
 * The section is a tall scroll track; a phone sticks to the screen and the
 * real conversation of a project plays out message by message as you
 * scroll. The four steps beside it light up with the day of the thread.
 */
export default function Process() {
  const { t, lang } = useSite();
  const C = sections[lang].chat;
  const steps = t.process.steps;
  const track = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (prefersReducedMotion()) return setCount(C.msgs.length);
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, (-r.top + window.innerHeight * 0.35) / Math.max(1, total)));
      const f = p * C.msgs.length;
      setCount(Math.min(C.msgs.length, Math.floor(f)));
      setTyping(f % 1 > 0.45 && f < C.msgs.length);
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
  }, [C.msgs.length]);

  useEffect(() => {
    const b = body.current;
    if (b) b.scrollTo({ top: b.scrollHeight, behavior: "smooth" });
  }, [count, typing]);

  const visible = C.msgs.slice(0, count);
  const day = visible.length ? visible[visible.length - 1].d : -1;
  const next = C.msgs[count];

  return (
    <section ref={track} className="ct" id="process" aria-labelledby="ct-title">
      <div className="ct__sticky">
        <div className="ct__inner">
          <div className="ct__copy">
            <p className="kicker">{C.kicker}</p>
            <h2 id="ct-title" className="display">
              {C.title} <em>{C.titleAccent}</em>
            </h2>
            <p className="section__sub">{C.sub}</p>
            <ol className="ct__steps">
              {steps.map((s, i) => (
                <li key={s.title} className={i < day ? "is-done" : i === day ? "is-on" : ""}>
                  <span className="ct__dot tabular">{i < day ? "✓" : i + 1}</span>
                  <div>
                    <b>{s.title}</b>
                    <small>{s.meta}</small>
                    <p>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="ct__phone">
            <div className="ct__screen">
              <div className="ct__bar">
                <span className="ct__avatar">
                  <Monogram />
                </span>
                <span>
                  <b>{C.contact}</b>
                  <small>{typing && next?.me ? C.typing : C.status}</small>
                </span>
              </div>
              <div ref={body} className="ct__body" data-lenis-prevent>
                {visible.map((m, i) => (
                  <Fragment key={i}>
                    {(i === 0 || C.msgs[i - 1].d !== m.d) && <span className="ct__day">{C.days[m.d]}</span>}
                    <div className={`ct__msg${m.me ? " is-me" : ""}${m.kind ? ` ct__msg--${m.kind}` : ""}`} style={{ "--i": i } as CSSProperties}>
                      {m.kind === "call" && <span className="ct__ic">📞</span>}
                      {m.kind === "file" && <span className="ct__ic ct__ic--file">PDF</span>}
                      {m.kind === "link" && <span className="ct__thumb" aria-hidden />}
                      <span>
                        {m.kind === "link" ? (
                          <b dir="ltr">{m.t}</b>
                        ) : m.kind ? (
                          <b>{m.t}</b>
                        ) : (
                          m.t
                        )}
                        {m.s && <small>{m.s}</small>}
                      </span>
                      <time aria-hidden>{m.me ? "✓✓" : ""}</time>
                    </div>
                  </Fragment>
                ))}
                {typing && next && (
                  <div className={`ct__msg ct__typing${next.me ? " is-me" : ""}`} aria-hidden>
                    <i />
                    <i />
                    <i />
                  </div>
                )}
              </div>
              <div className="ct__input" aria-hidden>
                <span>{lang === "ar" ? "اكتب رسالة" : "Message"}</span>
                <i>➤</i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
