import { useEffect, useRef } from "react";
import { heroFacts as f } from "../data/hero.js";
import { useCanHover, useReducedMotion } from "../lib/useMotion.js";
import { VenomButton } from "./VenomButton.jsx";
import "./Hero.css";

export const Hero = () => {
  const heroRef = useRef(null);
  const reduced = useReducedMotion();
  const canHover = useCanHover();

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
      {/* data-d: parallax depth, in px of travel */}
      <h1 data-d={28} className="layer name">{f.name[0]}<br /><em>{f.name[1]}</em></h1>
      <p data-d={18} className="layer tag">{f.pitch}</p>
      <div data-d={50} className="layer photo"><img src="/profile2.jpg" alt="" /></div>
      <p data-d={40} className="layer stamp">{f.stamp}</p>

      <div className="hero-ui">
        <VenomButton href="#contact">Get in touch →</VenomButton>
        <a className="resume" href={f.resume} target="_blank" rel="noreferrer">Resume.pdf ↗</a>
      </div>
    </section>
  );
};
