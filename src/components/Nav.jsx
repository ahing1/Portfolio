import { sections, sectionIds } from "../data/sections.js";
import { useActiveSection } from "../lib/useActiveSection.js";
import "./Nav.css";

export const Nav = () => {
  const active = useActiveSection(sectionIds);
  return (
    <nav className="nav" aria-label="Primary">
      <a href="#home" className={active === "home" ? "on" : ""} aria-label="Back to top">AH</a>
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className={active === s.id ? "on" : ""}
          aria-current={active === s.id ? "true" : undefined}
        >
          {s.label}
        </a>
      ))}
    </nav>
  );
};
