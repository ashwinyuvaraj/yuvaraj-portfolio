# Yuvaraj T — Portfolio

A production-ready personal portfolio for an AI Engineer & IoT Developer, built with React, Vite, Tailwind CSS, and Framer Motion.

## Design identity

The palette is locked to six colors (`#CCCCFF`, `#A3A3CC`, `#5C5C99`, `#292966`, `#FFFFFF`, `#000000`). The signature visual motif is the **signal trace** — an oscilloscope/PCB-style line that draws itself in on scroll — used in the hero, section dividers, and the 404 page, echoing the sensor-and-signal world of embedded systems and IoT. Typography pairs Space Grotesk (display) with Inter (body) and JetBrains Mono (labels, stats, data).

## Tech stack

- **React 19 + Vite** — app shell and build tooling
- **Tailwind CSS 3** — styling, with the brand palette and animations defined in `tailwind.config.js`
- **Framer Motion** — page transitions, scroll reveals, hover interactions
- **React Router 7** — routing, with lazy-loaded route chunks
- **Lucide React** — icons
- **EmailJS** — contact form (no backend required)

## Project structure

```
src/
  components/
    layout/        Sidebar, MobileNav, Layout, Footer, PageTransition, ErrorBoundary
    ui/             SignalTrace, AnimatedBackground, AnimatedCounter, ThemeToggle,
                     SectionHeading, GalleryTile, ScrollToTop, Skeleton
  context/          Theme context (dark/light, persisted to localStorage)
  hooks/            useTheme, useTypingEffect
  data/             portfolio.js — single source of truth for all content
  pages/            Home, About, Skills, Experience, Projects, Certifications,
                     Achievements, Gallery, Resume, Contact, NotFound
public/
  favicon.svg, og-image.svg, robots.txt, sitemap.xml
  resume/           Drop your resume PDF here (see below)
```

All copy and structured data (skills, projects, experience, etc.) live in `src/data/portfolio.js`. Edit that file to update content without touching components.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

## Before you deploy — required edits

1. **Resume PDF** — place your resume at `public/resume/Yuvaraj-T-Resume.pdf` (the Resume page's download button links to this exact path). Delete `public/resume/README.txt` once done.

2. **EmailJS** — the contact form (`src/pages/Contact.jsx`) needs real credentials:
   - Create a free account at emailjs.com
   - Create an Email Service and an Email Template (with `from_name`, `from_email`, `subject`, `message` variables)
   - Replace the three constants at the top of `src/pages/Contact.jsx`:
     ```js
     const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
     const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
     const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
     ```

3. **Social links** — `Sidebar.jsx` and `MobileNav.jsx` currently link to placeholder GitHub/LinkedIn URLs (`https://github.com`, `https://linkedin.com`). Replace with your real profile URLs.

4. **Domain references** — `index.html` (Open Graph/Twitter meta) and `public/sitemap.xml` reference `https://yuvarajt.netlify.app/`. Update to your real Netlify URL (or custom domain) after your first deploy.

5. **Gallery** — `src/pages/Gallery.jsx` ships with generative SVG tiles (no external images, so it always renders cleanly). Swap in real project photos by replacing `<GalleryTile />` with `<img src="..." />` once you have photos to use.

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Deploying to Netlify

### Option A — Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

### Option B — Git-connected deploy (recommended)

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Build settings (already configured in `netlify.toml`, Netlify should auto-detect):
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy. Netlify will rebuild automatically on every push.

### Option C — Manual drag-and-drop

```bash
npm run build
```
Drag the resulting `dist/` folder onto Netlify's manual deploy page (app.netlify.com/drop).

`netlify.toml` already includes the SPA fallback redirect (`/* → /index.html`) required for React Router's client-side routes to work on refresh/direct link, plus basic security headers and long-term asset caching.

## Features implemented

- Dark/light mode with persistence (`localStorage`) and system-preference detection
- Fixed animated sidebar (desktop) / hamburger + slide-in panel (mobile)
- Page transitions, scroll-reveal animations, hover micro-interactions
- Typing effect and animated counters on the hero
- Project search and category filters
- Gallery with category filters (generative tiles, no external image dependencies)
- Scroll-to-top button
- Route-based code splitting with loading skeletons
- SEO: meta description, Open Graph, Twitter cards, `robots.txt`, `sitemap.xml`
- Accessibility: visible focus rings, `aria-label`s on icon-only controls, `prefers-reduced-motion` support
- Error boundary for graceful failure handling
- Custom SVG favicon and OG image matching the brand identity

## Notes

- No backend, no chatbot, no API integrations beyond EmailJS — fully static, fully deployable on Netlify's free tier.
- All animations respect `prefers-reduced-motion`.
