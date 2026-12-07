# Open Questions & Placeholders

Everything the site needs from the client. In the mockup, each one is marked with a yellow dashed **`.ph`** tag. When one is answered, move it to **Answered** with the answer and the date.

## Blocking the build
| # | Question | Where it's used |
|---|---|---|
| Q3 | Who writes the Privacy Policy, Terms and Cookies text? These must exist before launch because the trial form collects health data. | /privacy, /terms, /cookies |
| Q19 | Partnership details for clinics: how session revenue is split (fee model), install timeline, floor space needed, length of staff training, whether maintenance and software updates are included, and whether a demo is offered. | For Clinics page |
| Q20 | Is STRYDER-R certified for clinical use (e.g. DRAP, UKCA, CE)? If not yet, what's the status? | For Clinics FAQ |
| Q22 | Where should trial bookings and clinic enquiries go (an inbox, a CRM, a form service like Formspree)? Right now both forms only show a thank-you and send nothing. Because the trial form collects health data, this links to Q3. | /trial, /clinics |
| Q21 | Address of the STRYDEX clinic for in-person trials, and which countries/cities you serve. | Book a Trial, For Clinics |

## Content needed
| # | Question | Where it's used |
|---|---|---|
| Q4 | Sources for **+50% walking assistance, −83% cost, 3× steps**, and for the **75%** in the meta description. Unsourced numbers get cut. | Impact section, meta description |
| Q5 | Partner, clinic, hospital and accelerator **logos** (with permission to use them) | Proof strip |
| Q6 | STRYDER-R **specs**: sensor rate, latency, hip and knee torque, range of motion, assist levels, weight, battery, metrics tracked | Product tour spec rows |
| Q7 | **Founder photo** (ideally with an early prototype), and approval of the quote wording | Founder story |
| Q8 | **Sessions per patient per month** (the calculator assumes 8) | Revenue calculator |
| Q9 | **Partnership fee model**: what the clinic pays STRYDEX | Revenue calculator note |
| Q10 | What is the unnamed "**sister platform** optimized for neuro-rehabilitation"? Is it a separate product? | Product section, sitemap |
| Q11 | Correct **investment figures** (the live site shows $0 raised next to 3.8% funded, and a $520K goal next to $500K milestones). Keep the Investors page public, or put it behind "Request deck"? | /investors |
| Q12 | Real **social media** profile links (the live site's icons all point to `#`) | Footer |
| Q13 | 3D model (.glb), product renders, or a consented patient video, for future "wow" upgrades | Hero, product tour |
| Q14 | Do the "Pilots in Pakistan & UK" and "Now booking free trials" claims hold true today? | Hero chip, proof strip |
| Q15 | OK to copy the 3 brand images (logo, hero photo, exoskeleton cut-out) from strydex.tech into `web/public/`? Today they're loaded from the live site. | Whole site |
| Q16 | Which tool should the newsletter form send to (Mailchimp, Brevo, a sheet…)? It only shows a thank-you message right now. | Footer |
| Q18 | Where on STRYDER-R does the AI/control unit actually sit? The AI_CORE marker is on the belt for now, which is a guess. | Product tour, menu |

## Answered
| # | Question | Answer | Date |
|---|---|---|---|
| Q1 | Approve the homepage design? | Yes: "start creating website" | 2026-12-08 |
| Q2 | Production tech? | Next.js | 2026-12-08 |
| Q17 | Hosting? | Vercel ("create a vercel file so i will deploy it later"). Config in `web/vercel.json`, Root Directory = `web` | 2026-12-08 |
