import { useState } from "react";
import { experience } from "../data/experience.js";
import { panelArt } from "../lib/panelArt.js";
import { Eyebrow } from "./Eyebrow.jsx";
import "./Experience.css";

export const Experience = () => {
  const [active, setActive] = useState(0);
  // Transitions switch on only after the first interaction, so resizing across
  // the mobile breakpoint doesn't animate the panels collapsing.
  const [ready, setReady] = useState(false);
  const activate = (i) => { setReady(true); setActive(i); };

  return (
    <section id="experience" className="section">
      <div className="wrap">
        <Eyebrow id="experience">Experience</Eyebrow>
        <h2 className="sec-title">Where I've <em>been</em></h2>
        <p className="lede">Pick a chapter.</p>
        <div className={`acc ${ready ? "ready" : ""}`}>
          {experience.map((e, i) => {
            const on = i === active;
            return (
              <button
                key={e.role}
                type="button"
                className={`panel ${on ? "on" : ""}`}
                aria-expanded={on}
                onPointerEnter={(ev) => ev.pointerType === "mouse" && activate(i)}
                onFocus={() => activate(i)}
                onClick={() => activate(i)}
              >
                <span className="art" style={panelArt(e.art.kind, e.art.hue)} aria-hidden="true" />
                <span className="badge">{e.period.slice(0, 4)}</span>
                <span className="vert" aria-hidden={on}>{e.company}</span>
                <span className="body">
                  <span className="per">{e.period}</span>
                  <span className="role">{e.title}</span>
                  <span className="loc">{e.company} · {e.location}</span>
                  {e.description && <span className="desc">{e.description}</span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
