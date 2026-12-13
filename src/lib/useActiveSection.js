import { useEffect, useState } from "react";

// How far below the top of the window a section must start to count as "current".
// Roughly the floating nav's height plus its top gap.
const NAV_OFFSET = 56;

export const useActiveSection = (ids) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const getCurrent = () => {
      const scrollY = window.scrollY + NAV_OFFSET + 1;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollY) current = id;
      }
      const doc = document.documentElement;
      const atBottom =
        Math.ceil(window.scrollY + window.innerHeight) >= doc.scrollHeight - 1;
      if (atBottom) current = ids[ids.length - 1];
      return current;
    };
    const update = () => setActive(getCurrent());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return active;
};
