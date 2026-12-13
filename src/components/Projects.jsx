import { useState } from "react";
import { projects } from "../data/projects.js";
import { useCanHover } from "../lib/useMotion.js";
import { Eyebrow } from "./Eyebrow.jsx";
import "./Projects.css";

const GAP = 44; // px between exploded plates
const REST = 7; // at rest, plates sit GAP / REST apart

const ExplodedCard = ({ project, index }) => {
  const [open, setOpen] = useState(false);
  const canHover = useCanHover();
  const n = project.layers.length;
  const legendId = `legend-${index}`;

  return (
    <article
      className={`proj ${open ? "open" : ""}`}
      onPointerEnter={(e) => canHover && e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => canHover && e.pointerType === "mouse" && setOpen(false)}
    >
      <div className="stack" aria-hidden="true">
        {project.layers.map(([label, detail], j) => {
          const z = (n - 1 - j) * GAP;
          return (
            <div key={label} className="plate" style={{ zIndex: n - j, transform: `translateZ(${open ? z : z / REST}px)` }}>
              <b>{String(j + 1).padStart(2, "0")} {label}</b>{detail}
            </div>
          );
        })}
      </div>

      <div className="meta">
        <div className="num">{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="chips">
          {project.layers.map(([, detail]) => <span key={detail}>{detail.split(" · ")[0]}</span>)}
        </div>
      </div>
      <div className="metric">{project.metric[0]}<small>{project.metric[1]}</small></div>
      <div className="hint" aria-hidden="true">{canHover ? "hover to explode ↗" : "tap to explode ↗"}</div>

      <div className="legend" id={legendId} aria-hidden={!open}>
        <h4>{project.title}</h4>
        {project.layers.map(([label, detail]) => (
          <div key={label}><span>{label}</span> {detail}</div>
        ))}
      </div>

      {/* Covers the whole card. A real button, so the card's text stays readable to screen readers. */}
      <button
        type="button"
        className="proj-hit"
        aria-expanded={open}
        aria-controls={legendId}
        aria-label={`Show ${project.title} architecture`}
        onClick={(e) => {
          // Mouse users on hover devices already opened it by hovering.
          if (canHover && e.nativeEvent.pointerType === "mouse") return;
          setOpen((o) => !o);
        }}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      />
    </article>
  );
};

export const Projects = () => (
  <section id="projects" className="section">
    <div className="wrap">
      <Eyebrow id="projects">Selected work</Eyebrow>
      <h2 className="sec-title">Things I've <em>shipped</em></h2>
      <p className="lede">Hover or tap a project to pull it apart into the system underneath.</p>
      <div className="pgrid">
        {projects.map((p, i) => <ExplodedCard key={p.title} project={p} index={i} />)}
      </div>
    </div>
  </section>
);
