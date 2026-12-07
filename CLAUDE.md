# STRYDEX website redesign

**Before any work, read [brain/README.md](brain/README.md).** It's the single source of truth: brief, design system, audit, sitemap and content, decisions, open questions and progress.

- Approved design rules: `brain/02-design-system.md`. The old site's extracted spec in `brain/reference/` is a record only.
- Static design for client approval **before** building anything new.
- Log every decision in `brain/05-decisions.md`, put every missing fact in `brain/06-open-questions.md`, and update `brain/07-progress.md` at the end of each session.
- Never invent stats, specs, logos or quotes. Mark them as placeholders.
- Website: Next.js 15 app in `web/` (`npm run dev` inside `web/`, or the `web` launch config on port 3000). The code map is in `brain/07-progress.md`.
- Mockup (visual reference): `design/index.html` (the `design-mockup` launch config on port 5173).
- Animations use Motion (`motion/react`), and 3D uses React Three Fiber. Every animation must respect `prefers-reduced-motion`.
