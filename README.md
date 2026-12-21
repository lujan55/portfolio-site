# Portfolio site

A personal portfolio built with the same stack it's meant to prove I can use:
**Next.js (App Router) + TypeScript + Tailwind CSS + GSAP**, with project
content managed through a **Sanity** studio embedded right inside the app.

## Stack

- **Next.js 16** — App Router, Server Components, ISR (project data revalidates every 60s)
- **TypeScript**
- **Tailwind CSS v4**
- **GSAP** — hero entrance animation, scroll-triggered reveals on project cards, an infinite marquee for the tech stack
- **Sanity** — headless CMS, studio embedded at `/studio` (no separate app to deploy)
- **Three.js / React Three Fiber** — an interactive WebGL experiment at `/lab`

## `/lab` — Signal Field

A small WebGL experiment, in the spirit of the "lab" sections creative dev
studios tend to keep on their own sites. A point grid displaced by a
hand-written GLSL vertex shader (layered sine waves, no third-party noise
library), rippling outward from wherever the cursor touches the plane, with
bloom post-processing via `@react-three/postprocessing`.

Two things worth pointing out about it in an interview:
- It respects `prefers-reduced-motion`: the ambient wave animation freezes, but the cursor-triggered ripple still works, since that's user-initiated rather than autoplaying motion.
- It detects WebGL support before mounting the `Canvas` and shows a plain-text fallback instead of crashing if it's unavailable.

Code lives in `src/components/lab/` and `src/app/(en)/lab/page.tsx`.

## Running it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Out of the box, the
project list is **sample data** (see `src/lib/fallback-projects.ts`) so the
site works immediately without any setup — no Sanity project required to see
it running.

## Connecting your own Sanity project

This takes about two minutes and is entirely free.

1. Create a free project at [sanity.io](https://www.sanity.io/) (or run `npx sanity init` from this folder and follow the prompts — it can create the project for you).
2. Copy `.env.local.example` to `.env.local` and fill in the values it asks for (you'll find your project ID on sanity.io/manage after step 1):
   ```bash
   cp .env.local.example .env.local
   ```
3. Run the app and open the embedded studio:
   ```bash
   npm run dev
   ```
   Then go to [http://localhost:3000/studio](http://localhost:3000/studio) and create a few `Project` documents.
4. Refresh the homepage — it now reads from your real Sanity dataset instead of the sample data.

The switch is automatic: `src/lib/get-projects.ts` checks whether
`NEXT_PUBLIC_SANITY_PROJECT_ID` is set and falls back to the sample data if
it isn't (and if a Sanity fetch fails for any reason), so the site never
breaks because of a missing or misconfigured CMS.

## Project structure

```
src/
├── app/
│   ├── (es)/                   # Spanish root layout (<html lang="es">)
│   │   ├── page.tsx            #   Home in Spanish, served at /
│   │   └── studio/[[...tool]]/ #   Sanity Studio, embedded at /studio
│   ├── (en)/                   # English root layout (<html lang="en">)
│   │   ├── en/page.tsx         #   Home in English, served at /en
│   │   └── lab/                #   Interactive WebGL experiment
│   └── globals.css             # Design tokens (colors, focus states, reduced motion)
├── components/
│   ├── RootShell.tsx           # Fonts, <html>/<body> and per-language metadata
│   ├── HomePage.tsx            # Home sections, rendered for a given locale
│   ├── lab/                     # Scene, shader material, a11y/support hooks
│   ├── StatusBar.tsx          # Sticky terminal-style status line (the "signature" element)
│   ├── Hero.tsx                # GSAP entrance animation
│   ├── ProjectsList.tsx         # Scroll-triggered reveal wrapper (GSAP ScrollTrigger)
│   ├── ProjectCard.tsx           # Single project "deploy card"
│   ├── StackMarquee.tsx           # Infinite-scroll tech stack strip
│   └── Footer.tsx
├── lib/
│   ├── i18n.ts                 # Spanish/English UI copy (projects carry their own translations)
│   ├── site.ts                 # Contact details, LinkedIn and CV links
│   ├── types.ts                # Shared Project type
│   ├── get-projects.ts          # Sanity fetch with graceful fallback
│   └── fallback-projects.ts       # Sample content (used until Sanity is connected)
└── sanity/
    ├── schemaTypes/project.ts    # The "Project" document schema
    ├── client.ts, env.ts, image.ts, queries.ts
sanity.config.ts                  # Studio config (embedded, not a separate app)
```

## Design notes

The visual direction is a "build console": a dark, technical UI that leans
into developer tooling language (status lines, deploy-style status pills:
LIVE / CASE STUDY / IN PROGRESS) rather than a generic dark-mode template.
The status bar at the top is the one deliberately "loud" element — everything
else stays quiet around it. Type pairing is **Space Grotesk** (display),
**Inter** (body), **JetBrains Mono** (data/labels/status).

## Deploying

This is a stock Next.js app, so it deploys to [Vercel](https://vercel.com)
with zero config: push to a Git repo, import it on Vercel, add the same
environment variables from `.env.local` in the project settings, done. The
embedded `/studio` route ships as part of the same deployment — no separate
hosting needed for the CMS.

## Available scripts

```bash
npm run dev     # start the dev server
npm run build   # production build (type-checks + prerenders)
npm run start   # run the production build locally
npm run lint    # eslint
```
