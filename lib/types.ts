export interface Profile {
  name: string;
  title: string;
  specializations: string[];
  bio: string;
  photo: string;
  resume: string;
  email: string;
  location: string;
  available: boolean;
  links: {
    github: string;
    linkedin: string;
    leetcode: string;
    codechef: string;
    hackerrank: string;
  };
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  problem: string;
  solution: string;
  impact: string;
  techStack: string[];
  engineeringDecisions: string[];
  architecture: string;
  color: string;
}

export interface Project {
  id: string;
  title: string;
  version: string;
  tagline: string;
  description: string;
  techStack: string[];
  github: string | null;
  demo: string | null;
  highlights: string[];
}

export interface Achievement {
  id: string;
  platform: string;
  metric: string;
  label: string;
  sublabel: string;
  link: string;
  color: string;
  icon: string;
  badge: string;
}

export interface Skill {
  name: string;
  usedAt: string[];
}

export interface Skills {
  languages: Array<{ name: string; level: number }>;
  backend: Skill[];
  cloud: Skill[];
  databases: Skill[];
}

export interface ArchNode {
  id: string;
  label: string;
  layer: string;
  x: number;
  y: number;
}

export interface ArchEdge {
  from: string;
  to: string;
  animated: boolean;
}

export interface Architecture {
  [key: string]: {
    nodes: ArchNode[];
    edges: ArchEdge[];
  };
}
