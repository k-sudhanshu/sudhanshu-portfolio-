"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FADE, NAV_LINKS, REVEAL_SCALE, SPRING } from "@/lib/constants";
import { profile, projects } from "@/lib/data";

type CommandItem = {
  id: string;
  label: string;
  hint?: string;
  action: () => void;
};

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  const items: CommandItem[] = useMemo(
    () => [
      ...NAV_LINKS.map((l) => ({
        id: l.href,
        label: `Go to ${l.label}`,
        hint: l.href,
        action: () => {
          document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      })),
      ...projects.map((p) => ({
        id: `project-${p.id}`,
        label: `Project: ${p.title}`,
        hint: `/projects/${p.id}`,
        action: () => {
          window.location.href = `/projects/${p.id}`;
        },
      })),
      {
        id: "github",
        label: "Open GitHub",
        hint: profile.links.github,
        action: () => window.open(profile.links.github, "_blank"),
      },
      {
        id: "resume",
        label: "Download Resume",
        hint: profile.resume,
        action: () => window.open(profile.resume, "_blank"),
      },
      {
        id: "email",
        label: "Copy Email",
        hint: profile.email,
        action: () => {
          void navigator.clipboard.writeText(profile.email);
          onClose();
        },
      },
    ],
    [onClose]
  );

  const filtered = items.filter(
    (i) =>
      i.label.toLowerCase().includes(query.toLowerCase()) ||
      (i.hint?.toLowerCase().includes(query.toLowerCase()) ?? false)
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            variants={FADE}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={REVEAL_SCALE}
            transition={SPRING.gentle}
            className="fixed left-1/2 top-[18%] z-[90] w-[min(520px,calc(100%-2rem))] -translate-x-1/2 rounded-2xl border border-[var(--border2)] bg-[var(--card)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border)]">
              <span className="font-mono text-[10px] text-[var(--text3)]">⌘K</span>
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, links…"
                className="flex-1 bg-transparent outline-none font-mono text-[13px] text-[var(--text)] placeholder:text-[var(--text3)]"
              />
            </div>
            <ul className="max-h-[320px] overflow-y-auto py-2 scroll-smooth">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="w-full text-left px-4 py-2.5 hover:bg-[rgba(0,255,135,0.05)] flex items-center justify-between gap-3"
                  >
                    <span className="font-mono text-[12px] text-[var(--text)]">
                      {item.label}
                    </span>
                    {item.hint && (
                      <span className="font-mono text-[9px] text-[var(--text3)] truncate max-w-[180px]">
                        {item.hint}
                      </span>
                    )}
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="px-4 py-6 font-mono text-[11px] text-[var(--text3)] text-center">
                  No results
                </li>
              )}
            </ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
