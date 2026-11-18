# Stage 3 — Home page (work in progress)

Status: built and under final visual QA. Not pushed; not deployed.
Branch: `rebuild/ultra-premium`

## What is built

| Piece | File |
| --- | --- |
| Header, desktop nav, mobile overlay | `components/layout/site-header.tsx` |
| Footer | `components/layout/site-footer.tsx` |
| Hero | `components/sections/hero.tsx` |
| About / introduction | `components/sections/intro.tsx` |
| Services | `components/sections/services-section.tsx` |
| Principles | `components/sections/principles-section.tsx` |
| Who this is for | `components/sections/clients-section.tsx` |
| Selected work | `components/sections/work-section.tsx` |
| Approach | `components/sections/approach-section.tsx` |
| Security & performance (inverted panel) | `components/sections/philosophy-section.tsx` |
| Enquiry | `components/sections/enquiry-section.tsx` |
| Page composition | `app/page.tsx` |
| Content | `lib/content/home.ts`, `lib/content/contact.ts` |
| Work cards | `components/ui/work-card.tsx` |

Sections rendered in order: Hero → Intro → Services → Principles → Who this is
for → Selected work → Approach → Security & performance → Enquiry.

Testimonials are deliberately absent. `QuoteBlock` returns `null` without
recorded consent, and no genuine consented quote exists yet.

## Honesty guardrails applied

- Only the three real engagements appear under Selected work. No concepts, no
  invented clients, no invented metrics.
- Olokun Psychiatric Centre is shown with no link and the note "Site no longer
  online" (its domain returns NXDOMAIN).
- Who this is for is explicitly framed as a statement of intent, not a client
  list.
- The security copy states that no site can be guaranteed completely secure.
- The enquiry form is presentational only and says so in its live-region
  message; nothing is silently "sent".

## Work images

`public/work/adesola.jpg` and `public/work/people-trust.jpg` are live captures
of the client sites (1600×1067, 3:2). `public/work/olokun.jpg` is cropped from
the legacy `assets/imgs/project1.jpg` because the live site is gone.

Capture script: `scripts/capture-work.mjs`.

## QA tooling

| Script | Purpose |
| --- | --- |
| `scripts/shoot-home.mjs` | Screenshots of each section, dark theme, desktop + mobile, plus a DOM audit |
| `scripts/shoot-light.mjs` | Same page in light mode via `localStorage.theme` |
| `scripts/verify-home.mjs` | Mobile menu: scroll lock, Escape, anchor navigation, console/4xx errors |
| `scripts/verify.mjs`, `scripts/screenshots.mjs` | Stage 2 design-system checks |

## Verified so far

- `npx tsc --noEmit` clean.
- Production build succeeds; home route is statically prerendered.
- One `h1` on the page.
- 0 unlabelled form fields, 0 links without accessible text.
- 0 console errors and 0 HTTP 4xx/5xx responses on load.
- Mobile menu: body scroll locked while open, Escape closes, anchor link closes
  the overlay and lands with a 96px offset under the fixed header.
- Theme toggle persists to `localStorage` and survives navigation.
- First-load JS for `/` is 168 kB (framer-motion included). Target for Stage 6
  is <120 kB.

## Fixes made during QA

- Added a real inverted-panel token set (`--invert-bg`, `--on-invert`,
  `--invert-line`) so the philosophy panel flips correctly in both themes.
- Switched numerals to lining/tabular figures — Cormorant's old-style figures
  made `01` read as `OI`.
- First work card spans two columns at `2:1`; the remaining two sit at `3:2`.
  The "Client work" label moved below the image so it never covers the
  screenshot.
- Hero eyebrow now wraps as two deliberate items with a rule instead of
  breaking mid-phrase on narrow screens.
- Hero CTA is full-width and slightly tighter on mobile, so it no longer runs
  past the viewport edge.
- Light mode accent is `#6F5A2E` (5.8:1 on ivory). Champagne on ivory is only
  3.95:1 and fails for body-size text.

## Resuming

```bash
cd ~/Documents/portfoio-main
npm run dev          # or: npm run build && npm run start
node scripts/shoot-home.mjs
node scripts/shoot-light.mjs
node scripts/verify-home.mjs
```

Screenshots land in `/tmp/opencode/home/` and `/tmp/opencode/home-light/`.

## Still open (needs client input)

1. Sanity account/project for Stage 4 content.
2. A working business mailbox — the domain currently has a null MX record
   (`0 abumilo.name.ng.`), so `hello@abumilo.name.ng` cannot receive mail.
3. Pricing floors, so service copy can be honest about starting points.
4. Real project facts for each engagement (objective, contribution, stack,
   outcomes) to replace the current minimal cards.
5. Photography or approved art direction for non-work imagery.
6. Legal entity name and registered address for the footer/privacy pages.
7. Decision on Node 20/22 upgrade (local runtime is 18.19.1, which is EOL).
