import { useEffect, useState, useSyncExternalStore } from "react";

const mediaStore = (query) => ({
  subscribe: (cb) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  },
  get: () => window.matchMedia(query).matches,
});

const reduced = mediaStore("(prefers-reduced-motion: reduce)");
const hover = mediaStore("(hover: hover) and (pointer: fine)");

/** True when the visitor asked the OS for reduced motion. */
export const useReducedMotion = () =>
  useSyncExternalStore(reduced.subscribe, reduced.get, () => false);

/** True on devices with a real hover-capable pointer (mouse/trackpad). */
export const useCanHover = () =>
  useSyncExternalStore(hover.subscribe, hover.get, () => true);

/** True while `ref` is on (or near) screen. Used to pause rAF loops. */
export const useInView = (ref, rootMargin = "100px") => {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
};
