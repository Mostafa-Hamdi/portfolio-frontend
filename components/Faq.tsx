"use client";

import { useState, type CSSProperties } from "react";
import { waLink } from "@/content/copy";
import { sections } from "@/content/sections";
import { useSite } from "./site-context";
import { Monogram } from "./Nav";

/** Objection handling right before the brief. Also emits FAQPage schema. */
export default function Faq() {
  const { lang } = useSite();
  const F = sections[lang].faq;
  const [open, setOpen] = useState(0);

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: F.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };

  return (
    <section className="fq section" id="faq" aria-labelledby="fq-title">
      <div className="fq__grid">
        <div className="fq__side" data-reveal>
          <p className="kicker">{F.kicker}</p>
          <h2 id="fq-title" className="display">
            {F.title} <em>{F.titleAccent}</em>
          </h2>
          <div className="fq__ask">
            <span className="fq__avatar">
              <Monogram />
              <i />
            </span>
            <div>
              <b>{F.still}</b>
              <a href={waLink(F.askWa)} target="_blank" rel="noopener noreferrer" className="btn btn--accent btn--sm">
                {F.ask}
              </a>
            </div>
          </div>
        </div>

        <ul className="fq__list" data-reveal>
          {F.items.map((it, i) => {
            const on = open === i;
            return (
              <li key={it.q} className={`fq__item${on ? " is-open" : ""}`} style={{ "--i": i } as CSSProperties}>
                <button type="button" aria-expanded={on} aria-controls={`fq-a-${i}`} id={`fq-q-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                  <span className="fq__n tabular">{String(i + 1).padStart(2, "0")}</span>
                  <span className="fq__q">{it.q}</span>
                  <span className="fq__plus" aria-hidden />
                </button>
                <div className="fq__a" id={`fq-a-${i}`} role="region" aria-labelledby={`fq-q-${i}`}>
                  <div>
                    <p>{it.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  );
}
