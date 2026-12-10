# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website built with Next.js, showcasing projects, resume, and professional experience. Pages are statically generated (SSG) at build time and it provides API endpoints for accessing data programmatically.

- **Live Demo**: https://benben-portfolio.vercel.app/
- **Stack**: Next.js 15.5 (Pages Router), React 18.3, Emotion 11.14 (CSS-in-JS), react-icons 5.7, react-markdown 10

## Development Commands

```bash
# Start development server (port 3000 by default)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Architecture Overview

### Pages Structure (Next.js Pages Router)

- **Homepage**: `/` (English), `/tw` (Traditional Chinese)
  - Displays personal card with contact info
  - Links to resume and projects
  - Uses `getStaticProps` to fetch data from `/data/benben.en.js` or `/data/benben.tw.js`

- **Resume Pages**: `/resume/en`, `/resume/tw`
  - Printable layout for professional resume
  - Data sourced from `/data/benben.*.js`

- **Projects Pages**:
  - `/projects` - List all projects
  - `/projects/[id]` - Individual project detail pages
  - Data sourced from `/data/data.tw.js` (`/data/data.en.js` exists but is not imported by any route)

### API Routes

All API routes are in `/pages/api/`:
- `/api/benben` - Returns resume/personal data (TW version)
- `/api/projects` - Returns list of all projects
- `/api/projects/[id]` - Returns single project by ID
- `/api/chat` - Chatbot endpoint; validates `message`, `history` and `lang` and caps them with `CHAT_MESSAGE_MAX_LENGTH` / `CHAT_ASSISTANT_MAX_LENGTH` / `CHAT_HISTORY_LIMIT` from `/config/index.js`; rate limited per client IP (10 requests a minute, best effort per serverless instance — `helper/rateLimit.js`)

API handlers import data directly from `/data/` directory.

### Data Layer

The `/data/` directory contains all content:
- `benben.en.js` / `benben.tw.js` - Personal information, experience, education, skills
- `data.en.js` / `data.tw.js` - Project listings with descriptions, demos, repos, tech stacks

**Important**: Content is duplicated for i18n (English/Traditional Chinese). When updating content, modify both language versions.

### Assets

- `public/fonts/FiraCode/*.woff2` - Latin subsets of FiraCode Nerd Font (~60 KB each); CJK text uses system fonts. The subsets were produced with `fontTools.subset` + `woff2_compress`; re-subset when new non-Latin symbols are needed.
- `public/assets/bg.webp` - 2880px site background.
- Project media: each project has `image` (a WebP poster, first frame), `video` (a silent looping MP4) plus `imageWidth` / `imageHeight`, rendered by `components/ProjectMedia.js`, which starts playback when the element scrolls near the viewport and respects `prefers-reduced-motion`. New recordings are converted with ffmpeg (`libx264`, `yuv420p`, `-movflags +faststart`) and the first frame is saved as the poster.

### SEO / Security

- `pages/_document.js` picks `<html lang>` from the route (`/` and `/resume/en` are English)
- `components/MyHead.js` takes `title` and `description` and renders description + Open Graph / Twitter tags
- `next.config.js` sets security headers
- `public/robots.txt` and `public/sitemap.xml` list the public routes and must be updated when a route or the canonical origin (`SITE_URL` in `config/index.js`) changes

### Styling Architecture

Uses **Emotion** for CSS-in-JS:
- `/shared/styles.js` - Exports styled components used across pages (SectionWrapper, Card, Button, etc.)
- `/shared/backgroundStyles.js` - Styles for background effects
- `/shared/renderer.js` - Server-side Emotion rendering setup for critical CSS extraction

**Critical Setup**: The `_document.js` uses `renderStatic()` to extract critical CSS during SSR, preventing flash of unstyled content.

### Components

Located in `/components/`:
- `Layout.js` - Main layout wrapper (Navbar + children + Footer)
- `Navbar.js` - Navigation component
- `Footer.js` - Footer component
- `MyHead.js` - Custom Head component for SEO/metadata
- `BackgroundEffect.js` - Floating bubble animation (CSS keyframes, loaded with `next/dynamic`)
- `ProjectList.js` / `ProjectItem.js` - Project display components
- `ProjectMedia.js` - Project image or looping video (see Assets)

**Note**: `BackgroundEffect` renders nothing on the server; its bubbles are created after mount, so there is no canvas or SSR issue.

### Configuration Files

- `/config/index.js` - Chat API settings read from environment variables (`CHAT_API_URL`, `CHAT_API_KEY`, `CHAT_MODEL`), shared chat limits (`CHAT_MESSAGE_MAX_LENGTH`, `CHAT_HISTORY_LIMIT`), and `SITE_URL` (canonical origin)
- `/helper/index.js` - Utility helper functions

## Key Technical Patterns

1. **Emotion SSR Setup**: Custom `_document.js` with `renderStatic()` extracts critical CSS
2. **i18n**: Manual duplication in data files (en/tw variants)
3. **Static Generation**: Uses `getStaticProps` for data fetching at build time
4. **Dynamic Imports**: The background effect is code-split with `dynamic()`
5. **Data as Code**: All content stored as JavaScript modules, not JSON or CMS

## Common Modifications

- **Adding a new project**: Update both `/data/data.en.js` and `/data/data.tw.js`
- **Updating personal info**: Modify `/data/benben.en.js` and `/data/benben.tw.js`
- **Adding new styled components**: Export from `/shared/styles.js` for reusability
- **Creating new pages**: Add to `/pages/` directory (follows Next.js conventions)

## Deployment

Deployed on Vercel. The build command is `npm run build` and start command is `npm start`. Vercel installs dependencies from `package-lock.json`. Before relying on a local build, verify with `npm ci && npm run build` — a local `node_modules` that is ahead of the lockfile hides build failures (this broke a deployment: an icon that only exists in a newer `react-icons`).
