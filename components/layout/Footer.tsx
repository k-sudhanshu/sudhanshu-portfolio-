import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-[1] border-t border-[var(--border)] py-10">
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="font-mono text-[10px] text-[var(--text3)]">
          © {year} Sudhanshu Kumar · Backend Engineer
        </p>
        <div className="flex gap-6 font-mono text-[10px]">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text3)] hover:text-[var(--accent)] transition-colors duration-300"
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text3)] hover:text-[var(--accent)] transition-colors duration-300"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-[var(--text3)] hover:text-[var(--accent)] transition-colors duration-300"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
