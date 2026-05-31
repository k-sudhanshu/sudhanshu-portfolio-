import type {
  Achievement,
  Architecture,
  Experience,
  Profile,
  Project,
  Skills,
} from "./types";

import profileData from "@/data/profile.json";
import experienceData from "@/data/experience.json";
import projectsData from "@/data/projects.json";
import achievementsData from "@/data/achievements.json";
import skillsData from "@/data/skills.json";
import architectureData from "@/data/architecture.json";

export const profile = profileData as Profile;
export const experience = experienceData as Experience[];
export const projects = projectsData as Project[];
export const achievements = achievementsData as Achievement[];
export const skills = skillsData as Skills;
export const architecture = architectureData as Architecture;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.id === slug);
}
