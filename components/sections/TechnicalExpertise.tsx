"use client";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import SkillBadge from "@/components/ui/SkillBadge";
import { IN_VIEW } from "@/lib/constants";
import type { Skills } from "@/lib/types";

function SkillGroup({
  title,
  items,
}: {
  title: string;
  items: { name: string; usedAt: string[] }[];
}) {
  return (
    <div>
      <h3 className="font-mono text-[10px] text-[var(--text3)] uppercase tracking-widest mb-3">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((s) => (
          <SkillBadge key={s.name} name={s.name} usedAt={s.usedAt} />
        ))}
      </div>
    </div>
  );
}

export default function TechnicalExpertise({ skills }: { skills: Skills }) {
  return (
    <Section
      id="expertise"
      label="Technical Expertise"
      title="Stack I ship in production."
    >
      <div className="space-y-8 -mt-4">
        <div className="surface-card rounded-2xl p-6 md:p-8">
          <h3 className="font-mono text-[10px] text-[var(--text3)] uppercase tracking-widest mb-5">
            Languages
          </h3>
          <div className="space-y-4">
            {skills.languages.map((lang) => (
              <div key={lang.name} className="flex items-center gap-4">
                <span className="font-mono text-[12px] text-[var(--text2)] w-24 shrink-0">
                  {lang.name}
                </span>
                <div className="flex-1 h-1 rounded-full bg-[var(--card2)] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--purple)]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.level}%` }}
                    viewport={IN_VIEW}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <span className="font-mono text-[10px] text-[var(--text3)] w-7 text-right tabular-nums">
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <SkillGroup title="Backend" items={skills.backend} />
          <SkillGroup title="Cloud" items={skills.cloud} />
          <SkillGroup title="Databases" items={skills.databases} />
        </div>
      </div>
    </Section>
  );
}
