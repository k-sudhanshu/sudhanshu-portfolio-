"use client";
import { useState, useEffect } from "react";

const SECTIONS = [
  "hero",
  "snapshot",
  "built",
  "expertise",
  "projects",
  "achievements",
  "recruiter",
  "contact",
];

export function useActiveSection() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      let current = "hero";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 120) {
          current = id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return active;
}
