# MSK-DESIGNS Portfolio — `portfolio-v1.1`

Branch: **`portfolio-v1.1`** (Security, bug-fix, accessibility, and performance release)

Personal portfolio website for **Sandeep Kumar Mavuri (MSK-DESIGNS)** — AI-First Product Designer, UI/UX Designer, and Product Designer turning complex B2B SaaS workflows into usable software.

Live site: <https://msk-designz.vercel.app/>

## What this branch is about

`portfolio-v1.1` builds on `portfolio-v1` with a full line-by-line code review covering **security, bug fixes, accessibility, code style, and asset rendering performance** across 16 files:

### Security & hardening
- Added HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) and long-lived caching headers for `/assets/*` and `/images/*` in `vercel.json`.
- Sanitized CR/LF and whitespace on `mailto:` inquiry header fields in `src/pages/Contact.tsx`.
- Added explicit `rel="noopener noreferrer"` on external links and centralized the Resume URL in `SITE.resumeUrl` (`src/data/portfolio.ts`).

### Bug fixes, accessibility & code style
- Prevented dark-mode flash (FOUC) on page reload via a guarded inline init script and `theme-color` tags in `index.html`.
- Wrapped `localStorage` and `navigator.clipboard.writeText` calls with error handling and cleaned up all `setTimeout` timers on unmount.
- Extracted shared `useRepelDodge` (`src/components/Layout.tsx`) and `useTypewriter` (`src/components/MotionPrimitives.tsx`) hooks to eliminate duplicated logic.
- Enabled strict `noUnusedLocals` and `noUnusedParameters` in `tsconfig.json` and cleaned up unused imports.
- Added `role="dialog"`, `aria-modal`, and `Escape` dismissal on the menu drawer; linked `<label htmlFor>` to matching form controls; added `aria-expanded` / `aria-controls` on FAQ items; preserved native cursors on inputs/selects; and honored `prefers-reduced-motion` (`MotionConfig` + CSS).

### Performance & smooth rendering
- Added route-level code splitting (`React.lazy` + `Suspense`) in `src/App.tsx` and vendor chunking (`react`, `motion`, `icons`) in `vite.config.ts`.
- Replaced `useState` mouse parallax updates in `Home.tsx` (`YourTurnInteractive`) with GPU-only `useMotionValue` + `useSpring` transforms (zero React re-renders during pointer movement).
- Paused canvas/cursor `requestAnimationFrame` loops when off-screen, hidden, or converged (`IntersectionObserver`, `visibilitychange`, `MutationObserver`) in `DottedGradientBlob.tsx` and `GlowingCursor.tsx`.
- Added `preload` + `fetchPriority="high"` on LCP hero images and `loading="lazy" decoding="async"` on below-the-fold images.

## Verification

```bash
npm run build   # tsc -b && vite build — passed with 0 errors
```
