"use client";

import { useEffect, useRef } from "react";
import { contact } from "@/content/copy";
import { useSite, prefersReducedMotion } from "./site-context";
import { Btn } from "./Btn";

/**
 * ABOUT — the story next to a box of skill stickers with real physics: they
 * drop in when you arrive and can be grabbed and thrown.
 */
export default function About() {
  const { t, lang } = useSite();
  const a = t.about;
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!;
    if (prefersReducedMotion()) return;
    let dead = false;
    let stop = () => {};
    const start = async () => {
      const M = (await import("matter-js")).default;
      await document.fonts?.ready;
      if (dead) return;
      const pills = Array.from(el.querySelectorAll<HTMLElement>("[data-pill]"));
      const engine = M.Engine.create({ gravity: { x: 0, y: 1, scale: 0.0014 } });
      let W = el.clientWidth;
      let H = el.clientHeight;
      let walls: Matter.Body[] = [];
      const fence = () => {
        M.Composite.remove(engine.world, walls);
        const o = { isStatic: true, friction: 0.5 };
        walls = [
          M.Bodies.rectangle(W / 2, H + 50, W + 400, 100, o),
          M.Bodies.rectangle(-50, H / 2 - 600, 100, H + 1600, o),
          M.Bodies.rectangle(W + 50, H / 2 - 600, 100, H + 1600, o),
        ];
        M.Composite.add(engine.world, walls);
      };
      fence();
      const bodies = pills.map((p, i) => {
        const w = p.offsetWidth;
        const h = p.offsetHeight;
        const x = Math.min(W - w / 2 - 4, Math.max(w / 2 + 4, W * (0.18 + ((i * 0.37) % 0.66))));
        return M.Bodies.rectangle(x, -60 - i * 85, w, h, { chamfer: { radius: h / 2 - 1 }, restitution: 0.42, friction: 0.35, density: 0.0016, angle: ((i % 5) - 2) * 0.2 });
      });
      M.Composite.add(engine.world, bodies);
      el.classList.add("is-live");

      // Grabbing: one spring from the pointer to the sticker. Touch scroll stays free elsewhere.
      let held: Matter.Constraint | null = null;
      const at = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        // Kept inside the box, so a fast pull can't drag a sticker through a wall.
        return { x: Math.min(W - 30, Math.max(30, e.clientX - r.left)), y: Math.min(H - 30, Math.max(30, e.clientY - r.top)) };
      };
      const down = (e: PointerEvent) => {
        const i = pills.indexOf((e.target as HTMLElement).closest<HTMLElement>("[data-pill]")!);
        if (i < 0) return;
        const p = at(e);
        const b = bodies[i];
        held = M.Constraint.create({ pointA: p, bodyB: b, pointB: { x: p.x - b.position.x, y: p.y - b.position.y }, stiffness: 0.12, damping: 0.08, length: 0 });
        M.Composite.add(engine.world, held);
        el.setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => {
        if (held) held.pointA = at(e);
      };
      const up = () => {
        if (held) M.Composite.remove(engine.world, held);
        held = null;
      };
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);

      let raf = 0;
      let last = 0;
      let seen = false;
      const loop = (now: number) => {
        // Walls are 100px thick: a speed limit keeps hard throws from skipping past them.
        for (const b of bodies) if (b.speed > 38) M.Body.setSpeed(b, 38);
        M.Engine.update(engine, Math.min(16, now - last || 16));
        last = now;
        bodies.forEach((b, i) => {
          if (b.position.y > H + 60 || b.position.x < -60 || b.position.x > W + 60) {
            M.Body.setVelocity(b, { x: 0, y: 0 });
            M.Body.setPosition(b, { x: W / 2, y: -60 });
          }
          const p = pills[i];
          p.style.transform = `translate(${(b.position.x - p.offsetWidth / 2).toFixed(1)}px,${(b.position.y - p.offsetHeight / 2).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`;
        });
        raf = seen ? requestAnimationFrame(loop) : 0;
      };
      const io = new IntersectionObserver(([e]) => {
        seen = e.isIntersecting;
        if (seen && !raf) raf = requestAnimationFrame(loop);
      });
      io.observe(el);
      const ro = new ResizeObserver(() => {
        if (el.clientWidth === W && el.clientHeight === H) return;
        W = el.clientWidth;
        H = el.clientHeight;
        fence();
        bodies.forEach((b) => M.Body.setPosition(b, { x: Math.min(W - 40, Math.max(40, b.position.x)), y: Math.min(H - 30, b.position.y) }));
      });
      ro.observe(el);
      stop = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
        M.Engine.clear(engine);
        el.classList.remove("is-live");
      };
    };
    // The physics library loads only when the box is close.
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        void start();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    near.observe(el);
    return () => {
      dead = true;
      near.disconnect();
      stop();
    };
  }, [lang]);

  return (
    <section id="about" className="pn pn--navy ab">
      <div className="ab__box" ref={box}>
        <p>{a.drag}</p>
        {a.stickers.map((s, i) => (
          <span key={s} data-pill className={`ab__pill ab__pill--${i % 3}`}>
            {s}
          </span>
        ))}
      </div>
      <div className="ab__txt">
        <h2 className="tt">
          {a.title} <em>{a.accent}</em>
        </h2>
        <p>{a.text}</p>
        <ol>
          {a.steps.map((s) => (
            <li key={s.y}>
              <i className="tabular">{s.y}</i>
              <b>{s.t}</b>
              <small>{s.at}</small>
            </li>
          ))}
        </ol>
        <Btn href={contact.cv} download tone="cyan">
          {a.cv}
        </Btn>
      </div>
    </section>
  );
}
