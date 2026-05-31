import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Sudhanshu Kumar`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen relative">
      <div className="mesh-bg" aria-hidden />
      <div className="grid-bg" aria-hidden />
      <article className="relative z-[1] max-w-[720px] mx-auto px-6 md:px-8 py-24">
        <Link
          href="/#projects"
          className="font-mono text-[11px] text-[var(--text3)] hover:text-[var(--accent)] mb-10 inline-block transition-colors duration-300"
        >
          ← Back to projects
        </Link>

        <div className="flex items-start justify-between gap-4 mb-4">
          <h1 className="section-title">{project.title}</h1>
          <span className="tag">{project.version}</span>
        </div>

        <p className="text-[var(--text2)] text-lg mb-10 leading-relaxed">
          {project.tagline}
        </p>

        <div className="surface-card rounded-2xl p-6 md:p-8 space-y-8 mb-8">
          <section>
            <h2 className="section-label mb-3">Problem</h2>
            <p className="text-[15px] text-[var(--text2)] leading-relaxed">
              {project.description}
            </p>
          </section>

          <section>
            <h2 className="section-label mb-3">Tech stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="section-label mb-3">Features</h2>
            <ul className="space-y-2.5">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="text-[14px] text-[var(--text2)] pl-3 border-l-2 border-[var(--accent)] leading-relaxed"
                >
                  {h}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              GitHub ↗
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Live demo ↗
            </a>
          )}
        </div>
      </article>
    </div>
  );
}
