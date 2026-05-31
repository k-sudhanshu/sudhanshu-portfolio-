"use client";
import { useCountUp } from "@/hooks/useCountUp";

export default function MetricCard({
  label,
  count,
  suffix,
  sub,
  color,
  triggered,
}: {
  label: string;
  count: number;
  suffix: string;
  sub: string;
  color: string;
  triggered: boolean;
}) {
  const n = useCountUp(count, count > 100 ? 1800 : 1000, triggered);

  return (
    <div className="surface-card relative rounded-2xl p-5 md:p-6 overflow-hidden group">
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-80"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />
      <p className="font-mono text-[10px] text-[var(--text3)] uppercase tracking-widest mb-3">
        {label}
      </p>
      <p
        className="font-mono font-bold text-[2.5rem] leading-none mb-1.5 tabular-nums"
        style={{ color }}
      >
        {n}
        {suffix}
      </p>
      <p className="font-mono text-[11px] text-[var(--text3)]">{sub}</p>
    </div>
  );
}
