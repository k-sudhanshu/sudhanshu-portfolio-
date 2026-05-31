"use client";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { IN_VIEW, REVEAL, STAGGER } from "@/lib/constants";
import { profile } from "@/lib/data";

export default function RecruiterSummary() {
  return (
    <Section
      id="recruiter"
      label="Recruiter Summary"
      title="WHO IS SUDHANSHU?"
      description="Backend Engineer building production systems at scale. Currently at Paytm — 7 lakh+ concurrent users."
    >
      <motion.div
        variants={STAGGER.container}
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW}
        className="surface-card rounded-2xl p-6 md:p-10 -mt-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <motion.div variants={REVEAL}>
            <p className="font-mono text-[10px] text-[var(--accent)] uppercase tracking-widest mb-2">
              Builds
            </p>
            <p className="text-[15px] text-[var(--text2)] leading-relaxed">
              Real-time systems · FastAPI/Flask microservices · AWS architectures
            </p>
          </motion.div>
          <motion.div variants={REVEAL}>
            <p className="font-mono text-[10px] text-[var(--purple)] uppercase tracking-widest mb-2">
              Strong in
            </p>
            <p className="text-[15px] text-[var(--text2)] leading-relaxed">
              Python · Redis · AWS · PostgreSQL · REST APIs · System Design
            </p>
          </motion.div>
        </div>
        <motion.div variants={REVEAL} className="flex flex-wrap gap-3">
          <a href={profile.resume} download className="btn-primary">
            Download PDF
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            View Resume ↗
          </a>
        </motion.div>
      </motion.div>
    </Section>
  );
}
