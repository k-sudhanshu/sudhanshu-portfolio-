export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_SOFT = [0.25, 0.46, 0.45, 0.94] as const;

export const SPRING = {
  gentle: { type: "spring" as const, stiffness: 90, damping: 20, mass: 0.8 },
  smooth: { type: "spring" as const, stiffness: 120, damping: 24, mass: 0.9 },
  nav: { type: "spring" as const, stiffness: 200, damping: 28 },
};

export const STAGGER = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.08 },
    },
  },
  cards: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.12 },
    },
  },
};

export const REVEAL = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE },
  },
};

export const REVEAL_SCALE = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: EASE },
  },
};

export const FADE = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: EASE } },
};

export const IN_VIEW = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -60px 0px",
} as const;

export const LAYER_COLORS: Record<string, string> = {
  ingestion: "#00FF87",
  processing: "#7B7BFF",
  caching: "#FFB432",
  persistence: "#64B4FF",
  delivery: "#FF6496",
  queuing: "#FF8C3C",
};

export const NAV_LINKS = [
  { label: "Built", href: "#built" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const SITE_METADATA = {
  title: "Sudhanshu Kumar — Backend Engineer",
  description:
    "Backend engineer at Paytm. Real-time systems for 7L+ concurrent users. FastAPI · Redis · AWS.",
  keywords: [
    "backend engineer",
    "FastAPI",
    "Redis",
    "AWS",
    "distributed systems",
    "Paytm",
  ],
};
