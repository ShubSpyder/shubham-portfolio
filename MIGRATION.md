# Vite to Next.js Migration Notes

This document summarizes all changes made to convert `shubham-portfolio` from a **React + Vite** SPA (using React Router) to **Next.js 16 (App Router)** configured for static export to AWS S3.

## Summary of Changes

| Area | Before (Vite) | After (Next.js) |
| --- | --- | --- |
| Framework | Vite 7 + React 19 + React Router 7 | Next.js 16.5 (App Router, Turbopack) + React 19 |
| Routing | Client-side `<BrowserRouter>` / `<Routes>` in `src/App.tsx` | File-based App Router under `src/app/` |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` | Tailwind CSS v4 via `@tailwindcss/postcss` (`postcss.config.mjs`) |
| UI library | daisyUI 5.5 | daisyUI 5.5 (unchanged) |
| Images | Vite string URL imports + `<img>` | Next.js `StaticImageData` imports + `next/image` (`unoptimized: true`) |
| Metadata | Static `index.html` (`<title>shubham-portfolio</title>`) | Next.js Metadata API in `src/app/layout.tsx` and per-route `metadata` exports |
| Theme toggle | `localStorage` read inside `useState` initializer + `useEffect` | Pre-paint inline script in `<head>` + `useSyncExternalStore` observing `data-theme` |
| Components folder | `src/compnents/` (typo) | `src/components/` |
| Build output | `dist/` | `out/` (via `output: 'export'` + `trailingSlash: true`) |
| CI/CD deploy | Node 18, `npm install`, `aws s3 sync dist/` | Node 22, `npm ci`, `aws s3 sync out/` |

## Dependency Changes

### Added
- `next` (`^16.5.3`) — framework, App Router, static export, Turbopack
- `@tailwindcss/postcss` (`^4.3.5`) — Tailwind CSS v4 PostCSS integration (devDependency)
- `postcss` (`^8.5.35`) — CSS processing required by Next.js (devDependency)
- `eslint-config-next` (`^16.5.3`) — Next.js ESLint rules (`core-web-vitals` and `typescript`) (devDependency)

### Removed
- `vite`
- `@vitejs/plugin-react-swc`
- `@tailwindcss/vite`
- `react-router-dom`
- `eslint-plugin-react-refresh`

> Note: `@eslint/js`, `eslint-plugin-react-hooks`, `globals`, and `typescript-eslint` remain in `devDependencies` but are no longer referenced by `eslint.config.mjs` (superseded by `eslint-config-next`).

## Package Scripts

| Script | Before | After |
| --- | --- | --- |
| `dev` | `vite` | `next dev` |
| `build` | `tsc -b && vite build` | `next build` |
| `start` | *(none)* | `next start` |
| `preview` | `vite preview` | *(removed)* |
| `lint` | `eslint .` | `eslint .` |

## Configuration Files

### Added
- `next.config.ts` — configures:
  - `output: 'export'` so `next build` produces a static site in `out/` compatible with S3 hosting.
  - `trailingSlash: true` so routes emit `out/<route>/index.html` (works with S3 static website hosting without custom rewrite rules).
  - `images: { unoptimized: true }` because Next.js's runtime image optimizer is unavailable in static exports.
- `postcss.config.mjs` — registers `@tailwindcss/postcss` for Tailwind CSS v4.
- `eslint.config.mjs` — flat ESLint config using `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`, ignoring `.next/**`, `out/**`, `build/**`, and `next-env.d.ts`.

### Updated
- `tsconfig.json` — replaced Vite project-reference config with standard Next.js App Router TypeScript configuration including the `next` plugin and `@/*` -> `./src/*` path alias.
- `.gitignore` — added `.next`, `out`, `next-env.d.ts`, and `*.tsbuildinfo`.
- `.github/workflows/deploy.yml` — updated workflow and step names for Next.js, bumped Node.js from `18` to `22`, switched `npm install` to `npm ci`, and changed the S3 sync source from `dist/` to `out/`.
- `README.md` — updated tech stack, setup instructions, project structure, and customization paths.

### Removed
- `index.html` (replaced by `src/app/layout.tsx` and the Metadata API)
- `vite.config.ts`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `eslint.config.js` (replaced by `eslint.config.mjs`)
- `src/vite-env.d.ts`
- `dist/` (old Vite build output)

> Left untouched: `tailwind.config.js.bak`, `public/vite.svg`, and pre-existing untracked files under `src/assets/images/` (`Angular.webp`, `Resume.pdf`, `shubham_shukla_resume.pdf`).

## File & Folder Mapping

| Before | After | Notes |
| --- | --- | --- |
| `src/index.css` | `src/app/globals.css` | Identical Tailwind v4 + daisyUI v5 + theme tokens |
| `src/App.css` | *(removed)* | File was empty |
| `src/main.tsx` | *(removed)* | Next.js handles bootstrapping |
| `src/App.tsx` | `src/app/layout.tsx` + `src/components/AppShell.tsx` | Server root layout wraps client drawer shell |
| `src/pages/Home.tsx` | `src/app/page.tsx` | Server Component |
| `src/pages/Projects.tsx` | `src/app/projects/page.tsx` | Server Component with route metadata |
| `src/pages/Contact.tsx` | `src/app/contact/page.tsx` | Server Component with route metadata |
| `src/pages/CV/CV.tsx` | `src/app/cv/page.tsx` | Server Component with route metadata |
| `src/pages/CV/cv-components/*` | `src/components/cv/*` | Updated imports to `@/data/cvData` (`src/pages/` removed to avoid conflict with Next.js Pages Router) |
| `src/compnents/Header.tsx` | `src/components/Header.tsx` | Marked `'use client'`; SSR-safe theme handling |
| `src/compnents/Sidebar.tsx` | `src/components/Sidebar.tsx` | Marked `'use client'`; `next/link`, `usePathname`, `next/image` |
| `src/compnents/HorizontalCard.tsx` | `src/components/HorizontalCard.tsx` | `next/image`, `<a>` for external URLs, `next/link` for internal routes |
| `src/data/projects.ts` | `src/data/projects.ts` | Changed `Project.image` type from `string` to `StaticImageData` and used `@/` imports |

## Notable Code & Behavior Fixes

1. **SSR-safe theme persistence (`Header.tsx` + `layout.tsx`)**:
   - Previously, `Header.tsx` read `localStorage.getItem('theme')` inside `useState(...)`, which crashes during Next.js server rendering/prerendering because `localStorage` is undefined on the server.
   - Added a tiny inline `<script>` in `src/app/layout.tsx` `<head>` (with `suppressHydrationWarning` on `<html>`) so a saved dark theme is applied before first paint with no flash of light mode.
   - Refactored `Header.tsx` to read `data-theme` via `useSyncExternalStore` + `MutationObserver`, avoiding hydration mismatches and satisfying React 19 ESLint hook rules.
   - Added `aria-label` attributes to the menu and theme toggle icon buttons.
2. **Image imports (`projects.ts`, `Sidebar.tsx`, `HorizontalCard.tsx`, `app/page.tsx`)**:
   - Vite returns a URL string for static image imports, whereas Next.js returns a `StaticImageData` object.
   - Updated image usages to `next/image` (`<Image />`) and updated `Project.image` to `StaticImageData`.
3. **External links (`HorizontalCard.tsx`)**:
   - External URLs (`http://`, `https://`, `mailto:`, `tel:`, `#`) now render a standard `<a>` tag with `rel="noopener noreferrer"` when `target="_blank"`, while internal routes use `next/link`.
4. **Invalid HTML & JSX entities (`app/page.tsx`, `app/contact/page.tsx`)**:
   - Replaced invalid HTML `<text className="text-lg">` in the Home page with `<p className="text-lg">`.
   - Escaped apostrophes (`&apos;`) in JSX to satisfy `react/no-unescaped-entities`.
5. **Active route matching (`Sidebar.tsx`)**:
   - Replaced React Router `NavLink` with `next/link` + `usePathname()`, normalizing trailing slashes so active link highlighting works with `trailingSlash: true`.

## Follow-up Notes (Not Changed)

- `Sidebar.tsx` links to `https://github.com/shubhamshukla` and `https://linkedin.com/in/shubhamshukla`, while `Contact` and `CVHeader` link to `https://github.com/ShubSpyder` and `https://www.linkedin.com/in/shubham-shukla-719303201/`. These existing URLs were preserved as-is so no profile content was altered without confirmation.
- `public/vite.svg` and `tailwind.config.js.bak` remain in the repo and can be removed whenever you no longer need them.

## Verification

- `npx next build` — succeeded cleanly (Next.js 16.5.3 Turbopack), prerendering all 6 static routes (`/`, `/_not-found`, `/contact`, `/cv`, `/projects`) into `out/` with hashed media assets in `out/_next/static/media/`.
- `npx tsc --noEmit` — passed with 0 errors.
- `npx eslint .` — passed with 0 errors and 0 warnings.
