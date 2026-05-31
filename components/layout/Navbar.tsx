"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { NAV_LINKS, SPRING } from "@/lib/constants";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function Navbar() {
  const active = useActiveSection();
  const progress = useScrollProgress();
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 80], ["rgba(8, 8, 12, 0)", "rgba(8, 8, 12, 0.9)"]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  return (
    <motion.header
      style={{ backgroundColor: bg }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg"
    >
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-[var(--border)]"
        style={{ opacity: borderOpacity }}
      />
      <div
        className="progress-bar absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[var(--accent)] via-[var(--purple)] to-transparent opacity-90"
        style={{ width: `${progress}%` }}
      />

      <nav className="max-w-[1100px] mx-auto px-6 md:px-8 h-[3.25rem] flex items-center justify-between">
        <a
          href="#hero"
          className="font-mono text-[11px] font-medium text-[var(--text)] tracking-[0.12em] hover:text-[var(--accent)]"
        >
          SK<span className="text-[var(--accent)]">.</span>dev
        </a>

        <div className="hidden md:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase rounded-md ${
                  isActive
                    ? "text-[var(--accent)]"
                    : "text-[var(--text3)] hover:text-[var(--text2)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-md bg-[var(--accent-dim)] border border-[rgba(0,255,135,0.15)]"
                    transition={SPRING.nav}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <kbd className="hidden lg:inline font-mono text-[9px] text-[var(--text3)] opacity-50">
            ⌘K
          </kbd>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[9px] text-[var(--text3)]">
            <span className="pulse-dot" />
            Open to work
          </span>
        </div>
      </nav>
    </motion.header>
  );
}
