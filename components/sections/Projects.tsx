"use client";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import ProjectCard from "@/components/ui/ProjectCard";
import { IN_VIEW, REVEAL, STAGGER } from "@/lib/constants";
import type { Project } from "@/lib/types";

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <Section
      id="projects"
      label="Projects"
      title="Side systems & experiments."
    >
      <motion.div
        variants={STAGGER.cards}
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW}
        className="grid grid-cols-1 md:grid-cols-2 gap-5 -mt-4"
      >
        {projects.map((p) => (
          <motion.div key={p.id} variants={REVEAL}>
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
