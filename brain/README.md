# 🧠 Brain: the project's single source of truth

**Read this folder before doing any work on the STRYDEX redesign.** If something here disagrees with the code, the brain wins until someone updates it on purpose.

## Files

| File | What's in it | Update when |
|---|---|---|
| [01-project-brief.md](01-project-brief.md) | Client, goals, audiences, scope, constraints | Scope or goals change |
| [02-design-system.md](02-design-system.md) | **The approved design rules**: colours, fonts, spacing, shapes, motion, components | Any visual rule changes |
| [03-audit-and-proposal.md](03-audit-and-proposal.md) | Audit of the live site (≈35 issues) + the "Engineered Motion" redesign proposal | Rarely (it's a snapshot from 2026-12-04) |
| [04-sitemap-and-content.md](04-sitemap-and-content.md) | Page list, homepage section order, real content and facts taken from the live site | Pages or copy change |
| [05-decisions.md](05-decisions.md) | Log of every decision: what, when, who, and its status (approved / pending) | **Every time** a decision is made |
| [06-open-questions.md](06-open-questions.md) | Placeholders and questions waiting on the client | When something is asked or answered |
| [07-progress.md](07-progress.md) | What's done, in progress and next | End of every work session |
| [reference/strydex-design-extracted.md](reference/strydex-design-extracted.md) | Original design.md extracted from strydex.tech (raw input, **not** the approved rules) | Never (it's a source record) |

## Other places

- **Static mockups:** [`design/index.html`](../design/index.html) (homepage), [`design/navbar.html`](../design/navbar.html), [`design/trial.html`](../design/trial.html), [`design/clinics.html`](../design/clinics.html). Preview it with `python -m http.server 5173 --directory design`, or use the `design-mockup` launch config.
- **Live site:** https://www.strydex.tech/

## Working rules

1. **Approval first.** Every new page or feature gets a static design for the client to approve before it's built (see [05-decisions.md](05-decisions.md)).
2. **No invented facts.** Any stat, spec, logo or quote we don't have a source for is marked as a placeholder (a yellow dashed `.ph` tag in the mockup) and listed in [06-open-questions.md](06-open-questions.md).
3. **Log decisions.** If it's not in [05-decisions.md](05-decisions.md), it wasn't decided.
4. **Accessibility is not optional.** Respect `prefers-reduced-motion`, keep AA contrast, and make tap targets at least 32px. Many visitors have neurological conditions.
