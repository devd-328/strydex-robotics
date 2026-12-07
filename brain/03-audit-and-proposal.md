# STRYDEX Website — Audit & Redesign Proposal

**Site audited:** https://www.strydex.tech/ (live, 2026-12-04)
**Inputs:** the extracted `design.md` + a hands-on walkthrough of the homepage, `/trial`, `/news`, `/subscriptions`, `/investments`, `/about`, `/technology`, `/services`, `/privacy` at desktop (≈1280px) and mobile (375px).
**Status:** proposal only, nothing is built yet. Waiting on your approval of the decisions at the end.

---

## TL;DR

The brand base works: a dark canvas, teal accent and a real, human product photo. The site loses visitors on three counts:

1. **Trust.** Half the pages say "Under Development", the Privacy Policy is empty while the form asks for medical data, and the investment numbers contradict each other.
2. **Story.** The homepage never explains *what the exoskeleton does, how it works, or who it's for*. The most "fascinating" asset, the robot itself, gets one static image.
3. **Polish.** The hero renders blank for about 2s, a full screen of empty space sits mid-page, the headline breaks as "STRYDER- / R", and the nav labels wrap onto two lines.

The redesign fixes trust first, then builds a scroll-driven product story around the STRYDER-R.

---

## 1. What's wrong today

Severity: 🔴 hurts credibility or conversions · 🟠 clearly broken or confusing · 🟡 polish

### 1.1 Trust & content

| # | Sev | Issue | Where | Why it matters |
|---|---|---|---|---|
| T1 | 🔴 | **5 of the 10 linked pages are placeholders.** `/about`, `/technology`, `/services`, `/privacy` and the others show "Under Development, SYSTEM PROGRESS: 65%". | Footer "Quick Links", legal links | A medical-device company with no About or Technology page reads as unfinished or not real. Clinicians and investors check these pages first. |
| T2 | 🔴 | **No Privacy Policy, but the trial form collects health data** (diagnosis, age, gender, phone). The consent checkbox links to an empty page. | `/trial`, newsletter | Likely a legal problem (GDPR in the UK, plus Pakistan's data rules) and an instant trust-killer. |
| T3 | 🔴 | **Investment numbers contradict each other.** "$0 raised of $520,000" sits next to "3.8% funded • 500K to go". The milestones top out at $500K while the goal is $520K. | `/investments` | Investors notice. It suggests the numbers are hard-coded or fake. |
| T4 | 🔴 | **Stats have no source and don't match each other.** The homepage says "+50% Walking Assist, -83% Less Cost, 3x Patient Recovery". The meta and OG description says "reduce rehabilitation effort by **75%**". None of them is cited. | Homepage, `<meta>` | In medtech, an unsourced claim is a liability. "3x patient recovery" is a clinical claim. |
| T5 | 🟠 | **The condition cards are fake navigation.** Spinal Cord Injury, Stroke, MS, Brain Injury and Orthopedic look like expandable accordions, but every one links to `/trial`. There's no condition-specific content. | Homepage | This is the section a patient or family member cares about most, and it leads nowhere. |
| T6 | 🟠 | "with **sister platform** optimized for neuro-rehabilitation" names a product that is never named or shown again. | Product section | Confusing: is there one product or two? |
| T7 | 🟠 | The footer copy talks about "**industrial capability** … autonomous systems", while everything else is about rehabilitation. | Footer | Mixed positioning. |
| T8 | 🟠 | **The best story is buried.** The founder built this at NUST for his grandfather. That only appears on `/news`. | `/news` | It's the most human, memorable thing about the brand, and it belongs on the homepage. |
| T9 | 🟡 | The social icons are 5 links to `#` with no labels. | Footer | Dead links, and screen readers just hear "link". |
| T10 | 🟡 | No team, clinical partners, certifications, testimonials or press, so there's no social proof anywhere. | Site-wide | That gap is what separates a "student project" from a company. |

### 1.2 UX & information architecture

| # | Sev | Issue | Detail |
|---|---|---|---|
| U1 | 🔴 | **The main nav hides the core pages.** | The header links to Home, News, Subscriptions, Investments and Book a Trial. About, Technology and Services appear only in the footer. A first-time visitor's natural path (What is it → How does it work → Who's behind it) isn't in the nav. |
| U2 | 🟠 | **One page serves three audiences.** | Patients (book a trial), clinics (Subscriptions = partnership plans) and investors all land on the same homepage with no routing. The labels "Subscriptions" and "Investments" don't tell a clinic or patient what's inside. |
| U3 | 🟠 | **"Contact Us" and "Book a Trial" are the same page.** | Both go to `/trial`, a 20-field medical intake form. Someone who only has a question is forced through a booking flow. The page heading says "Contact Us" while the button says "Book Your Free Trial". |
| U4 | 🟠 | **The trial form is long and flat.** | About 11 required fields plus 13 checkboxes, all on one screen with placeholder-only labels. It needs steps (You → Condition → Scheduling) and visible labels. |
| U5 | 🟡 | The hero carousel ("01/03") has no visible controls besides small dots. | Slides 2 and 3 are easy to miss. |
| U6 | 🟡 | Every route returns HTTP 200, including `/nonexistent-xyz`. | It's a client-side SPA with no real 404 page (a soft 404, which is bad for SEO). |

### 1.3 Visual & interaction bugs

| # | Sev | Issue | Detail |
|---|---|---|---|
| V1 | 🔴 | **The hero is blank on load.** | On mobile the first ~2s is an empty dark-teal screen while the entrance animation runs. That's the worst possible first impression, and it hurts LCP. |
| V2 | 🔴 | **A huge empty gap mid-page.** | Between "Live Life in Stride" and the product, there's roughly a full viewport of nothing but dot grid and a diagonal line, because content waits for a scroll trigger. Many visitors will think the page has ended. |
| V3 | 🟠 | **"STRYDER-R" breaks badly** into "STRYDER-" / "R" at desktop width. | It needs `white-space: nowrap` or a smaller size. |
| V4 | 🟠 | **The nav labels wrap** ("NEWS & / UPDATES", "BOOK A / TRIAL") at about 1280px. | The nav looks cramped and unbalanced. |
| V5 | 🟠 | **The mobile hero crops out the product.** | At 375px only a sliver of the exoskeleton is visible. The wordmark is also dropped, leaving just the icon. |
| V6 | 🟠 | **Low-contrast hero CTA** during its fade-in (teal text on teal at about 30% opacity). | |
| V7 | 🟡 | **6 font families** load: Poppins, ProstoOne, DM Sans, Lato, Inter and ui-sans-serif. | That's too many for one page. It's visually noisy and costs load time. |
| V8 | 🟡 | **The design.md itself is inconsistent.** | It says "sharp 0px corners" but uses 2px, 6px, 9999px and asymmetric radii. It also has a light-white header on a dark site, and the button text color is listed as both white and `#222`. |
| V9 | 🟡 | 17 tap targets are smaller than 32px on mobile. | Footer icons and links. |

### 1.4 SEO, performance & accessibility

| # | Sev | Issue |
|---|---|---|
| S1 | 🟠 | **Every page has the same `<title>`** ("STRYDEX — AI-Powered Exoskeletons for Rehabilitation"), and the description is the same everywhere. |
| S2 | 🟠 | **No `og:image`**, so links shared on WhatsApp, LinkedIn or X show no preview image. That matters a lot for investor and clinic outreach. |
| S3 | 🟡 | Pure client-side render: the HTML is a 2.5KB shell, so crawlers and link previews get nothing. Pre-rendering or SSG would fix this. |
| S4 | 🟡 | Images aren't lazy-loaded. The hero image is 2752px wide (147KB, fine) and the product image is 268KB, but nothing uses `loading="lazy"` or a responsive `srcset`. |
| S5 | 🟡 | Decorative images have empty alt text (good), but the logo icon's alt text is "Icon". |
| A1 | 🟡 | Entrance animations should respect `prefers-reduced-motion`. That matters for this audience specifically, since people with brain injuries can be motion-sensitive. |

**Positives worth keeping:** total homepage weight is about 705KB across 13 requests (lean). Images are WebP. There are `robots.txt` and `sitemap.xml`. Brand colors and photography are strong. `/news` and `/subscriptions` have real, useful content.

---

## 2. Redesign direction: "Engineered Motion"

**The feeling:** a visitor should feel what it's like to take a first step again. The site should move like the product does: precise, smooth and assisted. The dark canvas plus teal stays (it's the brand). We add **depth, motion tied to scroll, and the robot as the hero**.

### 2.1 Design system cleanup (built on the design.md)

| Area | Keep | Change |
|---|---|---|
| **Color** | Canvas `#292C2F`, Primary `#14B8A6`, accents `#2DD4BF`, `#0F766E` | Add one deeper layer, `#1E2124`, for section rhythm. Make the header **dark glass** (`rgba(41,44,47,0.7)` + `backdrop-filter: blur`) instead of near-white, so the whole site is one dark theme. Teal text on dark goes to `#2DD4BF` for AA contrast. |
| **Type** | Poppins for display, DM Sans for UI and captions | **Drop Lato, Inter and ProstoOne, going from 6 families to 2.** Poppins handles headings and DM Sans handles everything else. Add a mono font (e.g. JetBrains Mono) *only* for spec numbers and data, to give a "precision engineering" feel. |
| **Shape** | Sharp corners on surfaces and big buttons, pills for small chips | Write the rule down and apply it everywhere: **0px** for surfaces and images, **2px** for buttons, **pill** for chips and tags only. Drop the asymmetric radius. |
| **Depth** | Teal-tinted single shadow | Add a subtle **teal glow** (`0 0 40px rgba(20,184,166,.15)`) on hover for cards and CTAs. That's the one "wow" effect, used consistently. |
| **Motion** | — | One easing curve (`cubic-bezier(.2,.8,.2,1)`), 200–600ms. **Content is visible by default** and animation only enhances it, so nothing is ever blank. Full `prefers-reduced-motion` support. |

### 2.2 New sitemap

```
Home
├── Product (STRYDER-R)        ← was "Technology" (placeholder)
├── Conditions                 ← new; one section per condition
│     SCI · Stroke · Brain Injury · MS · Ortho/Sports
├── For Clinics                ← was "Subscriptions"
├── Our Story                  ← was "About" (placeholder), plus the founder story from /news
├── News
├── Investors                  ← was "Investments"; kept out of the main nav, linked in the footer
├── Contact                    ← a short form, separate from booking
└── Book a Trial (CTA button)  ← a multi-step form
Legal: Privacy · Terms · Cookies (must exist before launch)
```

**Main nav (5 items + CTA):** Product · Conditions · For Clinics · Our Story · News · **[Book a Trial]**

### 2.3 Homepage, section by section

1. **Hero: "Where Possible Begins".** Keep the headline. Use a full-bleed short **looping video** (or a slow Ken Burns pan) of a patient walking in the STRYDER-R, with the existing teal gradient overlay and the dot grid drifting gently. Two CTAs: **Book a Free Trial** (primary) and **See how it works ↓** (ghost). Text is visible at first paint.
2. **Proof strip.** A thin bar: "Built at NUST · Pilots in Pakistan & UK · [Partner logos]". It earns trust right away.
3. **The product: an interactive STRYDER-R.** This is the centerpiece. A sticky product image sits on the left while the right column scrolls through 4 "hotspots": **AI gait engine → hip and knee actuators → adaptive support → therapist dashboard**. Each step lights up that part of the robot with a teal pulse. (Upgrade path: a 3D model viewer with `<model-viewer>` if a .glb file exists.)
4. **"How a session works."** A 3-step horizontal timeline: Assess → Walk with assistance → Track progress. An animated line draws across as you scroll.
5. **Conditions.** Five real cards, each with an icon, a one-line benefit, and "Learn more" leading to its own section. No more fake accordions.
6. **Impact numbers.** Counters that **start at their real value**, with an animated sweep of a gauge arc instead of counting up from 0. Each one gets a footnote with its source. If there's no source, cut the number.
7. **Founder story.** A big quote from Hadi about his grandfather, with a photo and a link to the full journey. This is the emotional anchor.
8. **Split CTA band:** three tiles, "I'm a patient / family → Book a trial", "I run a clinic → Partnership plans", "I'm an investor → Investor deck". This routes the three audiences.
9. **Footer.** A dark glass footer with real social links (or no icons at all), aligned copy (rehabilitation only), and newsletter signup.

### 2.4 The "fascinating" moments (kept deliberately few)

- **Gait-cycle line:** a thin teal SVG line that traces a walking gait curve as you scroll the page, a quiet signature that ties the whole page together.
- **Hotspot product tour** (section 3 above).
- **Cursor-aware glow** on cards (desktop only, off for reduced motion).
- **Before/after slider** on a condition page, showing a gait pattern with and without assistance, if data exists.

Everything else stays calm. A medical audience needs confidence, not a fireworks show.

### 2.5 Fixes that ship regardless of design

- [ ] Write a real Privacy Policy, Terms and Cookies page, **before** collecting any more health data
- [ ] Remove or hide every "Under Development" page from the nav and footer until it has content
- [ ] Fix the investment math (one goal, one percentage computed from real data)
- [ ] Source or remove every stat, and make the meta description match the page
- [ ] A unique `<title>`, description and **og:image** for every page
- [ ] A real 404 page, plus pre-rendering for SEO
- [ ] Remove the dead `#` social links or point them at real profiles
- [ ] Split Contact from Book a Trial, and break the trial form into 3 steps
- [ ] Use `loading="lazy"` and `srcset` on images, and `prefers-reduced-motion` support

---

## 3. Decisions I need from you before building

1. **Scope:** a homepage redesign only first, or the full site (Home, Product, Conditions, For Clinics, Our Story, Contact, Book a Trial)?
2. **Tech:** a static HTML/CSS/JS prototype (fastest, easy to preview), or React + Vite to match the live site's stack?
3. **Header:** OK to switch the header from near-white to **dark glass** so the theme is consistent?
4. **Fonts:** OK to go from 6 families to 2 (Poppins + DM Sans)?
5. **Content:** do you have real sources for the +50%, -83% and 3x stats, partner or clinic logos, team photos, and a product video or 3D model? If not, I'll use clearly marked placeholders.
6. **Investors page:** keep it public, or move it behind "Request investor deck"?
