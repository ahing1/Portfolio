// Generated background art for the experience accordion. No image files needed.
const mix = (c, pct) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;

/** @returns {import("react").CSSProperties} */
export const panelArt = (kind, hue) => {
  const c1 = `hsl(${hue} 90% 62%)`;
  const c2 = `hsl(${hue} 55% 22%)`;
  const c3 = `hsl(${(hue + 40) % 360} 75% 42%)`;
  const base = { backgroundColor: c2 };
  switch (kind) {
    case "wire":
      return { ...base, backgroundImage: `repeating-linear-gradient(60deg, transparent 0 22px, ${mix(c1, 60)} 22px 23px), repeating-linear-gradient(-60deg, transparent 0 22px, ${mix(c1, 60)} 22px 23px), repeating-linear-gradient(0deg, transparent 0 22px, ${mix(c1, 40)} 22px 23px), radial-gradient(circle at 70% 30%, ${mix(c1, 67)}, transparent 55%)` };
    case "grid":
      return { ...base, backgroundImage: `linear-gradient(${mix(c1, 53)} 1px, transparent 1px), linear-gradient(90deg, ${mix(c1, 53)} 1px, transparent 1px), radial-gradient(circle at 30% 70%, ${c3}, transparent 60%)`, backgroundSize: "32px 32px, 32px 32px, 100% 100%" };
    case "rings":
      return { ...base, backgroundImage: `repeating-radial-gradient(circle at 80% 20%, transparent 0 18px, ${mix(c1, 60)} 18px 19px), radial-gradient(circle at 20% 90%, ${c3}, transparent 60%)` };
    case "radar":
      return { ...base, backgroundImage: `conic-gradient(from 200deg at 60% 45%, ${mix(c1, 80)}, transparent 25%), repeating-radial-gradient(circle at 60% 45%, transparent 0 30px, ${mix(c1, 53)} 30px 31px)` };
    case "strata":
      return { ...base, backgroundImage: `repeating-linear-gradient(170deg, ${c2} 0 14px, ${c3} 14px 16px, ${c2} 16px 40px, ${mix(c1, 40)} 40px 41px), radial-gradient(circle at 80% 80%, ${c1}, transparent 50%)` };
    case "dots":
      return { ...base, backgroundImage: `radial-gradient(${mix(c1, 53)} 2px, transparent 2.5px), radial-gradient(circle at 30% 30%, ${c3}, transparent 60%)`, backgroundSize: "18px 18px, 100% 100%" };
    default: // "arcs"
      return { ...base, backgroundImage: `repeating-radial-gradient(circle at 0% 100%, transparent 0 26px, ${mix(c1, 53)} 26px 27px), linear-gradient(135deg, ${c3}, transparent)` };
  }
};
