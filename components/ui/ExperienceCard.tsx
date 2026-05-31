import type { ReactNode } from "react";
import SimpleFlow from "@/components/ui/SimpleFlow";
import type { ArchNode, Experience } from "@/lib/types";

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <p className="font-mono text-[10px] text-[var(--text3)] uppercase tracking-wider">
        {label}
      </p>
      <p className="text-[14px] text-[var(--text2)] leading-relaxed">{children}</p>
    </div>
  );
}

export default function ExperienceCard({
  exp,
  flowNodes,
}: {
  exp: Experience;
  flowNodes: ArchNode[];
}) {
  return (
    <article className="surface-card rounded-2xl p-6 md:p-8">
      <header className="mb-6 pb-6 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3
            className="font-bold tracking-tight"
            style={{ fontFamily: "var(--head)", fontSize: "1.5rem", color: exp.color }}
          >
            {exp.company}
          </h3>
          <span className="font-mono text-[11px] text-[var(--text3)]">{exp.period}</span>
        </div>
        <p className="font-mono text-[12px] text-[var(--purple)] mt-1">{exp.role}</p>
        <p className="font-mono text-[10px] text-[var(--text3)] mt-0.5">{exp.location}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Block label="Problem">{exp.problem}</Block>
        <Block label="Solution">{exp.solution}</Block>
        <Block label="Impact">{exp.impact}</Block>
      </div>

      <div className="mb-6">
        <p className="font-mono text-[10px] text-[var(--text3)] uppercase tracking-wider mb-2">
          Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {exp.techStack.map((tech) => (
            <span key={tech} className="tag text-[var(--accent)] border-[rgba(0,255,135,0.2)]">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {flowNodes.length > 0 && (
        <div className="mb-6">
          <p className="font-mono text-[10px] text-[var(--text3)] uppercase tracking-wider mb-2">
            Flow
          </p>
          <SimpleFlow nodes={flowNodes} />
        </div>
      )}

      <div>
        <p className="font-mono text-[10px] text-[var(--text3)] uppercase tracking-wider mb-3">
          Key decisions
        </p>
        <ul className="space-y-2.5">
          {exp.engineeringDecisions.map((item) => (
            <li
              key={item}
              className="text-[13px] text-[var(--text2)] pl-3 border-l-2 border-[var(--purple)] leading-relaxed"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
