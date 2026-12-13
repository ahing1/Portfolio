import { useEffect, useRef } from "react";
import { heroFacts as f } from "../data/hero.js";
import { useCanHover, useInView, useReducedMotion } from "../lib/useMotion.js";
import { VenomButton } from "./VenomButton.jsx";
import "./Hero.css";

const SWEEP_MS = 2200;
const sweepAt = (t) => (t < 0.5 ? Math.max(15, 100 - 170 * t) : 15 + 70 * (t - 0.5)); // 100 → 15 → 50
const clamp = (v) => Math.max(2, Math.min(98, v));

/** One parallax layer. `d` is its depth in px of travel. */
const L = ({ d, className = "", style, children }) => (
  <div className={`layer ${className}`} data-d={d} style={style}>{children}</div>
);

export const Hero = () => {
  const heroRef = useRef(null);
  const edRef = useRef(null);
  const divRef = useRef(null);
  const reduced = useReducedMotion();
  const canHover = useCanHover();
  const inView = useInView(heroRef);

  // Divider: intro sweep, then eased follow of the pointer.
  const state = useRef({ pos: reduced ? 50 : 100, target: 50, start: null, auto: !reduced });
  useEffect(() => {
    const hero = heroRef.current;
    const s = state.current;
    const set = (p) => {
      edRef.current.style.clipPath = `inset(0 0 0 ${p}%)`;
      divRef.current.style.left = `${p}%`;
    };
    if (reduced) { s.auto = false; s.pos = s.target; }
    set(s.pos);

    const toPct = (e) => {
      const r = hero.getBoundingClientRect();
      return clamp(((e.clientX - r.left) / r.width) * 100);
    };
    // The loop only runs while the divider is moving; pointer input restarts it.
    let raf = 0;
    const tick = (now) => {
      raf = 0;
      if (s.auto) {
        s.start ??= now;
        const t = (now - s.start) / SWEEP_MS;
        if (t >= 1) { s.auto = false; s.pos = s.target = 50; } else s.pos = sweepAt(t);
      } else {
        s.pos += (s.target - s.pos) * 0.14;
        if (Math.abs(s.target - s.pos) < 0.05) s.pos = s.target;
      }
      set(s.pos);
      if (s.auto || s.pos !== s.target) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf && inView && !reduced) raf = requestAnimationFrame(tick); };

    let dragging = false;
    const move = (e) => {
      if (e.target.closest?.(".hero-ui")) return;
      if (e.pointerType !== "mouse" && !dragging) return;
      s.auto = false;
      s.target = toPct(e);
      if (reduced) { s.pos = s.target; set(s.pos); } else kick();
    };
    const down = (e) => {
      if (e.pointerType === "mouse" || e.target.closest?.(".hero-ui")) return;
      dragging = true;
      move(e);
    };
    const up = () => (dragging = false);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);

    kick();
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [inView, reduced]);

  // Parallax: hover devices only.
  useEffect(() => {
    const hero = heroRef.current;
    if (!canHover || reduced) return;
    const layers = [...hero.querySelectorAll("[data-d]")];
    const move = (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((l) => {
        const d = +l.dataset.d;
        l.style.transform = `translate3d(${-x * d}px, ${-y * d}px, 0)`;
      });
    };
    const reset = () => layers.forEach((l) => (l.style.transform = ""));
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [canHover, reduced]);

  return (
    <section id="home" ref={heroRef} className="hero">
      <h1 className="sr-only">{f.name.join(" ")}</h1>
      <p className="sr-only">{f.pitch}</p>

      <div className="side bp" aria-hidden="true">
        <div className="lbl">◧ spec sheet — rev.2026</div>
        <L d={28} className="name">{f.name[0]}<br />{f.name[1]}</L>
        <L d={18} className="tag">
          {f.spec.map(([k, v]) => (
            <div key={k}><span className="k">{k.padEnd(10, ".")}</span> {v}</div>
          ))}
        </L>
        <L d={50} className="photo"><span className="fig">FIG.01 — SUBJECT</span><img src="/profile2.jpg" alt="" /></L>
        {f.callouts.map((c, i) => (
          <L key={c} d={60} className="callout" style={{ top: `${30 + i * 14}%` }}>{c}</L>
        ))}
      </div>

      <div className="side ed" ref={edRef} aria-hidden="true">
        <div className="lbl">the human version →</div>
        <L d={28} className="name">{f.name[0]}<br /><em>{f.name[1]}</em></L>
        <L d={18} className="tag">{f.pitch}</L>
        <L d={50} className="photo"><img src="/profile2.jpg" alt="" /></L>
        <L d={40} className="stamp">{f.stamp}</L>
      </div>

      <div className="divider" ref={divRef} aria-hidden="true"><span>⇆</span></div>

      <div className="hero-ui">
        <VenomButton href="#contact">Get in touch →</VenomButton>
        <a className="resume" href={f.resume} target="_blank" rel="noreferrer">Resume.pdf ↗</a>
      </div>
    </section>
  );
};
