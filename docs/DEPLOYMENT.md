# Deploy to Vercel — step by step

Standard procedure for **SUDHANSHU OS** portfolio (Next.js 15).

---

## Prerequisites

- [Git](https://git-scm.com/) installed
- [GitHub](https://github.com) account
- [Vercel](https://vercel.com) account (sign in with GitHub)
- Node.js 18+ locally (`node -v`)

---

## Step 1 — Prepare the project locally

```bash
cd path/to/Portfolio   # your project folder

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local
```

Edit `.env.local`:

```env
WEB3FORMS_ACCESS_KEY=your_key_from_web3forms.com
NEXT_PUBLIC_SITE_URL=http://localhost:3001
```

Verify production build:

```bash
npm run build
npm run start
```

Open `http://localhost:3000` (production mode uses port 3000).

---

## Step 2 — Launch checklist (before deploy)

| Item | Location | Status |
|------|----------|--------|
| Profile photo | `public/sudhanshu.jpg` | ✓ |
| Resume PDF | `public/resume.pdf` | ✓ |
| OG image 1200×630 | `public/og-image.png` | Add if missing |
| Web3Forms key | `.env.local` | ✓ |
| `npm run build` passes | terminal | Run before push |

---

## Step 3 — Push code to GitHub

### First time only (init git in Portfolio folder)

```bash
cd /Users/sudhanshukumar/Documents/Portfolio
git init
git add .
git commit -m "Portfolio v2 — ready for Vercel"
```

Create a new repo on GitHub: **k-sudhanshu/portfolio** (or any name).

```bash
git remote add origin https://github.com/k-sudhanshu/YOUR-REPO-NAME.git
git branch -M main
git push -u origin main
```

> **Important:** Run `git init` inside the `Portfolio` folder, not your home directory.

---

## Step 4 — Import project on Vercel

1. Go to [https://vercel.com/new](https://vercel.com/new)
2. Click **Import Git Repository**
3. Select your **portfolio** repo
4. Vercel auto-detects **Next.js** — keep defaults:
   - **Framework Preset:** Next.js
   - **Root Directory:** `./` (leave empty if repo root is the app)
   - **Build Command:** `npm run build`
   - **Output Directory:** (leave default — Next.js handles this)
   - **Install Command:** `npm install`

5. Do **not** deploy yet — add env vars first (Step 5).

---

## Step 5 — Environment variables on Vercel

In Vercel → your project → **Settings** → **Environment Variables**, add:

| Name | Value | Environments |
|------|--------|--------------|
| `WEB3FORMS_ACCESS_KEY` | your Web3Forms key | Production, Preview, Development |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.vercel.app` | Production |
| `NEXT_PUBLIC_SITE_URL` | `https://your-git-branch.vercel.app` | Preview (optional) |

After you add a custom domain, update `NEXT_PUBLIC_SITE_URL` to e.g. `https://sudhanshu.dev`.

Click **Deploy**.

---

## Step 6 — First deploy

1. Wait for build (~1–3 min).
2. Open the **Visit** URL (e.g. `https://portfolio-xxx.vercel.app`).
3. Test:
   - Home page loads
   - Resume download works
   - Contact form sends email
   - Project pages `/projects/smartcart` work

---

## Step 7 — Custom domain (optional)

1. Vercel → **Settings** → **Domains**
2. Add your domain (e.g. `sudhanshu.dev`)
3. Add DNS records at your registrar (Vercel shows exact values)
4. Update `NEXT_PUBLIC_SITE_URL` to your final URL
5. **Redeploy** (Deployments → ⋯ → Redeploy)

---

## Step 8 — Analytics (already in code)

`@vercel/analytics` and `@vercel/speed-insights` are in `app/layout.tsx`.

Enable in Vercel → project → **Analytics** / **Speed Insights** (free tier).

---

## Updating the live site

```bash
# Edit data/*.json or components
git add .
git commit -m "Update experience section"
git push
```

Vercel redeploys automatically on every push to `main`.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Contact form fails on Vercel | Add `WEB3FORMS_ACCESS_KEY` in Vercel env vars, redeploy |
| Wrong OG preview on LinkedIn | Set `NEXT_PUBLIC_SITE_URL` + add `public/og-image.png` |
| Build fails | Run `npm run build` locally, fix errors, push again |
| Grafana on local :3000 | Use `npm run dev` → **http://localhost:3001** |
| 404 on resume/photo | Files must be in `public/`, not repo root |

---

## Quick reference

```bash
npm run dev      # Local dev → http://localhost:3001
npm run build    # Production build test
npm run start    # Run production build locally
npm run lint     # ESLint
```

**Live URL after deploy:** shown in Vercel dashboard → Domains.
