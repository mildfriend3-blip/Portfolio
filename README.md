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

## Deploy to Vercel

**Option A — dashboard (recommended)**

1. Create a new GitHub repo, push this folder:
   ```bash
   git init && git add . && git commit -m "portfolio"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. Go to vercel.com → **Add New → Project** → import that repo.
3. Framework is detected as Next.js. Leave the defaults, click **Deploy**.
4. You get `<project>.vercel.app`. Add a custom domain later under Settings → Domains.

**Option B — CLI**

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production
```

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
