"use client";

import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { clients } from "@/content/clients";
import { sections } from "@/content/sections";
import { useSite } from "./site-context";

/**
 * Two ribbons crossing like an X, running in opposite directions:
 * the stack I build with (navy) and the brands that trusted me (white).
 * Short on purpose — proof at a glance, then on to the story.
 */
export default function Strip() {
  const { lang, t } = useSite();
  const S = sections[lang].strip;
  const tech = t.marquee;

  // Each track holds its content twice so it can loop seamlessly at -50%.
  const techRow = (copy: number) => (
    <Fragment key={copy}>
      {tech.map((x) => (
        <span key={`${copy}-${x}`} className="mq__word" aria-hidden={copy > 0}>
          {x}
          <i aria-hidden>✦</i>
        </span>
      ))}
    </Fragment>
  );
  const logoRow = (copy: number) => (
    <Fragment key={copy}>
      {clients.map((c) => (
        <span
          key={`${copy}-${c.id}`}
          className={`mq__logo mq__logo--${c.id}`}
          title={c.name}
          aria-hidden={copy > 0}
          // equal-area sizing: wide logos get shorter, square ones taller
          style={{ "--r": c.ratio } as CSSProperties}
        >
          <Image src={c.logo} alt={copy > 0 ? "" : c.name} fill sizes="160px" />
        </span>
      ))}
    </Fragment>
  );

  return (
    <section className="mq" aria-label={S.label}>
      <p className="mq__label">
        <b>{S.label}</b>
      </p>
      <div className="mq__x">
        <div className="mq__band mq__band--tech">
          <div className="mq__track">{[0, 1].map(techRow)}</div>
        </div>
        <div className="mq__band mq__band--logos">
          <div className="mq__track mq__track--rev">{[0, 1].map(logoRow)}</div>
        </div>
      </div>
    </section>
  );
}
