# Actudent Landing Page — PRD

## Problem Statement
Build a minimalist light-mode landing page for **Actudent**, a system that bridges schools and parents in real-time. Centered on the **SMDB Methodology** (Student-centric Management Database, inspired by CMDB) where the student is the central Configuration Item and every school entity (teachers, classrooms, library, bus, lab kit, notes) exists in relation to that child. Data doesn't sit — it flows across the bridge as "signals". The system flags "broken links" (e.g., missing lab kits, attendance drops) before they become failures. Two emphasis themes: **Transparency** and **Proactivity**.

## User Choices (from first ask_human)
- **Language**: Bilingual — Bahasa Indonesia + English (with toggle)
- **Sections**: Hero, How It Works (animated flow), SMDB Methodology, Features, Benefits, CTA, Footer
- **Animation style**: Both — animated diagram with moving nodes AND step-by-step scroll animation
- **Backend**: Static only (no forms/DB)
- **Palette**: Modern minimalist (designer's choice) — light mode

## User Personas
- **School administrators** evaluating connectivity SaaS to recommend to their institution
- **Parents** curious how the platform increases real-time visibility into their child's day
- **Teachers / decision-makers** comparing SMDB methodology to traditional SIS tools

## Core Requirements (static)
1. Light-mode minimalist aesthetic
2. Bilingual ID/EN with simple toggle
3. Centerpiece animated SVG diagram: student-centric node graph with live "signals"
4. Scroll-driven SMDB methodology walkthrough (4 steps)
5. Bento-style features grid with embedded illustrations
6. Benefits cards focused on Transparency & Proactivity
7. CTA + branded footer with large wordmark
8. data-testid on every interactive/critical element

## Architecture
- **Stack**: React 19 + Tailwind CSS + Framer Motion + Lucide React (no backend touched)
- **Fonts**: Outfit (heading), DM Sans (body), JetBrains Mono (mono accents)
- **i18n**: React Context (`/app/frontend/src/i18n/LanguageContext.jsx`) with EN/ID dictionaries
- **Animation**: Framer Motion (entrance + scroll), SVG `<animateMotion>` for signal pulses, CSS keyframes for dashed flow

## Implemented (2025-12)
- `App.js` → `LanguageProvider` + single `Landing` route
- `Header.jsx` — sticky glassy nav with ID/EN toggle, CTA
- `Hero.jsx` — H1 split, stat strip, dual CTAs
- `DataFlowDiagram.jsx` — student-centric SVG diagram, 6 entity nodes, animated blue signals + amber broken-link signal flowing to parent device
- `SmdbScrollJourney.jsx` — sticky scroll section, 4 steps with scroll-driven opacity + 4 different SVG illustrations + progress bars
- `FeaturesGrid.jsx` — bento grid (8/4, 5/7) with embedded micro-visuals (signal feed, alert card, student map, two-way chat)
- `Benefits.jsx` — Transparency & Proactivity cards
- `CTA.jsx` — high-contrast minimal CTA
- `Footer.jsx` — link columns + massive ACTUDENT wordmark
- index.css — Outfit/DM Sans/JetBrains Mono fonts, grid background utility, radial fade mask, dashed flow animation

## Test Status
- iteration_1.json: 100% frontend pass — no console errors, all sections render, ID/EN toggle works, anchor navigation works.

## Backlog / Next Actions
- P1: Add request-demo form with backend persistence (collect leads)
- P1: Add testimonial/social-proof strip (logos of partner schools)
- P2: Add FAQ section
- P2: Add screenshots/mockups of the actual parent app
- P2: SEO meta tags + Open Graph image
- P2: Pricing / tiers section if Actudent is sold
- P3: Light/dark theme variant (currently light only per user request)
