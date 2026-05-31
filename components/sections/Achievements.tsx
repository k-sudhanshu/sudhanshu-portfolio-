"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Section from "@/components/ui/Section";
import { IN_VIEW, REVEAL, STAGGER } from "@/lib/constants";
import { useCountUp } from "@/hooks/useCountUp";
import type { Achievement } from "@/lib/types";

function AchievementCard({
  item,
  triggered,
}: {
  item: Achievement;
  triggered: boolean;
}) {
  const isNumeric = /^\d+$/.test(item.metric);
  const numeric = isNumeric ? parseInt(item.metric, 10) : 0;
  const count = useCountUp(numeric, 1600, triggered && isNumeric);

  return (
    <a
      href={item.link === "#" ? undefined : item.link}
      target={item.link !== "#" ? "_blank" : undefined}
      rel="noopener noreferrer"
      className={`surface-card block p-5 md:p-6 rounded-2xl ${
        item.link === "#" ? "cursor-default" : ""
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <span className="font-mono text-[10px] text-[var(--text3)] uppercase tracking-wider">
          {item.platform}
        </span>
        <span
          className="font-mono text-[9px] px-2 py-0.5 rounded-md border"
          style={{ borderColor: `${item.color}40`, color: item.color }}
        >
          {item.badge}
        </span>
      </div>
      <div
        className="font-mono font-bold text-[2.25rem] leading-none mb-2 tabular-nums"
        style={{ color: item.color }}
      >
        {isNumeric ? count : item.metric}
      </div>
      <p className="font-mono text-[11px] text-[var(--text2)]">{item.label}</p>
      <p className="font-mono text-[10px] text-[var(--text3)] mt-1">{item.sublabel}</p>
    </a>
  );
}

export default function Achievements({
  achievements,
}: {
  achievements: Achievement[];
}) {
  const ref = useRef(null);
  const inView = useInView(ref, IN_VIEW);
  const main = achievements.filter((a) => a.id !== "codevita");
  const footnote = achievements.find((a) => a.id === "codevita");

  return (
    <div ref={ref}>
      <Section
        id="achievements"
        label="Achievements"
        title="Competitive programming."
      >
        <motion.div
          variants={STAGGER.cards}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 -mt-4"
        >
          {main.map((a) => (
            <motion.div key={a.id} variants={REVEAL}>
              <AchievementCard item={a} triggered={inView} />
            </motion.div>
          ))}
        </motion.div>
        {footnote && (
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={IN_VIEW}
            variants={REVEAL}
            className="mt-5 font-mono text-[11px] text-[var(--text3)]"
          >
            TCS CodeVita 11 — Global rank {footnote.metric} among 444k+ participants (2024)
          </motion.p>
        )}
      </Section>
    </div>
  );
}
