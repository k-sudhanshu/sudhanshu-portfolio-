"use client";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import ExperienceCard from "@/components/ui/ExperienceCard";
import { IN_VIEW, REVEAL, STAGGER } from "@/lib/constants";
import type { Architecture, Experience } from "@/lib/types";

export default function WhatIveBuilt({
  experience,
  architecture,
}: {
  experience: Experience[];
  architecture: Architecture;
}) {
  return (
    <Section
      id="built"
      label="What I've Built"
      title="Real systems. Real companies."
      description="Production backend work at Paytm and Samsung R&D — stack, impact, and how each system flows."
    >
      <motion.div
        variants={STAGGER.cards}
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW}
        className="flex flex-col gap-6 -mt-4"
      >
        {experience.map((exp) => (
          <motion.div key={exp.id} variants={REVEAL}>
            <ExperienceCard
              exp={exp}
              flowNodes={architecture[exp.architecture]?.nodes ?? []}
            />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
