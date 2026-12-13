import { sections } from "../data/sections.js";

/** Section label like "01 Selected work". The number comes from data/sections.js. */
export const Eyebrow = ({ id, className = "", children }) => (
  <div className={`eyebrow ${className}`}>
    <b>{sections.find((s) => s.id === id)?.number}</b> {children}
  </div>
);
