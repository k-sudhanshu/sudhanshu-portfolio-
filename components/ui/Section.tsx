"use client";
import { motion } from "framer-motion";
import { EASE, IN_VIEW, REVEAL, STAGGER } from "@/lib/constants";
import type { ReactNode } from "react";

const contentReveal = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE, delay: 0.15 },
  },
};

export default function Section({
  id,
  label,
  title,
  description,
  children,
  divider = true,
}: {
  id: string;
  label: string;
  title: string;
  description?: string;
  children: ReactNode;
  divider?: boolean;
}) {
  return (
    <>
      {divider && <div className="section-divider" aria-hidden />}
      <section
        id={id}
        className="relative z-[1] py-[var(--section-py)] max-w-[1100px] mx-auto px-6 md:px-8"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
        >
          <motion.div variants={STAGGER.container}>
            <motion.p variants={REVEAL} className="section-label mb-2">
              {label}
            </motion.p>
            <motion.h2 variants={REVEAL} className="section-title mb-3">
              {title}
            </motion.h2>
            {description ? (
              <motion.p variants={REVEAL} className="section-desc mb-10">
                {description}
              </motion.p>
            ) : (
              <div className="mb-10" />
            )}
          </motion.div>
          <motion.div variants={contentReveal}>{children}</motion.div>
        </motion.div>
      </section>
    </>
  );
}
