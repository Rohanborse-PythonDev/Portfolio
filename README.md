# Rohan Borse — DNA Evolution Portfolio

A futuristic, cinematic personal portfolio: watch DNA evolve into an AI engineer.
Dark neon lab aesthetic, 3D DNA hero, holographic sections, easter eggs.

## Stack

Next.js 14 · TypeScript · Tailwind CSS · React Three Fiber / Three.js ·
Framer Motion · GSAP · Lenis smooth scroll · postprocessing (bloom).

## Local dev

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Sections

Hero (3D DNA) · DNA Timeline · About (biometric scan) · Skills Genome ·
Project Laboratory · Experience Pathway · Resume (data-cube download) · Contact.

## Easter eggs

- **Konami code** (↑↑↓↓←→←→ B A) → DNA Evolution Mode
- Press **`` ` ``** (backtick) or **click the hero 10×** → secret AI terminal
  (commands: `help`, `about`, `skills`, `projects`, `experience`, `resume`,
  `contact`, `evolve`, `clear`, `exit`)

## Editing content

All content lives in `lib/`:

- `profile.ts` — name, tagline, contact, about, stats
- `skills.ts` — skill groups + proficiency levels
- `projects.ts` — project specimens
- `timeline.ts` — DNA milestones
- `experience.ts` — career pathway + certifications

Resume PDF: `public/Rohan_Borse_Resume.pdf`.

## Deploy to Vercel

1. Create a GitHub repo, then from this folder:
   ```bash
   git remote add origin https://github.com/<you>/dna-portfolio.git
   git branch -M main
   git push -u origin main
   ```
2. Go to vercel.com → New Project → import the repo → Deploy.
   (Framework auto-detected as Next.js; no config needed.)
