import { useEffect, useState } from "react";
import { registerToastListener, unregisterToastListener } from "../lib/toast.js";

export const Toast = () => {
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    let timer;
    registerToastListener((m) => {
      clearTimeout(timer);
      setMsg(m);
      timer = setTimeout(() => setMsg(null), 1500);
    });
    return () => {
      clearTimeout(timer);
      unregisterToastListener();
    };
  }, []);

  if (!msg) return null;
  return (
    <div className="fixed bottom-10 left-1/2 z-50 -translate-x-1/2 border border-accent bg-bg-elev px-4 py-2 font-mono text-sm text-ink shadow-none">
      {msg}
    </div>
  );
};
