# SUDHANSHU OS v2 — Portfolio PRD

> **Version:** 2.0 | **Goal:** Top 0.1% engineering portfolio

---

## North Star

> A founder opens the site on mobile at 11pm.  
> 10s → *this person builds real systems.*  
> 30s → opens GitHub. 60s → drafts a message.

---

## 1. Design Language

| Attribute | Value |
|-----------|-------|
| Aesthetic | Engineering OS — dark terminal meets SaaS |
| Fonts | `JetBrains Mono` (metrics/code) · `Syne` (headings) · `Inter` (body) |
| Colors | `#0A0A0F` base · `#00FF87` accent · `#7B7BFF` purple · `#1A1A2E` cards |
| Motion | Spring physics · Staggered reveals · GPU-only (`transform`, `opacity`) |
| Grid | 12-column asymmetric |

**Inspiration:** Linear (badges, texture), Vercel (dark density), Stripe (transitions), Raycast (command palette)

---

## 2. Tech Stack

```
Framework    Next.js 15 (App Router)
Language     TypeScript (strict, no any)
Styling      Tailwind CSS v4 + CSS Custom Properties
Animation    Framer Motion 11 (spring physics)
Diagrams     React Flow (architecture nodes)
3D           React Three Fiber — hero background only (lazy loaded)
Content      JSON data layer (zero hardcoded content)
Deploy       Vercel (Edge, Analytics, Speed Insights)
```

---

## 3. File Structure

```
sudhanshu-os/
├── app/
│   ├── layout.tsx               # Root layout (fonts, metadata)
│   ├── page.tsx                 # Home (assembles all sections)
│   ├── globals.css
│   ├── projects/[slug]/page.tsx # Dynamic project pages
│   └── api/contact/route.ts     # Contact form (Edge)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Floating nav + active section indicator
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── EngineeringSnapshot.tsx   # Metric cards
│   │   ├── WhatIveBuilt.tsx          # Architecture diagrams
│   │   ├── TechnicalExpertise.tsx    # Skill matrix
│   │   ├── Projects.tsx
│   │   ├── Achievements.tsx
│   │   ├── RecruiterSummary.tsx      # One-click PDF
│   │   └── Contact.tsx
│   └── ui/
│       ├── MetricCard.tsx
│       ├── SystemDiagram.tsx         # React Flow wrapper
│       ├── SkillBadge.tsx
│       ├── ProjectCard.tsx
│       ├── SidePanel.tsx             # Slide-in detail panel
│       ├── TerminalLine.tsx
│       ├── CommandPalette.tsx        # ⌘K nav
│       ├── ScrollProgress.tsx
│       └── ParticleBackground.tsx    # R3F (lazy)
│
├── data/                        # ← ONLY PLACE TO EDIT CONTENT
│   ├── profile.json
│   ├── experience.json
│   ├── projects.json
│   ├── achievements.json
│   ├── skills.json
│   └── architecture.json
│
├── lib/
│   ├── types.ts
│   ├── utils.ts
│   ├── constants.ts
│   └── analytics.ts
│
├── hooks/
│   ├── useCountUp.ts
│   ├── useScrollProgress.ts
│   ├── useCommandPalette.ts
│   └── useActiveSection.ts
│
└── public/
    ├── sudhanshu.jpg            # Professional photo
    ├── resume.pdf
    └── og-image.png             # 1200×630
```

> Add job → edit `experience.json`. Add project → `projects.json` (page auto-generates). Zero component edits for content updates.

---

## 4. Sections

### 4.1 Hero
**Layout:** Fullscreen. Left: text. Right: photo in system-panel frame.

```
● Online — Available for Opportunities

Sudhanshu Kumar
Associate Software Engineer
Backend Engineering · Distributed Systems · Real-time Systems

Building scalable backend systems and real-time applications.

[Resume ↗]  [GitHub ↗]  [LinkedIn ↗]  [LeetCode ↗]  [CodeChef ↗]
```

- Staggered word reveal (not typewriter)
- R3F particle field (lazy, green-tinted)
- Status badge: pulsing green dot

---

### 4.2 Engineering Snapshot

4 metric cards (2×2 mobile / 4-col desktop). Count-up on scroll.

```
Experience: 2+    Companies: 2     Systems: 3+     CP Rating: 1925
   Years         Production       Production       LeetCode Max
```

---

### 4.3 What I've Built *(Most Critical Section)*

Each company → interactive architecture diagram (React Flow) → click → side panel:
- **Problem / Solution / Stack / Engineering Decisions / Impact**

**Paytm Fanzone:**
```
[User Prediction] → [FastAPI Async] → [Redis Leaderboard]
                          ↓                    ↓
                    [PostgreSQL]        [Real-time Update]
                          ↓
               [WebSocket Score Feed (3rd party)]
```

**Samsung Smart Monitoring:**
```
[Alarm Event] → [AWS SQS] → [Consumer Service]
                                    ↓
                             [Redis Cache]
                                    ↓
                              [RDS / SQL]
                                    ↓
                         [WebSocket Pub/Sub]
                                    ↓
                          [Dashboard (React)]
```

Diagram nodes: color-coded by layer. Edges: animated dashed flow.

---

### 4.4 Technical Expertise

Skill badges (pill → hover expands "Used at: Paytm, Samsung R&D")

| Backend | Cloud | Databases |
|---------|-------|-----------|
| FastAPI | AWS EC2/S3/SQS/RDS | PostgreSQL |
| Flask | Docker | MySQL |
| REST APIs / WebSockets | Git | Redis |
| JWT Auth | — | — |

**Languages row:** C++, C, Python, SQL

---

### 4.5 Projects

```
┌──────────────────────────────────────┐
│ SmartCart                      v1.0  │
│ Full-stack eCommerce platform        │
│ [Flask] [MySQL] [React] [JWT]        │
│ [Live Demo ↗]  [GitHub ↗]           │
│              [View Architecture →]   │
└──────────────────────────────────────┘
```

- **SmartCart** → [github.com/k-sudhanshu/eCommerce_App-](https://github.com/k-sudhanshu/eCommerce_App-)
- **Sorting Visualizer** → [k-sudhanshu.github.io/Project-SORTING-VISUALIZER](https://k-sudhanshu.github.io/Project-SORTING-VISUALIZER/)

`/projects/[slug]` pages: problem statement, tech decisions, system diagram, feature list.

---

### 4.6 Achievements

```
LeetCode  1925     CodeChef  1697     Global Rank  151     HackerRank  6★
Max Rating         Max Rating         CodeChef S124        Problem Solving
```

Footnote: *Global Rank 1478 — TCS CodeVita 11 (2024), 444k+ participants*

---

### 4.7 Recruiter Summary

```
WHO IS SUDHANSHU?
Backend Engineer building production systems at scale.
Currently at Paytm — 7 lakh+ concurrent users.

BUILDS: Real-time systems · FastAPI/Flask microservices · AWS architectures
STRONG IN: Python · Redis · AWS · PostgreSQL · REST APIs · System Design

[Download PDF]  [View Resume]
```

---

### 4.8 Contact

```
kumarsudhanshu596@gmail.com
github.com/k-sudhanshu
linkedin.com/in/sudhanshu3010
```

---

## 5. Animation Tokens

```typescript
export const SPRING = {
  gentle: { type: "spring", stiffness: 100, damping: 20 },
  snappy: { type: "spring", stiffness: 300, damping: 30 },
}

export const STAGGER = { children: 0.08, fast: 0.04 }

export const REVEAL = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}
```

`useInView` threshold: `0.15`, `once: true`.

---

## 6. Performance Budget

| Metric | Target |
|--------|--------|
| LCP | < 1.5s |
| CLS | 0 |
| Initial JS bundle | < 150kb |
| FID | < 50ms |

R3F + React Flow → `next/dynamic` with `ssr: false`. Never block initial render.

---

## 7. Data Layer

### profile.json
```json
{
  "name": "Sudhanshu Kumar",
  "title": "Associate Software Engineer",
  "specializations": ["Backend Engineering", "Distributed Systems", "Real-time Systems"],
  "bio": "Building scalable backend systems and real-time applications.",
  "photo": "/sudhanshu.jpg",
  "email": "kumarsudhanshu596@gmail.com",
  "location": "Noida, India",
  "available": true,
  "links": {
    "github": "https://github.com/k-sudhanshu",
    "linkedin": "https://linkedin.com/in/sudhanshu3010",
    "leetcode": "https://leetcode.com/kumarsudhanshu596/",
    "codechef": "https://www.codechef.com/users/sudhanshu3010",
    "hackerrank": "https://www.hackerrank.com/profile/kumarsudhanshu51"
  }
}
```

### experience.json
```json
[
  {
    "id": "paytm",
    "company": "Paytm",
    "role": "Associate Software Engineer",
    "period": "Nov 2025 – Present",
    "location": "Noida, India",
    "problem": "Fanzone needed to handle 7L+ concurrent users during live FIFA matches.",
    "solution": "Built async FastAPI endpoints with Redis leaderboard caching and third-party WebSocket for real-time scores.",
    "impact": "7L+ concurrent users · Redis cut DB load ~60% at peak",
    "techStack": ["FastAPI", "Redis", "PostgreSQL", "WebSockets", "AWS"],
    "engineeringDecisions": [
      "FastAPI async over Flask — non-blocking I/O under concurrent load",
      "Redis sorted sets for leaderboard — O(log N) vs DB queries",
      "WebSocket over polling — 10× lower latency for live scores"
    ],
    "architecture": "paytm-fanzone"
  },
  {
    "id": "samsung",
    "company": "Samsung R&D",
    "role": "Backend Developer Intern",
    "period": "Feb 2025 – May 2025",
    "location": "Noida, India",
    "problem": "Smart Monitoring System needed real-time alarm streaming for Samsung TV Plus.",
    "solution": "Flask REST APIs + AWS SQS queuing + Redis cache + WebSocket Pub/Sub.",
    "impact": "Real-time alarm delivery · Pagination + multi-filter support added",
    "techStack": ["Flask", "AWS SQS", "Redis", "PostgreSQL (RDS)", "WebSockets"],
    "engineeringDecisions": [
      "SQS for event queuing — decouples alarm producers from consumers",
      "WebSocket Pub/Sub over polling — live stream vs periodic fetch"
    ],
    "architecture": "samsung-monitoring"
  }
]
```

### architecture.json
```json
{
  "paytm-fanzone": {
    "nodes": [
      { "id": "req",   "label": "User Prediction",    "layer": "ingestion" },
      { "id": "api",   "label": "FastAPI (Async)",     "layer": "processing" },
      { "id": "redis", "label": "Redis Leaderboard",   "layer": "caching" },
      { "id": "db",    "label": "PostgreSQL",          "layer": "persistence" },
      { "id": "ws",    "label": "WebSocket Score Feed","layer": "ingestion" },
      { "id": "out",   "label": "Real-time Update",    "layer": "delivery" }
    ],
    "edges": [
      { "from": "req",   "to": "api",   "animated": true },
      { "from": "ws",    "to": "api",   "animated": true },
      { "from": "api",   "to": "redis" },
      { "from": "api",   "to": "db" },
      { "from": "redis", "to": "out",   "animated": true }
    ]
  },
  "samsung-monitoring": {
    "nodes": [
      { "id": "alarm",  "label": "Alarm Event",       "layer": "ingestion" },
      { "id": "sqs",    "label": "AWS SQS",            "layer": "queuing" },
      { "id": "svc",    "label": "Consumer Service",   "layer": "processing" },
      { "id": "cache",  "label": "Redis Cache",        "layer": "caching" },
      { "id": "rds",    "label": "RDS / SQL",          "layer": "persistence" },
      { "id": "pubsub", "label": "WebSocket Pub/Sub",  "layer": "delivery" },
      { "id": "dash",   "label": "Dashboard (React)",  "layer": "delivery" }
    ],
    "edges": [
      { "from": "alarm",  "to": "sqs",    "animated": true },
      { "from": "sqs",    "to": "svc" },
      { "from": "svc",    "to": "cache" },
      { "from": "svc",    "to": "rds" },
      { "from": "cache",  "to": "pubsub", "animated": true },
      { "from": "pubsub", "to": "dash",   "animated": true }
    ]
  }
}
```

---

## 8. Bonus Features (Phase 2)

- **⌘K Command Palette** — fuzzy search sections/projects, open links directly
- **IDE Status Bar** — fixed bottom: current section · scroll % · `● Online`
- **Dark/Light toggle** — default dark, `localStorage`, 300ms transition
- **`/dashboard`** — Vercel Analytics viewer (password-gated)

---

## 9. SEO Metadata

```typescript
export const metadata = {
  title: "Sudhanshu Kumar — Backend Engineer",
  description: "Backend engineer at Paytm. Real-time systems for 7L+ concurrent users. FastAPI · Redis · AWS.",
  openGraph: {
    title: "Sudhanshu Kumar — Backend Engineer",
    image: "/og-image.png",  // 1200×630
    type: "website",
  },
  keywords: ["backend engineer", "FastAPI", "Redis", "AWS", "distributed systems", "Paytm"],
}
```

---

## 10. Launch Checklist

**Pre-launch**
- [ ] Photo at `public/sudhanshu.jpg`
- [ ] Resume PDF at `public/resume.pdf`
- [ ] OG image 1200×630 at `public/og-image.png`
- [ ] All social links verified
- [ ] SmartCart live demo working

**Technical**
- [ ] Lighthouse ≥ 95 all metrics
- [ ] Mobile tested: iPhone SE, 13 Pro, Samsung S21
- [ ] `prefers-reduced-motion` respected
- [ ] Zero `any` types, zero console errors

**Deploy**
- [ ] Custom domain
- [ ] Vercel Analytics + Speed Insights on
- [ ] 301 redirects

---

## 11. Dev Phases

**Phase 1 — Core (Week 1–2)**
Next.js setup → data layer → Hero → Snapshot → What I've Built (static) → Contact

**Phase 2 — Interactive (Week 3)**
React Flow diagrams → side panel → skill hover system → Achievements count-up → project slug pages

**Phase 3 — Premium (Week 4)**
R3F particle bg → ⌘K palette → Recruiter PDF export → animation polish → Lighthouse 100

**Phase 4 — Launch**
SEO audit → OG image → cross-browser → analytics → ship

---

## 12. Success Criteria

| Time | Recruiter thinks |
|------|-----------------|
| 0–10s | "Not a template. This person built this." |
| 10–20s | "Real systems at real companies." |
| 20–30s | "Redis, FastAPI, AWS — that's the stack I need." |
| 30–45s | *Opens GitHub* |
| 45–60s | *Forwards resume* |

---

*Last updated: May 2026 · SUDHANSHU OS v2*
