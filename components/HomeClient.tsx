"use client";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CommandPalette from "@/components/ui/CommandPalette";
import MotionProvider from "@/components/providers/MotionProvider";
import Hero from "@/components/sections/Hero";
import EngineeringSnapshot from "@/components/sections/EngineeringSnapshot";
import WhatIveBuilt from "@/components/sections/WhatIveBuilt";
import TechnicalExpertise from "@/components/sections/TechnicalExpertise";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import RecruiterSummary from "@/components/sections/RecruiterSummary";
import Contact from "@/components/sections/Contact";
import { useCommandPalette } from "@/hooks/useCommandPalette";
import {
  profile,
  experience,
  architecture,
  skills,
  projects,
  achievements,
} from "@/lib/data";

export default function HomeClient() {
  const { open, close } = useCommandPalette();

  return (
    <MotionProvider>
      <div className="mesh-bg" aria-hidden />
      <div className="grid-bg" aria-hidden />
      <Navbar />
      <main className="relative z-[1]">
        <Hero profile={profile} />
        <EngineeringSnapshot />
        <WhatIveBuilt experience={experience} architecture={architecture} />
        <TechnicalExpertise skills={skills} />
        <Projects projects={projects} />
        <Achievements achievements={achievements} />
        <RecruiterSummary />
        <Contact profile={profile} />
      </main>
      <Footer />
      <CommandPalette open={open} onClose={close} />
    </MotionProvider>
  );
}
