import { LAYER_COLORS } from "@/lib/constants";
import type { ArchNode } from "@/lib/types";

export default function SimpleFlow({ nodes }: { nodes: ArchNode[] }) {
  const sorted = [...nodes].sort((a, b) => a.x - b.x || a.y - b.y);

  return (
    <div
      className="flex flex-wrap items-center gap-y-2 gap-x-1 py-4 px-4 rounded-xl bg-[var(--card2)] border border-[var(--border)] font-mono text-[11px]"
      aria-label="System flow"
    >
      {sorted.map((node, index) => (
        <span key={node.id} className="inline-flex items-center">
          {index > 0 && (
            <span className="text-[var(--text3)] mx-2 opacity-50" aria-hidden>
              →
            </span>
          )}
          <span
            className="px-2.5 py-1 rounded-md border whitespace-nowrap"
            style={{
              color: LAYER_COLORS[node.layer] ?? "#7B7BFF",
              borderColor: `${LAYER_COLORS[node.layer] ?? "#7B7BFF"}35`,
              background: `${LAYER_COLORS[node.layer] ?? "#7B7BFF"}0c`,
            }}
          >
            {node.label}
          </span>
        </span>
      ))}
    </div>
  );
}
