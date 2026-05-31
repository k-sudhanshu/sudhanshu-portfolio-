"use client";
import { useState } from "react";

export default function SkillBadge({
  name,
  usedAt,
}: {
  name: string;
  usedAt: string[];
}) {
  const [hover, setHover] = useState(false);
  const hasContext = usedAt.length > 0;

  return (
    <div
      className="relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <span className="inline-flex px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card2)] font-mono text-[11px] text-[var(--text2)] transition-all duration-300 hover:border-[var(--border2)] hover:text-[var(--text)] cursor-default">
        {name}
      </span>
      {hover && hasContext && (
        <div className="absolute left-0 top-full mt-2 z-20 px-3 py-2 rounded-lg border border-[var(--border2)] bg-[var(--card)] font-mono text-[10px] text-[var(--text3)] shadow-xl whitespace-nowrap animate-fade-in">
          Used at: <span className="text-[var(--accent)]">{usedAt.join(", ")}</span>
        </div>
      )}
    </div>
  );
}
