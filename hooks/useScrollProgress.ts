"use client";
import { useState, useEffect, useRef } from "react";

/** Scroll progress 0–100 with eased interpolation for smooth progress bar */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const target = useRef(0);
  const current = useRef(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const updateTarget = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      target.current =
        docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    };

    const tick = () => {
      const diff = target.current - current.current;
      if (Math.abs(diff) > 0.05) {
        current.current += diff * 0.1;
        setProgress(current.current);
      }
      raf.current = requestAnimationFrame(tick);
    };

    updateTarget();
    window.addEventListener("scroll", updateTarget, { passive: true });
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", updateTarget);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return progress;
}
