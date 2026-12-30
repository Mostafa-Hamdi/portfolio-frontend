"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { contact } from "@/content/copy";
import { useSite } from "./site-context";
import { SOCIAL_ICONS } from "./Footer";
import { magnet } from "./Btn";

const part = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" });

/** RIGHT NOW — three small live cards: my clock, what I'm learning, where I teach. */
export default function Now() {
  const { t, lang } = useSite();
  const n = t.now;
  const [time, setTime] = useState<{ h: number; m: number; s: number } | null>(null);

  useEffect(() => {
    const tick = () => {
      const v = Object.fromEntries(part.formatToParts(new Date()).map((x) => [x.type, Number(x.value)]));
      setTime({ h: v.hour, m: v.minute, s: v.second });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const day = time ? time.h >= 6 && time.h < 18 : true;
  const awake = time ? time.h >= 10 && time.h < 23 : true;
  const label = time ? new Intl.DateTimeFormat(lang === "ar" ? "ar-EG" : "en-US", { timeZone: "Africa/Cairo", hour: "numeric", minute: "2-digit" }).format(new Date()) : "";
  const teach = contact.socials.filter((s) => s.name === "TikTok" || s.name === "Instagram");

  return (
    <section id="now" className="no">
      <div className={`pn no__clock${day ? "" : " is-night"}`}>
        <span className="no__sun" aria-hidden />
        <div>
          <h3>{n.cairo}</h3>
          <b className="tabular">{label}</b>
          <p>{awake ? n.day : n.night}</p>
        </div>
        <div className="no__dial" aria-hidden style={time ? ({ "--h": (time.h % 12) * 30 + time.m / 2, "--m": time.m * 6, "--sec": time.s * 6 } as CSSProperties) : undefined}>
          {Array.from({ length: 12 }, (_, i) => (
            <u key={i} style={{ "--i": i } as CSSProperties} />
          ))}
          <i />
          <i />
          <i />
        </div>
      </div>

      <div className="pn pn--cyan no__learn">
        <h3>{n.learnT}</h3>
        <ul>
          {n.learn.map((x) => (
            <li key={x} data-t={x}>
              {x}
            </li>
          ))}
        </ul>
      </div>

      <div className="pn no__teach">
        <h3>{n.teachT}</h3>
        <p>{n.teach}</p>
        <div>
          {teach.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" {...magnet}>
              <svg viewBox="0 0 24 24" aria-hidden>
                {SOCIAL_ICONS[s.name]}
              </svg>
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
