# SUDHANSHU OS v2

Backend engineer portfolio — Next.js 15, production-focused, deployable on Vercel.

## Project layout

```
app/           → routes & API
components/    → UI
data/          → content (JSON) — edit here
public/        → images, resume
docs/          → PRD, Vercel guide, structure
assets/source/ → originals (not deployed)
```

Full tree: [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md)

## Local development

```bash
npm install
cp .env.example .env.local   # add WEB3FORMS_ACCESS_KEY
npm run dev
```

Open **http://localhost:3001** (port 3001 avoids Grafana on 3000).

| Command | Purpose |
|---------|---------|
| `npm run dev` | Development server |
| `npm run build` | Production build test |
| `npm run start` | Run production build locally |
| `npm run lint` | ESLint |

## Edit content (no code changes)

Update files in `data/` only:

- `profile.json` — name, bio, links, photo path
- `experience.json` — jobs
- `projects.json` — side projects
- `skills.json` — tech stack
- `achievements.json` — CP stats
- `architecture.json` — system flow nodes

## Deploy to Vercel

**Step-by-step guide:** [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

Summary:

1. `npm run build` passes locally  
2. Push repo to GitHub  
3. Import on [vercel.com/new](https://vercel.com/new)  
4. Add env vars: `WEB3FORMS_ACCESS_KEY`, `NEXT_PUBLIC_SITE_URL`  
5. Deploy → optional custom domain  

## Environment variables

| Variable | Required | Where |
|----------|----------|--------|
| `WEB3FORMS_ACCESS_KEY` | Yes (contact form) | `.env.local` + Vercel |
| `NEXT_PUBLIC_SITE_URL` | Yes (OG images) | Vercel production URL |

See [.env.example](.env.example).

## Before launch

- [ ] `public/og-image.png` (1200×630) for social previews  
- [ ] `NEXT_PUBLIC_SITE_URL` set to live domain on Vercel  
- [ ] Test contact form on production URL  

## Docs

- [Deployment (Vercel)](docs/DEPLOYMENT.md)
- [Project structure](docs/PROJECT_STRUCTURE.md)
- [Product requirements](docs/PRD.md)
