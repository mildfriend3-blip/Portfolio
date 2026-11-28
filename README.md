# Lokesh Nilesh Bhavsar — Portfolio

A cinematic dark portfolio built with Next.js 15 (App Router) and plain CSS. No UI library, no build-time font fetch.

Sections: hero → about → experience & impact → technical skills + stats → featured projects → contact.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build:

```bash
npm run build && npm start
```

## Edit your content

Everything visible on the page lives in **`content/site.ts`** — name, role, tagline, about, experience, skills, stats, projects, contact, footer build stamp. No component edits needed.

Things worth doing first:

1. **Your photo** — put a portrait (roughly 900×1200, dark background works best) in `public/`, then change `avatar: "/avatar.png"` to your file. The same image is used as the blurred hero backdrop and the small round badge.
2. **Experience** — the three cards currently describe your open-source and hackathon work, taken from your GitHub. Add internships above them in the shape shown in the comment in `site.ts`.
3. **Links** — add LinkedIn / X / live site to the contact buttons in `components/Contact.tsx` if you have them.
4. **Stats** — `17 Public Repositories` and the other numbers are static. Update them when they change.
5. **Build stamp** — the small `v1.0 · 2026-11-28` line in the footer. Bump it whenever you change the site.

## Deploy

The site is configured for static export (`output: "export"`), so it runs on GitHub Pages, Vercel, Netlify or any static host.

### GitHub Pages

Two URL options — pick one:

**A. Clean root URL — `https://mildfriend3-blip.github.io`**

1. Create an empty **public** repo named exactly `mildfriend3-blip.github.io`.
2. Push this project to it (`git push -u origin main`). The included workflow `.github/workflows/deploy.yml` builds and publishes on every push.
3. Repo **Settings → Pages → Source: GitHub Actions**.

**B. Project URL — `https://mildfriend3-blip.github.io/Portfolio`**

1. Push to the repo (e.g. `Portfolio`) and enable **Settings → Pages → Source: GitHub Actions**.
2. In `.github/workflows/deploy.yml`, set the build step to `NEXT_PUBLIC_BASE_PATH=/Portfolio npm run build` (or run `npm run build:pages` locally and publish the `out/` folder to a `gh-pages` branch).

Without `NEXT_PUBLIC_BASE_PATH` the build assumes it is served from the domain root.

### Vercel

Import the repo at vercel.com → **Add New → Project**. Next.js is detected; click Deploy. Or `npx vercel --prod`.

## Structure

```
app/
  layout.tsx      metadata + <html>
  page.tsx        section order
  globals.css     the whole design system
components/       Nav, Hero, About, Experience, Skills, Projects, Contact, Reveal
content/site.ts   all copy and data
public/avatar.png
```

`Reveal.tsx` is the only client component: it fades sections in on scroll with an IntersectionObserver and respects `prefers-reduced-motion`.
