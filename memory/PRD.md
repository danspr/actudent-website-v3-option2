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
- `Header.jsx` — sticky glassy nav with ID/EN toggle, CTA, nav-pricing & nav-faq, header-cta points to #demo
- `Hero.jsx` — H1 split, stat strip, dual CTAs
- `DataFlowDiagram.jsx` — student-centric SVG diagram with animated signals
- `SmdbScrollJourney.jsx` — sticky scroll section, 4 steps with scroll-driven opacity + illustrations
- `LogosStrip.jsx` — animated marquee of trusted schools
- `AppShowcase.jsx` — tabbed parent app mockup ↔ teacher console mockup
- `FeaturesGrid.jsx` — bento grid with embedded micro-visuals
- `Benefits.jsx` — Transparency & Proactivity cards
- `Testimonials.jsx` — 3 testimonial cards
- `Pricing.jsx` — 3 tiers (Starter / Growth featured / Enterprise) with per-student pricing
- `FAQ.jsx` — accordion with 6 Q&A
- `DemoRequest.jsx` — form posting to `/api/demo-requests`, success/error states, persists in MongoDB
- `CTA.jsx` — secondary CTA section above footer
- `Footer.jsx` — link columns + massive ACTUDENT wordmark
- index.html — Outfit/DM Sans/JetBrains Mono fonts, full SEO meta + Open Graph + Twitter cards
- Backend (`server.py`) — added DemoRequestCreate/DemoRequest models, POST + GET `/api/demo-requests` persisting to `db.demo_requests`

## Test Status
- iteration_1.json: 100% frontend pass (initial MVP)
- iteration_2.json: 100% pass — backend 9/9 pytest (POST validation, GET list, persistence), frontend full coverage of new sections, tabs, accordion, form submission, language toggle, SEO

## Backlog / Next Actions
- P2: Resend/SendGrid email notification when demo request arrives
- P2: Light analytics (Plausible/GA) on CTA clicks for conversion measurement
- P2: Pricing → Stripe checkout integration (if direct self-serve sign-up is added)
- P2: Multi-page (separate /pricing, /methodology routes) when content grows
- P3: Light/dark theme variant (currently light only per user request)
