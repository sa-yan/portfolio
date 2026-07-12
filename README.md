# Sayan Mondal — Portfolio

An editorial, light + amber portfolio built with Next.js 16, TypeScript, Tailwind CSS v4, GSAP and Framer Motion, with Lenis smooth scrolling.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit your content

Everything on the site — name, tagline, roles, stats, skills, projects, education, coding profiles, socials — lives in one file:

```
src/data/site.ts
```

Search for `TODO` in that file to find placeholder social/profile links that need your real handles (GitHub, LinkedIn, LeetCode, GeeksforGeeks).

Your photo is `public/sayan.png` — replace the file to update it everywhere.

## Structure

- `src/components/Hero.tsx` — intro animation, interactive dot grid, role ticker
- `src/components/About.tsx` — bio, animated stat counters, "what I do"
- `src/components/Projects.tsx` — project cards (data-driven)
- `src/components/Resume.tsx` — education timeline + coding profiles
- `src/components/Contact.tsx` — contact CTA + footer
- `src/components/SmoothScroll.tsx` — Lenis + GSAP ScrollTrigger wiring

All animations respect `prefers-reduced-motion`.

