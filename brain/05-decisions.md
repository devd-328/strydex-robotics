# Decision Log

Newest first. Status is one of: ✅ approved by the client · 🟡 proposed, waiting on the client · ❌ rejected.
Only ✅ items are locked. Build nothing that depends on a 🟡 item without flagging it.

| # | Date | Decision | Status | Notes |
|---|---|---|---|---|
| D18 | 2026-12-08 | Deploy target: **Vercel**. `web/vercel.json` sets the Next.js framework, `npm ci` + `npm run build`, and basic security headers. In the Vercel project, **Root Directory must be `web`** | ✅ | Client asked for a Vercel file to deploy later. Answers Q17 |
| D17 | 2026-12-08 | Inner page mockups, first batch: **Book a Trial** (`design/trial.html`, a 3-step form: You → Condition → Scheduling, with a confirmation summary) and **For Clinics** (`design/clinics.html`: hero, 4-step partnership, what each side provides, revenue estimator, FAQ, enquiry form). Shared styles in `design/pages.css` | ✅ | Approved 2026-12-08 ("Approved, build them") and built as `/trial` and `/clinics` in `web/`. Form fields and the 13 focus areas come from the live /trial form. The navbar's For Clinics link and every Book a Trial button now go to these pages |
| D16 | 2026-12-08 | New navbar: a floating **"island" HUD bar** that collapses on scroll into a live section readout ("03 · Recovery · Week 04"), expands on hover, uses HUD brackets to mark the active link and a gait wave as scroll progress. On phones it docks at the bottom. The menu button opens a full-screen **exoskeleton menu** where each link lights up a joint | ✅ | Approved 2026-12-08 ("Approved as it is amazing") and built in `web/components/Header.tsx`. Mockup: `design/navbar.html`. Hover-expand starts only from the logo/readout so the menu button stays put |
| D15 | 2026-12-08 | Add a **3D walking exoskeleton** (three.js / React Three Fiber) to "Recovery in motion", replacing the 2D SVG walker. Drag-to-rotate on desktop, slow camera drift on touch screens | ✅ | Client asked for "3D animations". Built from simple shapes (no product 3D model exists yet). Loads only when the section is reached |
| D14 | 2026-12-08 | Motion library: **Motion** (`motion/react`) for scroll reveals, staggered cards, gauge fills, magnetic buttons, mobile menu, word-by-word quote, scroll-linked gait trace | ✅ | Client asked for "motion graphics and animations" |
| D13 | 2026-12-08 | Production stack: **Next.js 15 (App Router, TypeScript)** in `web/`, plain global CSS (ported from the mockup), `next/font` for fonts | ✅ | Client: "start creating website with next.js". Answers D1 |
| D12 | 2026-12-08 | Created `brain/` as the single source of truth for the project | ✅ | Requested by the client |
| D11 | 2026-12-04 | Add the clinic revenue calculator (For Clinics section) | ✅ | Client said "Add top 3". Uses PKR 2,000–3,500 and a 4-month ramp-up. Sessions per patient (8) is a guess |
| D10 | 2026-12-04 | Add the scroll-driven "Recovery in motion" walker (week 1 → 8) | ✅ | Client said "Add top 3". Labelled illustrative |
| D9 | 2026-12-04 | Add the hero "Live gait analysis" HUD | ✅ | Client said "Add top 3". Hidden below 1100px. Labelled illustrative |
| D8 | 2026-12-04 | Workflow: every page or feature gets a **static design for approval before building** | ✅ | The client's standing rule |
| D7 | 2026-12-04 | Homepage section order as in [04-sitemap-and-content.md](04-sitemap-and-content.md) | 🟡 | Mockup at `design/index.html` |
| D6 | 2026-12-04 | Overall homepage design ("Engineered Motion" mockup) | ✅ | Approved 2026-12-08 when the client asked to start building |
| D5 | 2026-12-04 | Phase 1 scope = homepage only, then inner pages | 🟡 | My default; the client hasn't confirmed |
| D4 | 2026-12-04 | Fonts: Poppins + DM Sans (+ JetBrains Mono for numbers); drop Lato, Inter, ProstoOne | 🟡 | My default |
| D3 | 2026-12-04 | Header switches from near-white to dark glass | 🟡 | My default |
| D2 | 2026-12-04 | Mockup built as a single static HTML file (no framework) | ✅ | For approval only; it isn't the production build |
| D1 | 2026-12-04 | Tech for the production build | ✅ | Decided 2026-12-08: Next.js (see D13) |

## How to add a decision
Add a new row at the top with the next number, today's date, what was decided, and its status. When the client approves or rejects a 🟡 item, change its status in place and add the date in Notes.
