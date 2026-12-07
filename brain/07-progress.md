# Progress

## Status
**Phase 1: homepage, `/trial` and `/clinics` built in Next.js** (`web/`). It builds, lints and type-checks clean, and was checked at 1440px and 375px with no console errors. It's committed and pushed to the `strydex-redesign` branch on GitHub (no pull request yet; the client will open it). It isn't deployed yet.

## How to run
```
cd web
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static)
```
Or use the `web` launch config in `.claude/launch.json`.

## Code map (`web/`)
| Path | What |
|---|---|
| `app/layout.tsx` | Fonts (Poppins, DM Sans, JetBrains Mono via next/font), metadata/OG, skip link |
| `app/globals.css` | The whole design system (tokens at the top match `brain/02-design-system.md`) |
| `app/page.tsx` | Homepage section order |
| `app/trial/page.tsx` | Book a Trial page; the 3-step form is `components/pages/TrialForm.tsx` |
| `app/clinics/page.tsx` | For Clinics page; enquiry form + partnership line in `components/pages/ClinicParts.tsx`, estimator shared from `sections/Clinics.tsx` (`RevenueEstimator`) |
| `components/motion.tsx` | `Reveal`, `Stagger` + `item`, `Magnetic` animation helpers |
| `components/Header.tsx` | "Island" HUD navbar (collapse on scroll, live section readout, bracket target, gait-wave progress, bottom dock on phones) + full-screen exoskeleton menu (D16) |
| `components/GaitTrace.tsx` | Scroll-linked gait line on the left edge |
| `components/sections/*` | One file per homepage section |
| `components/sections/GaitHud.tsx` | Hero "live gait analysis" HUD (SVG) |
| `components/three/ExoScene.tsx` | 3D walking exoskeleton (React Three Fiber), lazy-loaded |
| `lib/gait.ts` | Shared gait curves + recovery parameters (used by the HUD and the 3D scene) |
| `lib/figure2d.ts` | 2D SVG stick figure for the HUD |
| `vercel.json` | Vercel deploy config (framework, build, security headers). Root Directory in Vercel = `web` |
| `lib/content.ts` | Image URLs, nav (with menu joints), section readout names, contact details |

## Done
- [x] 2026-12-04: Audited the live site → [03-audit-and-proposal.md](03-audit-and-proposal.md)
- [x] 2026-12-04: Static mockup → `design/index.html` (kept as the visual reference)
- [x] 2026-12-04: Added the hero gait HUD, recovery walker and clinic calculator to the mockup
- [x] 2026-12-08: Set up the `brain/` folder
- [x] 2026-12-08: Next.js homepage with Motion animations and a 3D walking exoskeleton
- [x] 2026-12-08: Working mobile menu (it was a known issue in the mockup)
- [x] 2026-12-08: Navbar approved by the client and built into `web/` (D16)
- [x] 2026-12-08: Book a Trial and For Clinics pages approved and built (D17)

## Next
- [ ] Get answers to Q3 (legal pages), Q15 (copy images in), Q16 (newsletter), Q19–Q22 (partnership, certification, clinic address, where form submissions go)
- [ ] Mockups for the remaining inner pages (approval first): Product, Conditions ×5, Our Story, News, Contact, Investors, 404
- [ ] Replace temporary links: condition cards and "Book a trial" go to `#start` or email for now
- [ ] Replace the shape-built 3D figure with the real STRYDER-R model if a .glb arrives (Q13)
- [ ] Deploy on Vercel (D18): import the repo, set **Root Directory = `web`**, deploy. Then a Lighthouse/performance pass on a real phone

## Known issues
- Images load from strydex.tech (Q15).
- The newsletter, trial and clinic forms don't send anywhere yet (Q16, Q22).
- The Next.js dev indicator (the "N" button, bottom-left) only shows in dev, not in production.

## Session log
| Date | What happened |
|---|---|
| 2026-12-04 | Audit, mockup v1, added the top 3 features |
| 2026-12-08 | Brain folder; Next.js build of the homepage with Motion + 3D |
| 2026-12-08 | Navbar concept mockup ("island" HUD bar + exoskeleton menu) |
| 2026-12-08 | Navbar approved and built into `web/`. Two changes from the mockup: hover-expand starts only from the logo/readout, so the menu button doesn't move under the cursor, and the hidden layer is taken out of the tab order |
| 2026-12-08 | Small fixes: the hero HUD is pinned to the right edge of the screen so it no longer covers the exoskeleton on wide screens; product tour and menu joint markers re-measured on the full-size photo (shared `JOINTS` in `lib/content.ts`). AI_CORE's real location on the device is unconfirmed |
| 2026-12-08 | Work branch renamed from `claude/strydex-website-redesign-6cf899` to `strydex-redesign` (old branch deleted on GitHub). New Claude sessions now name their branches `strydex/<task>` |
| 2026-12-08 | Mockups for Book a Trial (`design/trial.html`) and For Clinics (`design/clinics.html`), waiting on approval (D17). Added `web/vercel.json` (D18) |
| 2026-12-08 | Built `/trial` and `/clinics` in Next.js. The navbar takes a `page` prop on inner pages, and nav/footer links now work from any page. Forms validate but send nothing yet (Q22) |
