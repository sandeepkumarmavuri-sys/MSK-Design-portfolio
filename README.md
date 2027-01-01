# MSK-DESIGNS Portfolio — `portfolio-v1`

Branch: **`portfolio-v1`** (Initial launch baseline)

Personal portfolio website for **Sandeep Kumar Mavuri (MSK-DESIGNS)** — AI-First Product Designer, UI/UX Designer, and Product Designer turning complex B2B SaaS workflows into usable software.

Live site: <https://msk-designz.vercel.app/>

## What this branch is about

`portfolio-v1` is the **v1 launch baseline** of the portfolio built with React, TypeScript, Vite, Tailwind CSS v4, and Framer Motion:

- **Brand & visual system:** Orange (`#FF5C00`) primary accent with light/dark mode support, custom adaptive circle cursor (`GlowingCursor`), and display typography (`Changa One` + `Noto Sans`).
- **Interactive hero:** Responsive hero layout with a sparse vector-grid canvas (`DottedGradientBlob`) reacting smoothly to pointer movement.
- **Pages & case studies:**
  - `/` — Hero, staggered editorial *The approach* section, scroll-linked *Case studies* showcase, rotating *What I do* compass, and interactive *Your turn* CTA.
  - `/work` — Filterable project archive (`All`, `AI`, `B2B SaaS`, `B2C`, `Concept`).
  - `/work/:slug` — Detailed case studies (`AI Forms`, `Food Safety Audit`, `TripWise`, `Docs Marketplace`) with sticky section navigation and problem/solution visual framing.
  - `/about` — Background, scroll-progress *Experience* timeline, *Capabilities*, and *Education*.
  - `/contact` — Structured contact inquiry form (`mailto:` + copyable preview) and FAQ accordion.
- **Shared layout & assets:** Responsive mobile drawer with dark-mode toggle, interactive footer with decagonal star badges and floating 3D headphone character heads, favicon set, and Vercel SPA routing (`vercel.json`).

## Local development

```bash
npm install
npm run dev
npm run build
```
