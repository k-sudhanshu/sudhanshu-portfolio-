"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Section from "@/components/ui/Section";
import MetricCard from "@/components/ui/MetricCard";
import { IN_VIEW, REVEAL, STAGGER } from "@/lib/constants";

const METRICS = [
  { label: "Experience", count: 2, suffix: "+", sub: "Years", color: "var(--accent)" },
  { label: "Companies", count: 2, suffix: "", sub: "Production", color: "var(--purple)" },
  { label: "Systems", count: 3, suffix: "+", sub: "Production", color: "var(--amber)" },
  { label: "CP Rating", count: 1925, suffix: "", sub: "LeetCode Max", color: "var(--blue)" },
];

const HIGHLIGHTS = [
  { val: "7L+", label: "Peak concurrent users · Paytm Fanzone", color: "var(--accent)" },
  { val: "60%", label: "DB load reduced at peak · Redis", color: "var(--purple)" },
  { val: "#1478", label: "TCS CodeVita 11 · 444k+ participants", color: "var(--amber)" },
];

export default function EngineeringSnapshot() {
  const ref = useRef(null);
  const inView = useInView(ref, IN_VIEW);

  return (
    <div ref={ref}>
      <Section
        id="snapshot"
        label="Engineering Snapshot"
        title="Production at scale."
        divider={false}
      >
        <motion.div
          variants={STAGGER.cards}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 -mt-4"
        >
          {METRICS.map((m) => (
            <motion.div key={m.label} variants={REVEAL}>
              <MetricCard {...m} triggered={inView} />
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          variants={STAGGER.container}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="mt-4 flex flex-col sm:flex-row gap-3"
        >
          {HIGHLIGHTS.map((h) => (
            <motion.div
              key={h.label}
              variants={REVEAL}
              className="flex-1 surface-card rounded-xl px-4 py-3.5 flex items-center gap-4"
            >
              <span
                className="font-mono text-lg font-bold shrink-0"
                style={{ color: h.color }}
              >
                {h.val}
              </span>
              <span className="font-mono text-[10px] text-[var(--text3)] leading-snug">
                {h.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </Section>
    </div>
  );
}
