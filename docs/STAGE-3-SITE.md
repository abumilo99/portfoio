# Stage 3 — Site pages

Status: complete, committed on `rebuild/ultra-premium`. Not pushed, not deployed.
Branch: `rebuild/ultra-premium`

## What is built

| Route | File | Notes |
| --- | --- | --- |
| `/` | `app/(site)/page.tsx` | Home: hero, intro, services, principles, client fit, work, approach, security panel, enquiry |
| `/services` | `app/(site)/services/page.tsx` | Three-service overview with combined-engagement panel |
| `/services/design` | `app/(site)/services/[slug]/page.tsx` | Problem, inclusions, stages, boundaries, CTAs |
| `/services/maintenance` | same | |
| `/services/security` | same | |
| `/work` | `app/(site)/work/page.tsx` | Real work only, with status |
| `/work/adesola` | `app/(site)/work/[slug]/page.tsx` | Context, scope, live link |
| `/work/people-trust` | same | |
| `/work/olokun` | same | No link; "Site no longer online" |
| `/approach` | `app/(site)/approach/page.tsx` | Six stages with outputs, working relationship, quote panel |
| `/about` | `app/(site)/about/page.tsx` | Practice, why one person, honest limits, principles |
| `/contact` | `app/(site)/contact/page.tsx` | Direct routes + enquiry form + what happens next |
| `/privacy` | `app/(site)/privacy/page.tsx` | Plain-language notice; legal entity pending |
| `/terms` | `app/(site)/terms/page.tsx` | Engagement terms; governing law Nigeria |
| `not-found` | `app/not-found.tsx` | Minimal 404 |

The site now lives in a route group, `app/(site)`, so header and footer are
mounted once in `app/(site)/layout.tsx`. `/design` stays outside the group and
remains `noindex`.

## Shared pieces added

| Piece | File |
| --- | --- |
| Interior page header | `components/sections/page-hero.tsx` |
| Closing call to action | `components/sections/closing-cta.tsx` |
| Legal page layout | `components/sections/legal-body.tsx` |
| Navigation and service link data | `lib/content/site.ts` |
| Service detail content | `lib/content/services.ts` |
| Real project records | `lib/content/work.ts` |
| About / approach content | `lib/content/about.ts` |
| Inverted accent token | `--accent-invert` in `app/globals.css` |

The header is route-aware: `aria-current="page"` follows the active section,
the mobile overlay closes on navigation, and the primary CTA routes to
`/contact`.

## Honesty guardrails applied

- No invented clients, testimonials, certifications, years of experience,
  metrics or outcomes anywhere in the new pages.
- Case studies contain only facts visible on the live site or supplied by the
  client. Each states it plainly: "Scope reflects what is publicly visible.
  Detailed project outcomes are shared on request."
- Olokun carries no link and says the site is no longer online.
- Service copy states no prices and no delivery durations, because both are
  quoted per scope. This is flagged as an open decision.
- The security page repeats that no site can be guaranteed completely secure
  and that testing happens only with written authorisation.
- The privacy notice says the enquiry form is not yet connected to a delivery
  service, and lists Resend as the intended processor.

## Legal pages

Both pages are written to describe the actual build, but two items must be
completed before launch:

1. Business registration name and registered address (`/privacy` §1, `/terms`
   §10). The current copy says they will be published once confirmed.
2. A final review of the Nigeria Data Protection Act 2023 basis and the
   twelve-month enquiry retention statement. The client should confirm or
   amend both.

Do not publish these pages as final until those points are signed off.

## QA and measured results

`node scripts/shoot-pages.mjs` captures every route at 1440×1000 and 390×844,
in `fullPage` mode, after forcing reveal elements visible.

| Check | Result |
| --- | --- |
| Routes returning 200 | 13 of 13 |
| One `h1` per page | 13 of 13 |
| Unlabelled inputs | 0 |
| Horizontal overflow at 390px | 0px on all routes |
| Broken images | 0 |
| Console errors / 4xx–5xx | 0 |
| Mobile menu: scroll lock, Escape, route close | Pass |
| Header CTA target | `/contact` |
| Reduced-motion content visibility | Pass (`opacity: 1`, no transform) |
| Light mode theme applied before paint | Pass on all routes |

First-load JS after the reveal rewrite:

| Route | Before | After |
| --- | --- | --- |
| `/` | 168 kB | **120 kB** |
| `/services`, `/about`, `/approach` | — | 114 kB |
| `/work`, `/work/[slug]` | — | 119 kB |
| `/contact` | — | 115 kB |

The 168 kB figure included Framer Motion, which was used by one component.
`Reveal` is now a small IntersectionObserver plus CSS transition, so the
dependency was removed entirely. The home route now meets the Stage 6 target
of <120 kB.

## Accessibility fix found in QA

The previous `Reveal` left content at `opacity: 0` for users with
`prefers-reduced-motion: reduce`, because the animation hook did not return the
reduced state. The replacement:

- renders visible content under reduced motion via a CSS media query;
- keeps the same 16px / 0.7s editorial motion otherwise;
- still relies on the `<noscript>` fallback for JavaScript-disabled visitors;
- removes the Framer dependency and 48 kB from first load.

## Cross-links added from home

- Intro → `/about`
- Approach section → `/approach`
- Security panel → `/services/security`
- Selected work → `/work`
- Service cards → their detail routes

## Verification commands

```bash
cd ~/Documents/portfoio-main
npm run build && npm run start
node scripts/shoot-pages.mjs
THEME=light node scripts/shoot-pages.mjs
node scripts/verify-home.mjs
node scripts/shoot-home.mjs
```

Screenshots: `/tmp/opencode/pages/`, `/tmp/opencode/pages-light/`,
`/tmp/opencode/home/`.

## Still open (needs client input)

1. ~~Sanity account/project for Stage 4 content.~~ Replaced by the
   project-only admin at `/admin` — see `docs/STAGE-4-ADMIN.md`.
2. A working business mailbox — the domain currently has a null MX record
   (`0 abumilo.name.ng.`). The site currently uses a Gmail address.
3. Pricing floors, so service copy can be honest about starting points.
4. Real project facts (objective, contribution, stack, outcomes) to deepen the
   case studies.
5. Photography or approved art direction for non-work imagery.
6. Legal entity name and registered address.
7. ~~Decision on the Node 20/22 upgrade (local runtime is 18.19.1, EOL).~~
   Resolved: the machine now runs Node 24.23.0 and npm 11.21.3.
8. Confirmation of the privacy retention period.
