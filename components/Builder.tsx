"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { contact } from "@/content/copy";
import { useSite } from "./site-context";
import { Arrow } from "./Arrow";
import { Monogram } from "./Nav";

type Key = "type" | "platform" | "timeline" | "budget";
const KEYS: Key[] = ["type", "platform", "timeline", "budget"];
const STEPS = KEYS.length + 1;

// Which "type" option each audience segment pre-selects.
const SEGMENT_TYPE: Record<string, number> = { ecommerce: 0, business: 1, startup: 2, education: 3, agency: 4 };

/**
 * CONTACT — a boarding pass. One question at a time (number keys work);
 * every answer is printed on the ticket and the plane moves along the route
 * from IDEA to LIVE. The finished ticket goes to WhatsApp as plain text, or
 * to the same Google Sheet endpoint the old contact form used.
 */
export default function Builder() {
  const { t, segment } = useSite();
  const b = t.builder;
  const T = b.ticket;
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState<Partial<Record<Key, number>>>({});
  const [typeTouched, setTypeTouched] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [errs, setErrs] = useState<{ name?: boolean; email?: boolean; phone?: boolean }>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [booked, setBooked] = useState(false);
  const [no, setNo] = useState("MH-0000");
  const sec = useRef<HTMLElement>(null);
  const visible = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => setNo(`MH-${Math.floor(1000 + Math.random() * 9000)}`), []);

  // Follow the audience segment chosen earlier on the page, until the user picks a type.
  useEffect(() => {
    if (!typeTouched) setPick((p) => ({ ...p, type: SEGMENT_TYPE[segment] }));
  }, [segment, typeTouched]);

  const choose = (k: Key, i: number) => {
    if (k === "type") setTypeTouched(true);
    setPick((p) => ({ ...p, [k]: i }));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStep((s) => Math.min(STEPS - 1, s + 1)), 320);
  };

  // Number keys pick an option while this section is on screen.
  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (step >= KEYS.length) return;
    const k = KEYS[step];
    const onKey = (e: KeyboardEvent) => {
      if (!visible.current || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      const n = Number(e.key);
      if (n >= 1 && n <= b.groups[k].options.length) choose(k, n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, b]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const val = (k: Key) => (pick[k] !== undefined ? b.groups[k].options[pick[k]!] : "");
  const answered = KEYS.filter((k) => pick[k] !== undefined).length + (name.trim() ? 1 : 0);
  const progress = answered / STEPS;

  const text = useMemo(
    () =>
      [
        b.waIntro,
        ...KEYS.filter((k) => pick[k] !== undefined).map((k) => `• ${b.groups[k].label.replace(/[؟?]$/, "")}: ${b.groups[k].options[pick[k]!]}`),
        `• ${T.no}: ${no}`,
        notes.trim() && `\n${notes.trim()}`,
      ]
        .filter(Boolean)
        .join("\n"),
    [b, T, pick, notes, no],
  );

  // Same request the old site's contact form sent: { name, email, phone, message } → Google Sheet.
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const bad = {
      name: !name.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
      phone: !/^\+?[0-9\s\-()]{6,20}$/.test(phone.trim()),
    };
    setErrs(bad);
    if (bad.name || bad.email || bad.phone) return;
    setState("sending");
    try {
      await fetch(contact.formEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        // Everything the visitor entered. name/email/phone/message match the old
        // sheet's columns; the rest are extra fields for the next backend.
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: text,
          projectType: val("type"),
          platform: val("platform"),
          timeline: val("timeline"),
          budget: val("budget"),
          notes: notes.trim(),
          segment,
          bookingRef: no,
          lang: document.documentElement.lang,
          page: window.location.href,
          sentAt: new Date().toISOString(),
        }),
      });
      setState("sent");
      setBooked(true);
    } catch {
      setState("error");
    }
  };

  const fields: { l: string; v: string }[] = [
    { l: T.project, v: val("type") },
    { l: T.platform, v: val("platform") },
    { l: T.depart, v: val("timeline") },
    { l: T.cls, v: val("budget") },
    { l: T.passenger, v: name.trim() },
    { l: T.gate, v: phone.trim() || email.trim() },
  ];

  const isLast = step === KEYS.length;
  const k = KEYS[step];

  return (
    <section ref={sec} className="bp section" id="contact" aria-labelledby="bp-title">
      <header className="section__head section__head--center" data-reveal>
        <p className="kicker">{b.kicker}</p>
        <h2 id="bp-title" className="display">
          {b.title} <em>{b.titleAccent}</em>
        </h2>
        <p className="section__sub">{b.sub}</p>
      </header>

      <div className="bp__wrap" data-reveal>
        <div className="bp__grid">
          {/* -------- questions -------- */}
          <div className="qz">
            <div className="qz__top">
              <span className="qz__count tabular">
                {b.step} {step + 1} {b.of} {STEPS}
              </span>
              <div className="qz__segs">
                {Array.from({ length: STEPS }, (_, i) => {
                  const done = i < KEYS.length ? pick[KEYS[i]] !== undefined : !!name.trim();
                  return (
                    <button
                      key={i}
                      type="button"
                      className={`qz__seg${i === step ? " is-on" : ""}${done ? " is-done" : ""}`}
                      onClick={() => setStep(i)}
                      aria-label={`${b.step} ${i + 1}`}
                      aria-current={i === step ? "step" : undefined}
                    />
                  );
                })}
              </div>
            </div>

            <div className="qz__q" key={step}>
              {!isLast ? (
                <>
                  <h3 id={`qz-${k}`}>{b.groups[k].label}</h3>
                  <div className="qz__opts" role="radiogroup" aria-labelledby={`qz-${k}`}>
                    {b.groups[k].options.map((o, i) => (
                      <button
                        key={o}
                        type="button"
                        role="radio"
                        aria-checked={pick[k] === i}
                        className={`qz__opt${pick[k] === i ? " is-on" : ""}`}
                        style={{ "--i": i } as CSSProperties}
                        onClick={() => choose(k, i)}
                      >
                        <kbd>{i + 1}</kbd>
                        <span>{o}</span>
                        <i aria-hidden />
                      </button>
                    ))}
                  </div>
                </>
              ) : state === "sent" ? (
                <div className="qz__done" role="status">
                  <span className="qz__check" aria-hidden>
                    ✓
                  </span>
                  <h3>{b.sentTitle}</h3>
                  <p>{b.sent}</p>
                  <button
                    type="button"
                    className="btn btn--line"
                    onClick={() => {
                      setState("idle");
                      setBooked(false);
                      setPick({});
                      setNotes("");
                      setStep(0);
                    }}
                  >
                    {b.again}
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <h3>{b.contactQ}</h3>
                  <div className="qz__fields">
                    <label className={errs.name ? "is-bad" : ""}>
                      <span>{b.name}</span>
                      <input value={name} onChange={(e) => setName(e.target.value)} placeholder={b.namePh} autoComplete="name" aria-invalid={!!errs.name} />
                      {errs.name && <em>{b.errName}</em>}
                    </label>
                    <label className={errs.phone ? "is-bad" : ""}>
                      <span>{b.phone}</span>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={b.phonePh}
                        inputMode="tel"
                        autoComplete="tel"
                        dir="ltr"
                        aria-invalid={!!errs.phone}
                      />
                      {errs.phone && <em>{b.errPhone}</em>}
                    </label>
                    <label className={`qz__wide${errs.email ? " is-bad" : ""}`}>
                      <span>{b.email}</span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={b.emailPh}
                        autoComplete="email"
                        dir="ltr"
                        aria-invalid={!!errs.email}
                      />
                      {errs.email && <em>{b.errEmail}</em>}
                    </label>
                    <label className="qz__wide">
                      <span>{b.notes}</span>
                      <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={b.notesPh} />
                    </label>
                  </div>
                  <button type="submit" className="btn btn--accent btn--lg qz__submit" disabled={state === "sending"}>
                    {state === "sending" ? b.sending : b.sendForm}
                    <Arrow />
                  </button>
                  {state === "error" && (
                    <p className="qz__status is-error" role="alert">
                      {b.error}
                    </p>
                  )}
                </form>
              )}
            </div>

            <div className="qz__nav">
              {step > 0 ? (
                <button type="button" className="qz__link" onClick={() => setStep(step - 1)}>
                  <span className="qz__back" aria-hidden>
                    <Arrow />
                  </span>
                  {b.back}
                </button>
              ) : (
                <span />
              )}
              {!isLast && (
                <>
                  <span className="qz__keys">{b.keys}</span>
                  <button type="button" className="qz__link" onClick={() => setStep(step + 1)}>
                    {b.skip}
                    <Arrow />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* -------- the ticket -------- */}
          <aside className={`tk${booked ? " is-booked" : ""}`} style={{ "--prog": progress } as CSSProperties} aria-label={T.title}>
            <div className="tk__main">
              <div className="tk__head">
                <span className="tk__brand">
                  <Monogram />
                  <span>
                    <b>{T.title}</b>
                    <small>{T.sub}</small>
                  </span>
                </span>
                <span className="tk__no">
                  <small>{T.no}</small>
                  <b className="tabular">{no}</b>
                </span>
              </div>

              <div className="tk__route">
                <span className="tk__city">
                  <b>{T.fromCode}</b>
                  <small>{T.from}</small>
                </span>
                <span className="tk__path" aria-hidden>
                  <i className="tk__line" />
                  <svg className="tk__plane" viewBox="0 0 24 24">
                    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
                  </svg>
                </span>
                <span className="tk__city">
                  <b>{T.toCode}</b>
                  <small>{T.to}</small>
                </span>
              </div>

              <dl className="tk__fields">
                {fields.map((f) => (
                  <div key={f.l} className={f.v ? "is-set" : ""}>
                    <dt>{f.l}</dt>
                    <dd key={f.v}>{f.v || "—"}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="tk__stub">
              <div className="tk__barcode" aria-hidden />
              <small>{T.foot}</small>
            </div>

            <span className="tk__stamp" aria-hidden={!booked}>
              {T.stamp}
            </span>
          </aside>
        </div>
      </div>
    </section>
  );
}
