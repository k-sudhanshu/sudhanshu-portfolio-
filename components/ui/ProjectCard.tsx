import Link from "next/link";
import type { Project } from "@/lib/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="surface-card rounded-2xl p-6 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3
          className="font-bold tracking-tight text-[var(--text)]"
          style={{ fontFamily: "var(--head)", fontSize: "1.35rem" }}
        >
          {project.title}
        </h3>
        <span className="tag shrink-0">{project.version}</span>
      </div>
      <p className="text-[14px] text-[var(--text2)] mb-4 leading-relaxed">
        {project.tagline}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.techStack.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mt-auto pt-2">
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-[10px] py-1.5"
          >
            Live demo ↗
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-[10px] py-1.5"
          >
            GitHub ↗
          </a>
        )}
        <Link
          href={`/projects/${project.id}`}
          className="font-mono text-[10px] text-[var(--purple)] hover:text-[var(--accent)] transition-colors duration-300 ml-auto self-center"
        >
          Details →
        </Link>
      </div>
    </article>
  );
}
