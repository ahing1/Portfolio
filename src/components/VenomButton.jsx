import { useEffect, useId, useRef } from "react";
import { useCanHover, useReducedMotion } from "../lib/useMotion.js";
import "./VenomButton.css";

const BLOBS = { md: 3, lg: 4 };
const REACH = 360; // px from the button center where blobs start reaching

/**
 * A pill button whose "goo" blobs stretch toward the cursor.
 * Renders an <a> when `href` is given, otherwise a <button>.
 * The blobs listen to the closest <section> so they react before the cursor arrives.
 */
export const VenomButton = ({ size = "md", href, children, className = "", ...rest }) => {
  const filterId = `goo-${useId().replace(/:/g, "")}`;
  const rootRef = useRef(null);
  const blobRefs = useRef([]);
  const canHover = useCanHover();
  const reduced = useReducedMotion();
  const live = canHover && !reduced;

  useEffect(() => {
    const btn = rootRef.current;
    const zone = btn?.closest("section");
    if (!live || !zone) return;
    const blobs = blobRefs.current.filter(Boolean);
    const onMove = (e) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const reach = Math.max(0, 1 - Math.hypot(dx, dy) / REACH);
      blobs.forEach((b, i) => {
        const k = ((i + 1) / (blobs.length + 1)) * reach;
        const x = Math.max(-r.width / 2 - 50, Math.min(r.width / 2 + 50, dx * k));
        const y = Math.max(-90, Math.min(90, dy * k));
        b.style.transform = `translate(${x}px, ${y}px) scale(${1.1 - i * 0.18})`;
      });
    };
    const reset = () => blobs.forEach((b) => (b.style.transform = ""));
    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerleave", reset);
    return () => {
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [live]);

  const Tag = href ? "a" : "button";
  return (
    <Tag ref={rootRef} href={href} className={`venom venom-${size} ${className}`} {...rest}>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id={filterId}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" />
        </filter>
      </svg>
      <span className="venom-goo" style={{ filter: live ? `url(#${filterId})` : "none" }} aria-hidden="true">
        <span className="venom-core" />
        {live &&
          Array.from({ length: BLOBS[size] }, (_, i) => (
            <span key={i} className="venom-blob" ref={(el) => (blobRefs.current[i] = el)} />
          ))}
      </span>
      <span className="venom-label">{children}</span>
    </Tag>
  );
};
