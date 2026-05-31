"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { REVEAL, REVEAL_SCALE, SPRING, STAGGER } from "@/lib/constants";
import type { Profile } from "@/lib/types";

export default function Hero({ profile }: { profile: Profile }) {
  const links = [
    { label: "Resume", href: profile.resume, primary: true },
    { label: "GitHub", href: profile.links.github, primary: false },
    { label: "LinkedIn", href: profile.links.linkedin, primary: false },
    { label: "LeetCode", href: profile.links.leetcode, primary: false },
    { label: "CodeChef", href: profile.links.codechef, primary: false },
  ];

  return (
    <section
      id="hero"
      className="relative z-[1] min-h-[92vh] flex items-center pt-20 pb-16"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_320px] gap-12 lg:gap-20 items-center">
          <motion.div
            variants={STAGGER.container}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={REVEAL} className="mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--accent-dim)] px-3.5 py-1.5 font-mono text-[10px] text-[var(--accent)] tracking-wide">
                <span className="pulse-dot" />
                Available for opportunities
              </span>
            </motion.div>

            <motion.h1 variants={REVEAL} className="mb-4">
              <span
                className="block font-extrabold tracking-tight text-[var(--text)]"
                style={{
                  fontFamily: "var(--head)",
                  fontSize: "clamp(2.75rem, 7vw, 5.25rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.04em",
                }}
              >
                Sudhanshu
              </span>
              <span
                className="block font-extrabold tracking-tight text-[var(--accent)]"
                style={{
                  fontFamily: "var(--head)",
                  fontSize: "clamp(2.75rem, 7vw, 5.25rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.04em",
                }}
              >
                Kumar
              </span>
            </motion.h1>

            <motion.p
              variants={REVEAL}
              className="font-mono text-[13px] text-[var(--purple)] mb-2"
            >
              {profile.title}
            </motion.p>

            <motion.p
              variants={REVEAL}
              className="font-mono text-[11px] text-[var(--text3)] mb-8"
            >
              {profile.specializations.join(" · ")}
            </motion.p>

            <motion.p
              variants={REVEAL}
              className="text-[17px] text-[var(--text2)] leading-[1.75] max-w-[480px] mb-10"
            >
              {profile.bio}
            </motion.p>

            <motion.div
              variants={STAGGER.container}
              className="flex flex-wrap gap-2.5"
            >
              {links.map((link) => (
                <motion.a
                  key={link.label}
                  variants={REVEAL}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={link.primary ? "btn-primary" : "btn-ghost"}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING.gentle}
                >
                  {link.label} ↗
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={REVEAL_SCALE}
            transition={{ delay: 0.25 }}
            className="mx-auto w-full max-w-[320px] lg:max-w-none"
          >
            <div className="photo-frame aspect-[4/5] relative">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                className="object-cover object-[center_12%] transition-transform duration-700 ease-out hover:scale-[1.03]"
                priority
                sizes="(max-width: 1024px) 320px, 340px"
              />
              <div className="absolute bottom-0 left-0 right-0 z-[2] p-5">
                <p className="font-mono text-[10px] text-[var(--text3)]">
                  {profile.location}
                </p>
                <p
                  className="font-semibold text-[var(--text)] mt-0.5"
                  style={{ fontFamily: "var(--head)", fontSize: 18 }}
                >
                  {profile.name}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
