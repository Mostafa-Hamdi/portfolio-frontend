"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { contact, waLink } from "@/content/copy";
import { useSite, prefersReducedMotion } from "./site-context";
import { Monogram } from "./Nav";
import { Arrow } from "./Arrow";
import { Jump } from "./Jump";

const LINKS = ["work", "services", "process", "faq", "contact"] as const;

export const SOCIAL_ICONS: Record<string, ReactNode> = {
  LinkedIn: (
    <>
      <rect x="4" y="9" width="3.2" height="11" rx=".6" />
      <circle cx="5.6" cy="5.6" r="1.9" />
      <path d="M10 9h3v1.6c.6-1 1.8-1.9 3.6-1.9 2.8 0 4.4 1.7 4.4 5V20h-3.3v-5.6c0-1.6-.6-2.6-2-2.6s-2.4 1-2.4 2.6V20H10z" />
    </>
  ),
  Instagram: (
    <path
      fillRule="evenodd"
      d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm4 3.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM17 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
    />
  ),
  TikTok: <path d="M14 3h3c.3 2.2 1.7 3.7 4 4v3c-1.5 0-2.9-.4-4-1.2V15a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 3 2.8z" />,
  Facebook: <path d="M14 8.5h2.5V5H14c-2.6 0-4 1.7-4 4.2V11H8v3.3h2V21h3.4v-6.7H16l.5-3.3h-3.1V9.6c0-.7.3-1.1.6-1.1z" />,
};

type Trace = { d: string; sx: number; sy: number };

/**
 * FOOTER — "The Board".
 * The brand mark is a chip (hexagon frame) with a gem node at its core, so the
 * footer is a circuit board: the chip sits in the middle and copper traces
 * run from it to every link. Hover a link and a cyan signal travels from the
 * chip to it; hover the chip and every trace lights up. When idle, signals
 * keep flowing at random, and the board's dot grid lights up around the cursor.
 */
export default function Footer() {
  const { lang, t } = useSite();
  const f = t.footer;
  const wa = waLink(t.hero.wa);
  const board = useRef<HTMLDivElement>(null);
  const chip = useRef<HTMLAnchorElement>(null);
  const sigs = useRef<(SVGPathElement | null)[]>([]);
  const [traces, setTraces] = useState<Trace[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [live, setLive] = useState<number | "all" | null>(null);
  const [now, setNow] = useState<{ time: string; open: boolean } | null>(null);
  const [copied, setCopied] = useState(false);

  // Cairo clock + availability
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(lang === "ar" ? "ar-EG" : "en-GB", { timeZone: "Africa/Cairo", hour: "numeric", minute: "2-digit" });
    const hourFmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "numeric", hourCycle: "h23" });
    const tick = () => {
      const d = new Date();
      const h = Number(hourFmt.format(d));
      setNow({ time: fmt.format(d), open: h >= 10 && h < 23 });
    };
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, [lang]);

  // Route a PCB-style trace (straight → 45° → straight) from the chip to every pin.
  const route = useCallback(() => {
    const b = board.current;
    const c = chip.current;
    if (!b || !c) return;
    const br = b.getBoundingClientRect();
    const cr = c.querySelector(".pc__die")?.getBoundingClientRect() ?? c.getBoundingClientRect();
    const pads = Array.from(b.querySelectorAll<HTMLElement>("[data-pad]"));
    const cx = cr.left + cr.width / 2;
    const groups = { l: [] as HTMLElement[], r: [] as HTMLElement[] };
    pads.forEach((p) => {
      const r = p.getBoundingClientRect();
      (r.left + r.width / 2 < cx ? groups.l : groups.r).push(p);
    });
    const out: Trace[] = new Array(pads.length);
    (["l", "r"] as const).forEach((side) => {
      const list = groups[side];
      list.forEach((p, i) => {
        const r = p.getBoundingClientRect();
        const px = r.left + r.width / 2 - br.left;
        const py = r.top + r.height / 2 - br.top;
        const sx = (side === "l" ? cr.left : cr.right) - br.left;
        const sy = cr.top - br.top + cr.height * (list.length > 1 ? 0.18 + (0.64 * i) / (list.length - 1) : 0.5);
        const dir = side === "l" ? -1 : 1;
        const x1 = sx + dir * 22;
        const dy = py - sy;
        const k = Math.max(0, Math.min(Math.abs(dy), Math.abs(px - x1) - 26));
        const x2 = x1 + dir * k;
        const y2 = sy + Math.sign(dy) * k;
        out[pads.indexOf(p)] = { sx, sy, d: `M${sx.toFixed(1)} ${sy.toFixed(1)} H${x1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} V${py.toFixed(1)} H${px.toFixed(1)}` };
      });
    });
    setSize({ w: br.width, h: br.height });
    setTraces(out);
  }, []);

  useEffect(() => {
    const b = board.current;
    if (!b) return;
    route();
    const ro = new ResizeObserver(() => route());
    ro.observe(b);
    document.fonts?.ready.then(route);
    return () => ro.disconnect();
  }, [route, lang]);

  // Idle data: a random trace fires every so often while the board is on screen.
  useEffect(() => {
    const b = board.current;
    if (!b || prefersReducedMotion()) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const fire = () => {
      const list = sigs.current.filter(Boolean) as SVGPathElement[];
      if (!list.length) return;
      const el = list[Math.floor(Math.random() * list.length)];
      el.classList.remove("is-ping");
      void el.getBoundingClientRect();
      el.classList.add("is-ping");
    };
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = setInterval(fire, 700);
    });
    io.observe(b);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, []);

  const glow = (e: React.PointerEvent<HTMLDivElement>) => {
    const b = board.current;
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty("--bx", `${e.clientX - r.left}px`);
    b.style.setProperty("--by", `${e.clientY - r.top}px`);
  };

  const copyEmail = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  // Pins, in order. Index = trace index.
  let n = -1;
  // `to` = an in-page section (scrolls with JS); otherwise a normal link.
  const pin = (body: ReactNode, props: React.AnchorHTMLAttributes<HTMLAnchorElement> & { to?: string }, code: string) => {
    n += 1;
    const i = n;
    const { to, ...rest } = props;
    const shared = {
      className: `pc__pin${live === i || live === "all" ? " is-live" : ""}`,
      onPointerEnter: () => setLive(i),
      onPointerLeave: () => setLive(null),
      onFocus: () => setLive(i),
      onBlur: () => setLive(null),
    };
    const inner = (
      <>
        <span className="pc__pad" data-pad aria-hidden />
        <small aria-hidden>{code}</small>
        <span className="pc__txt">{body}</span>
      </>
    );
    return to ? (
      <Jump key={i} to={to} {...shared}>
        {inner}
      </Jump>
    ) : (
      <a key={i} {...shared} {...rest}>
        {inner}
      </a>
    );
  };

  const words = f.big.split(" ");
  const lastWord = words.pop();

  return (
    <footer className="pc">
      <div className="pc__top">
        <div>
          <p className={`pc__status${now?.open === false ? " is-off" : ""}`}>
            <i aria-hidden />
            {now ? (now.open ? f.open : f.closed) : f.open}
            <span className="tabular">· {now?.time ?? "—"}</span>
          </p>
          <h2 className="pc__title">
            {words.join(" ")} <em>{lastWord}</em>
          </h2>
        </div>
        <p className="pc__lead">{f.lead}</p>
      </div>

      <div ref={board} className={`pc__board${live !== null ? " is-hot" : ""}`} onPointerMove={glow}>
        <svg className="pc__traces" width={size.w} height={size.h} viewBox={`0 0 ${size.w || 1} ${size.h || 1}`} aria-hidden>
          {traces.map((tr, i) =>
            tr ? (
              <g key={i} className={live === i || live === "all" ? "is-live" : ""}>
                <path className="pc__trace" d={tr.d} />
                <path
                  className="pc__sig"
                  d={tr.d}
                  pathLength={100}
                  ref={(el) => void (sigs.current[i] = el)}
                  onAnimationEnd={(e) => e.currentTarget.classList.remove("is-ping")}
                />
                <circle className="pc__via" cx={tr.sx} cy={tr.sy} r={3.2} />
              </g>
            ) : null,
          )}
        </svg>

        <nav className="pc__col pc__col--a" aria-label={f.nav}>
          <h3>{f.nav}</h3>
          {LINKS.map((id, i) => pin(t.nav.sections[id], { to: id }, `N${String(i + 1).padStart(2, "0")}`))}
        </nav>

        <a
          ref={chip}
          className={`pc__chip${live === "all" ? " is-live" : ""}`}
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          onPointerEnter={() => setLive("all")}
          onPointerLeave={() => setLive(null)}
        >
          <span className="pc__die">
            <Monogram className="monogram pc__mark" />
            <span className="pc__legs" aria-hidden />
          </span>
          <span className="pc__cta">
            {t.nav.cta}
            <Arrow />
          </span>
          <small>{f.core}</small>
        </a>

        <div className="pc__col pc__col--b">
          <h3>{f.contactT}</h3>
          {pin(
            <>
              {f.whatsapp} <b dir="ltr">{contact.phoneDisplay}</b>
            </>,
            { href: wa, target: "_blank", rel: "noopener noreferrer" },
            "C01",
          )}
          {pin(
            <>
              <b>{contact.email}</b>
              <span className={`pc__copy${copied ? " is-done" : ""}`} aria-live="polite">
                {copied ? f.copied : f.copy}
              </span>
            </>,
            { href: `mailto:${contact.email}`, onClick: copyEmail, title: f.copy },
            "C02",
          )}
          {pin(<>{f.cv} ↓</>, { href: contact.cv, download: true }, "C03")}
          {contact.socials.slice(0, 2).map((s, k) =>
            pin(
              <>
                <svg viewBox="0 0 24 24" aria-hidden className="pc__ico">
                  {SOCIAL_ICONS[s.name]}
                </svg>
                {s.name}
              </>,
              { href: s.href, target: "_blank", rel: "noopener noreferrer" },
              `S0${k + 1}`,
            ),
          )}
        </div>
      </div>

      <div className="pc__base">
        <span>
          © {new Date().getFullYear()} Mostafa Hamdi — {f.rights}
        </span>
        <ul className="pc__social">
          {contact.socials.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}>
                <svg viewBox="0 0 24 24" aria-hidden>
                  {SOCIAL_ICONS[s.name]}
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <span>{f.made}</span>
      </div>
    </footer>
  );
}
