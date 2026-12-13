import { useEffect, useMemo, useRef } from "react";
import { stack } from "../data/stack.js";
import { useInView, useReducedMotion } from "../lib/useMotion.js";
import { Eyebrow } from "./Eyebrow.jsx";
import "./StackSpiral.css";

const GROUPS = [
  ["languages", "lang", "Languages"],
  ["frameworks", "fw", "Frameworks & infra"],
  ["focus", "focus", "Focus"],
];
const STEP = 45; // degrees between chips
const VY = 20; // px vertical rise per chip
const BASE_VEL = 0.006; // chips per frame when idle

export const StackSpiral = () => {
  const reduced = useReducedMotion();
  const wrapRef = useRef(null);
  const chipRefs = useRef([]);
  const inView = useInView(wrapRef);

  // Interleave so the few focus chips are spread around the helix.
  const items = useMemo(() => {
    const flat = GROUPS.flatMap(([key, kind]) => stack[key].map((t) => [t, kind]));
    // Stepping by a stride that shares no factor with the count visits every chip exactly once.
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    let stride = 7;
    while (gcd(stride, flat.length) !== 1) stride++;
    return flat.map((_, i) => flat[(i * stride) % flat.length]);
  }, []);

  const motion = useRef({ t: 0, vel: BASE_VEL });

  useEffect(() => {
    if (reduced || !inView) return;
    const wrap = wrapRef.current;
    const m = motion.current;
    const N = items.length;
    let radius = Math.min(320, window.innerWidth * 0.36);
    // On narrow screens the back of the helix overlaps the front, so fade it almost out.
    let backOpacity = window.innerWidth < 820 ? 0.04 : 0.12;
    let lastY = window.scrollY;
    let dragX = null;
    let hovering = false;

    let drawnT = NaN; // the m.t the chips were last drawn at
    const onResize = () => {
      radius = Math.min(320, window.innerWidth * 0.36);
      backOpacity = window.innerWidth < 820 ? 0.04 : 0.12;
      drawnT = NaN;
    };
    const onScroll = () => { m.vel += (window.scrollY - lastY) * 0.0009; lastY = window.scrollY; };
    const onDown = (e) => { dragX = e.clientX; wrap.setPointerCapture(e.pointerId); };
    const onMove = (e) => { if (dragX !== null) { m.vel = (e.clientX - dragX) * -0.004; dragX = e.clientX; } };
    const onUp = () => (dragX = null);
    const onEnter = (e) => { if (e.pointerType === "mouse") hovering = true; };
    const onLeave = () => (hovering = false);

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerup", onUp);
    wrap.addEventListener("pointercancel", onUp);
    wrap.addEventListener("pointerenter", onEnter);
    wrap.addEventListener("pointerleave", onLeave);

    let raf;
    const tick = () => {
      m.t += m.vel;
      // Hovering eases the spin to a stop so the chips can be read.
      m.vel += ((hovering && dragX === null ? 0 : BASE_VEL) - m.vel) * 0.05;
      if (Math.abs(m.vel) < 1e-5) m.vel = 0;
      // Paused under the mouse: nothing moved, so skip redrawing.
      if (Math.abs(m.t - drawnT) < 1e-4) { raf = requestAnimationFrame(tick); return; }
      drawnT = m.t;
      chipRefs.current.forEach((el, i) => {
        if (!el) return;
        const ph = (((i - m.t) % N) + N) % N;
        const a = ph * STEP;
        const rad = (a * Math.PI) / 180;
        const depth = Math.cos(rad);
        // Position on the helix but never rotate the chip itself, so its text always faces the viewer.
        el.style.transform = `translate3d(${Math.sin(rad) * radius}px, ${(ph - N / 2) * VY}px, ${depth * radius}px)`;
        el.style.opacity = (depth > 0 ? 0.35 + 0.65 * depth : backOpacity).toFixed(2);
        el.style.zIndex = Math.round(depth * 100);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerup", onUp);
      wrap.removeEventListener("pointercancel", onUp);
      wrap.removeEventListener("pointerenter", onEnter);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced, inView, items]);

  return (
    <section id="skills" className="section stack-section">
      <div className="wrap">
        <Eyebrow id="skills">Stack</Eyebrow>
        <h2 className="sec-title">The <em>toolkit</em></h2>
        <p className="lede">{reduced ? "What I build with." : "Hover to pause it, drag to spin it."}</p>
      </div>

      {/* Screen readers (and reduced motion) get the plain grouped list. */}
      <div className={reduced ? "wrap stack-static" : "sr-only"}>
        {GROUPS.map(([key, kind, label]) => (
          <div key={key} className="stack-group">
            <h3>{label}</h3>
            <ul>{stack[key].map((t) => <li key={t} className="chip" data-k={kind}>{t}</li>)}</ul>
          </div>
        ))}
      </div>

      {!reduced && (
        <div className="spiral-wrap" ref={wrapRef} aria-hidden="true">
          <div className="helix">
            {items.map(([t, kind], i) => (
              <div key={t} className="chip" data-k={kind} ref={(el) => (chipRefs.current[i] = el)}>{t}</div>
            ))}
          </div>
          <div className="spiral-legend">
            <span><i style={{ background: "var(--bp)" }} />languages</span>
            <span><i style={{ background: "var(--ink)" }} />frameworks &amp; infra</span>
            <span><i style={{ background: "var(--acc)" }} />focus</span>
          </div>
        </div>
      )}
    </section>
  );
};
