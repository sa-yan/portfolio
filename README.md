# Sayan Mondal — Portfolio

A light + amber editorial portfolio for **Sayan Mondal** — full-stack developer and final-year IT student at Jadavpur University. Built with **Next.js 16, TypeScript, Tailwind CSS v4, GSAP, Framer Motion, and Lenis** smooth scrolling.

## Highlights

- **Split hero** — grayscale portrait with a floating amber social rail; on phones the intro becomes a card overlapping the photo with an amber offset shadow
- **Sticky side rail** (desktop) — portrait + yellow menu that follows you through every section and highlights where you are
- **Cinematic motion** — preloader, GSAP intro timeline, scroll reveals, count-up stats, magnetic buttons; everything respects `prefers-reduced-motion` and degrades gracefully without JavaScript
- **Full-screen mobile menu** — ink-black takeover with staggered, numbered links
- **Data-driven** — all content lives in one file

## Run it

```bash
npm install
npm run dev      # development — http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

> After a rebuild, restart `npm run start` — a running server keeps serving the old build's chunks.

## Edit your content

Everything on the site — name, tagline, roles, stats, skills, projects, education, coding profiles, socials — lives in **`src/data/site.ts`**.

Still marked `TODO` in that file: your **LeetCode** and **GeeksforGeeks** profile URLs.

Other assets:

| What | Where |
| --- | --- |
| Portrait (hero, side rail, About) | `public/sayan.png` |
| Social-share image (1200×630) | `public/og.jpg` |
| Resume PDF ("View full resume" button) | `public/resume-sayan.pdf` |
| Favicon | `src/app/icon.svg` |

## Before deploying

Set your real domain so social-share links resolve correctly:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

(read in `src/app/layout.tsx` as `metadataBase`).

## Structure

- `src/app/layout.tsx` — fonts (Anton / Archivo / IBM Plex Mono), metadata
- `src/app/globals.css` — design tokens, navbar glass, preloader fallbacks
- `src/components/Hero.tsx` — split hero, role ticker, social rail
- `src/components/SideRail.tsx` — sticky portrait + section menu (desktop)
- `src/components/About.tsx` — lead statement, quick facts, stat counters, "what I do"
- `src/components/Projects.tsx` — project cards (data-driven)
- `src/components/Skills.tsx` — black/amber/white card mosaic
- `src/components/Resume.tsx` — education timeline, coding profiles, resume PDF
- `src/components/Contact.tsx` — contact CTA + footer
- `src/components/Nav.tsx` — glass navbar + full-screen mobile menu
- `src/components/SmoothScroll.tsx` — Lenis + GSAP ScrollTrigger wiring
- `src/components/primitives.tsx` — SectionHeading, Reveal, MagneticButton
