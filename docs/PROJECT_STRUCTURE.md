# Project structure

```
sudhanshu-os/
├── app/                      # Next.js App Router (routes only)
│   ├── api/contact/          # Contact form API (Edge)
│   ├── projects/[slug]/    # Project detail pages
│   ├── globals.css           # Global styles & design tokens
│   ├── layout.tsx            # Root layout + SEO metadata
│   └── page.tsx              # Home page entry
│
├── components/
│   ├── layout/               # Navbar, Footer
│   ├── sections/             # Page sections (Hero, Contact, …)
│   ├── ui/                   # Reusable UI (cards, Section, …)
│   ├── providers/            # Motion / context wrappers
│   └── HomeClient.tsx        # Client shell for home page
│
├── data/                     # ← EDIT CONTENT HERE (JSON only)
│   ├── profile.json
│   ├── experience.json
│   ├── projects.json
│   ├── skills.json
│   ├── achievements.json
│   └── architecture.json
│
├── docs/                     # Documentation (not deployed)
│   ├── PRD.md
│   ├── DEPLOYMENT.md         # Vercel step-by-step
│   └── PROJECT_STRUCTURE.md  # This file
│
├── assets/source/            # Original files (not deployed)
│   ├── photo-original.jpeg
│   ├── main_nextgen.tex
│   └── main_nextgen-1.pdf
│
├── hooks/                    # React hooks
├── lib/                      # Types, constants, data loader
├── public/                   # Static files (URLs start with /)
│   ├── sudhanshu.jpg
│   ├── resume.pdf
│   └── og-image.png          # Add before launch (1200×630)
│
├── .env.example              # Copy to .env.local
├── vercel.json               # Vercel project config
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## Rules

| Want to change… | Edit this |
|-----------------|-----------|
| Bio, links, photo path | `data/profile.json` |
| Jobs / experience | `data/experience.json` |
| Projects | `data/projects.json` |
| Skills | `data/skills.json` |
| CP achievements | `data/achievements.json` |
| System diagrams (flow) | `data/architecture.json` |
| Colors / motion / layout | `app/globals.css`, `lib/constants.ts` |
| New page route | `app/` folder |

Do **not** put secrets in `data/` — use environment variables (see `.env.example`).
