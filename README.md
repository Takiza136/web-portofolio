# Taqiyuddin Dzaky — Web Portfolio

Personal developer portfolio built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Matter.js**, featuring a clean monochrome layout accented with custom Notion-style ink illustrations.

[![Live Site](https://img.shields.io/badge/Live_Site-web--portofolio--indol.vercel.app-111111?style=flat-square&logo=vercel)](https://web-portofolio-indol.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

> **Live Demo:** **[https://web-portofolio-indol.vercel.app](https://web-portofolio-indol.vercel.app)**

---

## Highlights

- **Clean Monochrome Aesthetic:** Pure white/black layout with `Inter` (`next/font/google`) and a persistent **Light / Dark mode** toggle.
- **Custom Notion-Style Ink Sketches:** Bespoke monochrome SVG illustrations (3D cube `T` monogram, developer desk vignette, and per-project line-art headers) that automatically adapt to Light and Dark mode.
- **Interactive Physics Skills Playground:** HiDPI-rendered `Matter.js` canvas where visitors can drag and toss technology blocks, complete with a dot-grid background and quick reset.
- **Filterable Selected Work:** Curated showcase of live deployments and technical explorations with clean underline filter tabs.
- **Single-File Content Management:** All profile info, projects, experience, and links live in [`app/data/portfolio.ts`](app/data/portfolio.ts).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript & React 19
- **Styling:** Tailwind CSS v4
- **Physics:** Matter.js
- **Deployment:** Vercel

---

## Project Structure

```text
app/
├── data/
│   └── portfolio.ts           # Profile, skills, projects, experience, and links
├── components/
│   ├── Navbar.tsx             # Sticky navigation + Notion-style logo + theme toggle
│   ├── HeroSection.tsx        # Intro + developer sketch snapshot card
│   ├── SkillsCanvas.tsx       # Interactive HiDPI Matter.js skills playground
│   ├── ProjectsGrid.tsx       # Curated project cards with filter tabs & sketch art
│   ├── ExperienceSection.tsx  # Internship & work history
│   ├── AboutSection.tsx       # Bio, core stack, and quick stats
│   ├── ContactSection.tsx     # Direct email, GitHub, and LinkedIn links
│   └── NotionSketches.tsx     # Monochrome hand-drawn SVG illustrations
├── globals.css
├── layout.tsx
└── page.tsx
```

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Lint check
npm run lint

# Production build
npm run build
```
