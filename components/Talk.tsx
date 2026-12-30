"use client";

import { useState, type FormEvent } from "react";
import { contact, waLink } from "@/content/copy";
import { useSite } from "./site-context";
import { Arrow } from "./Arrow";
import { magnet } from "./Btn";

type Field = "name" | "phone" | "email";

/** CONTACT — four fields, one button. Sends to the same Google Sheet endpoint and keys as before. */
export default function Talk() {
  const { t, lang } = useSite();
  const s = t.talk;
  const [v, setV] = useState({ name: "", phone: "", email: "", message: "" });
  const [errs, setErrs] = useState<Partial<Record<Field, boolean>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const bad = {
      name: !v.name.trim(),
      phone: !/^\+?[0-9٠-٩\s\-()]{6,20}$/.test(v.phone.trim()),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()),
    };
    setErrs(bad);
    const first = (["name", "phone", "email"] as Field[]).find((k) => bad[k]);
    if (first) return void e.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
    setState("sending");
    try {
      await fetch(contact.formEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v.name.trim(),
          email: v.email.trim(),
          phone: v.phone.trim(),
          message: v.message.trim(),
          lang,
          page: window.location.href,
          sentAt: new Date().toISOString(),
        }),
      });
      setState("sent");
    } catch {
      setState("error");
    }
  };

  const field = (k: Field, label: string, ph: string, type: string, auto: string) => (
    <label className={errs[k] ? "is-bad" : ""}>
      <span>{label}</span>
      <input
        name={k}
        type={type}
        value={v[k]}
        placeholder={ph}
        autoComplete={auto}
        dir={k === "name" ? undefined : "ltr"}
        aria-invalid={!!errs[k]}
        onChange={(e) => {
          setV((o) => ({ ...o, [k]: e.target.value }));
          setErrs((o) => ({ ...o, [k]: false }));
        }}
      />
      {errs[k] && <em role="alert">{s.errs[k]}</em>}
    </label>
  );

  return (
    <section id="contact" className="pn pn--cyan ta">
      <div className="ta__head">
        <h2>{s.title}</h2>
        <p>{s.sub}</p>
        <div className="ta__ways">
          <a href={`mailto:${contact.email}`} dir="ltr">
            {contact.email}
          </a>
          <a href={waLink(t.wa)} target="_blank" rel="noopener noreferrer" dir="ltr">
            {contact.phoneDisplay}
          </a>
        </div>
      </div>
      {state === "sent" ? (
        <div className="ta__done" role="status">
          <svg viewBox="0 0 60 60" aria-hidden>
            <circle cx="30" cy="30" r="27" pathLength={1} />
            <path d="m19 31 8 8 15-17" pathLength={1} />
          </svg>
          <b>{s.sentT}</b>
          <p>{s.sentS}</p>
          <button
            type="button"
            className="al__more"
            onClick={() => {
              setV((o) => ({ ...o, message: "" }));
              setState("idle");
            }}
          >
            {s.again}
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          {field("name", s.name, s.namePh, "text", "name")}
          {field("phone", s.phone, s.phonePh, "tel", "tel")}
          {field("email", s.email, s.emailPh, "email", "email")}
          <label className="ta__msg">
            <span>{s.msg}</span>
            <textarea name="message" rows={3} value={v.message} placeholder={s.msgPh} onChange={(e) => setV((o) => ({ ...o, message: e.target.value }))} />
          </label>
          <button type="submit" className="ta__send" disabled={state === "sending"} {...magnet}>
            <span>{state === "sending" ? s.sending : s.send}</span>
            <Arrow />
          </button>
          {state === "error" && (
            <p className="ta__err" role="alert">
              {s.error}{" "}
              <a href={waLink(t.wa)} target="_blank" rel="noopener noreferrer">
                {t.footer.whatsapp}
              </a>
            </p>
          )}
        </form>
      )}
    </section>
  );
}
