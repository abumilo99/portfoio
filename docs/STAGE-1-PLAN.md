# abumilo.name.ng — Ultra-Premium Rebuild
## Stage 1: Audit & Planning

**Prepared for:** Abubakar Taiye ("Abumilo")
**Branch:** `rebuild/ultra-premium` (live site on `main` untouched)
**Date:** 17 November 2026
**Status:** Awaiting decisions in §10 before code is written.

> **Update (Nov 2026):** The CMS decision changed after review. Sanity was
> installed, evaluated and removed. Copy stays in code; projects are edited
> through a small password-protected admin that writes to the repository. See
> `docs/STAGE-4-ADMIN.md`. The rest of this document remains the Stage 1
> record.

---

## 1. Audit of the existing site

Verified against production (`https://www.abumilo.name.ng`, Vercel, ETag `475a1f36…`) and the
`main` branch at `08ba000`.

### Retain
- Three **real, deployed** client projects: Olokun Psychiatric Centre (own domain),
  Adesola Dental Medical, People Trust Charity Donations. These are the strongest credibility
  assets you own — they become full case studies.
- Real contact channels (WhatsApp `+234 813 463 9968`, email on file).
- The service taxonomy (design/build, maintenance, security) — commercially correct.
- SEO groundwork already started: canonical, OG tags, JSON-LD, `robots.txt`.
- Domain `abumilo.name.ng`, already on Vercel with HTTPS.

### Improve
- Copy: ~12 spelling/grammar errors ("expericed", "pentration", "reglar maintence",
  "in progess", "audienc", lowercase "i"). Fatal for a designer selling craft.
- Project presentation: images only → structured case studies (objective, problem,
  contribution, stack, outcome).
- Performance: 1.2 MB project images, 1.0 MB hero, 11,684-line unminified CSS.
- Email consistency: site uses `taiyeabubakar11@`, git uses `taiyeabubakar22@`.

### Replace
- Bootstrap 4 "JohnDoe" template aesthetic and its leftover assets.
- "Available for freelance" / red "Hire Me" / floating WhatsApp-bubble framing.
- Published birthdate; template meta description; `2024` copyright.
- Duplicate hosting (GitHub Pages copy + Vercel) → one canonical origin.
- Dead code: 2 stray `</div>` + 1 `</section>`, missing `johndoe.js`, missing favicon,
  `sitemap.xml` referenced but absent.

### Verified defects (to be resolved by the rebuild, not patched)
| Defect | Impact |
|---|---|
| `assets/js/johndoe.js` 404 | smooth scroll, portfolio filter, map all dead |
| `favicon.ico`, `apple-touch-icon.png` 404 | no brand icon in tabs/bookmarks |
| `sitemap.xml` 404 | robots.txt points at nothing |
| 3 stray closing tags | invalid markup, layout risk |
| Google Maps key in plain HTML | exposure; unused since JS is dead |

---

## 2. Proposition & narrative

**Positioning:** *Private digital experiences for people and businesses that value excellence,
reliability and security.*

**Brand line:** Designed with intention. Built with precision. Maintained with care. Secured with purpose.

**Single-sentence pitch (hero support):** I design, build, maintain and protect websites for
founders, private individuals and established businesses that cannot afford to look ordinary —
or be careless with security.

**Differentiation axis:** *One accountable professional across the full lifecycle* — design →
build → maintain → assess. Most freelancers stop at launch; most agencies won't touch
maintenance or security for a single site. That is the wedge. No fabricated claims required.

**Tone:** confident, quiet, specific. No "passionate", no "dreams", no exclamation marks,
no "available for freelance".

---

## 3. Site architecture

```
/                          Home
/services                  Services overview
/services/design           Bespoke design & development
/services/maintenance      Maintenance & management
/services/security         Security & protection
/work                      Selected work (index)
/work/[slug]               Case study
/approach                  Process, confidentiality, communication
/about                     Professional story & direction
/contact                   Private enquiry
/privacy                   Privacy & data handling
/terms                     Terms of engagement
/studio                    Sanity Studio (noindex, auth-gated)
/api/enquiry               Form handler (POST only)
/sitemap.xml  /robots.txt  /.well-known/security.txt  /opengraph-image
```

**Why detail routes for each service:** three indexable, linkable, ad-targetable pages that each
carry one commercial promise and two CTAs — far higher intent than one long page.

**Navigation (desktop):** Wordmark · Services · Work · Approach · About · `Start a conversation`
(single filled button). Nothing else. Mobile: full-screen editorial overlay, staggered reveal.

**Footer:** wordmark, one-line positioning, service links, contact, `Privacy` · `Terms`,
`security.txt`, availability note ("Currently accepting 2 projects for Q1 2027" — only if true).

---

## 4. Project folder structure

```
.
├─ app/
│  ├─ (site)/
│  │  ├─ layout.tsx                 # fonts, header, footer, theme provider
│  │  ├─ page.tsx                   # home
│  │  ├─ services/page.tsx
│  │  ├─ services/[slug]/page.tsx
│  │  ├─ work/page.tsx
│  │  ├─ work/[slug]/page.tsx
│  │  ├─ approach/page.tsx
│  │  ├─ about/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ privacy/page.tsx
│  │  └─ terms/page.tsx
│  ├─ studio/[[...tool]]/page.tsx   # embedded Sanity Studio
│  ├─ api/enquiry/route.ts
│  ├─ sitemap.ts  robots.ts  opengraph-image.tsx
│  ├─ globals.css
│  └─ layout.tsx                    # html shell, theme script, metadata
├─ components/
│  ├─ layout/    Header, MobileMenu, Footer, ThemeToggle, SmoothScroll
│  ├─ sections/  Hero, ServiceTriptych, Principles, ClientFit, SelectedWork,
│  │             Approach, Philosophy, Testimonials, FinalEnquiry
│  ├─ ui/        Button, CTA pair, Eyebrow, SectionHeading, Reveal, Divider,
│  │             Field, Select, ImageFrame, Marquee, ProgressRule
│  └─ forms/     EnquiryForm, Honeypot, BudgetSelect
├─ lib/
│  ├─ sanity/    client.ts, queries.ts, image.ts
│  ├─ content/   fallback content (typed) used before CMS is live
│  ├─ seo/       metadata.ts, schema.ts (JSON-LD builders)
│  ├─ validation/enquiry.ts         # zod schemas
│  ├─ rate-limit.ts
│  ├─ env.ts                        # validated env (zod)
│  └─ whatsapp.ts                   # deep-link builders
├─ sanity/
│  ├─ schemaTypes/  project, service, testimonial, faq, siteSettings,
│  │                homepage, approachStep, clientCategory, legalPage
│  └─ structure.ts
├─ public/          fonts?, og/, work/ (optimised imagery), security.txt
├─ docs/            this plan, CMS guide, deployment guide, content checklist
├─ middleware.ts    # CSP nonce, security headers
├─ next.config.ts   tailwind.config.ts  tsconfig.json
└─ .env.example
```

---

## 5. CMS schemas (Sanity)

All copy that you might ever want to change lives in the CMS. Code holds structure only.

| Schema | Key fields |
|---|---|
| `siteSettings` | name, wordmark, tagline, email, whatsapp, availability note, social[], booking URL, default OG image, analytics ID |
| `homepage` | hero eyebrow/headline/sub/CTAs, intro, service order, principles[], philosophy blocks, final CTA |
| `service` | title, slug, headline, subhead, problem list, benefits[], deliverables[], engagement steps[], pricing note, CTA labels, order |
| `project` | title, slug, category, **`origin: client \| concept`**, confidentiality flag, objective, problem, contribution[], stack[], year, screenshots[] (with alt + caption), live URL, outcome text, featured |
| `testimonial` | quote, name, role, company, project ref, consent flag |
| `approachStep` | number, title, description, deliverables, typical duration |
| `clientCategory` | title, description, problems solved[], icon |
| `faq` | question, answer, category |
| `legalPage` | title, slug, portable text body |

**Honesty guardrails baked into the schema**
- `project.origin` is required and rendered as a visible label: `Client work` or `Concept`.
- `testimonial.consent` must be `true` for the quote to render; otherwise the section hides.
- `outcome` is plain text, no metrics field that invites invention.
- No "certifications" or "years of experience" fields exist, by design.

**Seed content**
1. Three **CONCEPT** projects — Executive/founder personal brand; Private wealth & family office;
   Luxury artist/public figure. Each labelled `Concept` in the UI.
2. Your three **real** projects as case studies, pending the details only you can supply (§10, Q6).
3. Placeholder testimonials **not published** — schema present, section hidden until genuine.

---

## 6. Visual direction — Quiet Luxury

### Tokens
```css
--ink:            #0B0B0C;   /* near-black, default surface      */
--ink-raised:     #121214;   /* cards, insets                   */
--ivory:          #F5F1E8;   /* primary text on dark            */
--ivory-muted:    #C9C3B6;   /* secondary text                  */
--champagne:      #B8975A;   /* accent, rules, hover            */
--champagne-dim:  #8E7442;   /* accent on light surfaces        */
--line:           rgba(245,241,232,0.14);
```
Light mode inverts surfaces to `--ivory` / `#FBFAF6` with `--ink` text; champagne darkens to
`--champagne-dim` for contrast. Toggle is a 2-state switch in the header, persisted to
`localStorage`, applied pre-paint via an inline theme script to avoid flash.

### Type
- **Display / editorial:** Cormorant Garamond (300/400 + italic). Hero clamp `clamp(2.75rem, 7vw, 6.5rem)`,
  line-height 0.98, letter-spacing `-0.02em`.
- **Body / UI:** Inter (300/400/500). Body 17–18px, line-height 1.65.
- **Labels:** Inter 11–12px, uppercase, `letter-spacing: 0.18em`, colour `--champagne`.
- Numerals for principles/steps: Cormorant at 3–4rem in champagne at 30% opacity.

### Layout
12-col grid, 1440 max width, gutters 24/48/80. Section rhythm `clamp(96px, 12vh, 180px)`.
Asymmetry: text columns 5/12 with images offset to 7/12; alternating alignment per section.
Hairline rules at 1px `--line`; never boxed cards with drop shadows. Image frames: 4:5 and 3:2,
`overflow:hidden`, slow 1.06 scale on hover over 1.2s.

### Motion
- Lenis smooth scroll, disabled under `prefers-reduced-motion`.
- Framer Motion: opacity 0→1 + translateY 16px, 700ms, cubic-bezier(0.16,1,0.3,1), stagger 80ms.
- One marquee maximum (a single statement line), paused on hover.
- Nothing bounces, nothing spins. No parallax on text.

### Component inventory
`Button` (solid champagne / hairline outline / text-with-rule), `CTAPair` (email + WhatsApp),
`Eyebrow`, `SectionHeading` (label + editorial headline + optional standfirst),
`Reveal`, `ImageFrame`, `ServiceCard`, `PrincipleRow`, `StepList`, `QuoteBlock`,
`EnquiryForm` (floating labels, inline errors), `Divider`, `ThemeToggle`.

---

## 7. Homepage wireframe

```
┌──────────────────────────────────────────────────────────────┐
│ WORDMARK            Services Work Approach About   [Talk →] │  fixed, 72px, hairline on scroll
├──────────────────────────────────────────────────────────────┤
│ 01 HERO                                          100vh       │
│    ── PRIVATE DIGITAL WORK ──                                │
│    Designed with intention.                                  │
│    Built with precision.                    (Cormorant,      │
│                                             left-weighted,   │
│                                             full-bleed ink)  │
│    Maintained with care. Secured with purpose.               │
│    [Request a private consultation]   ↓ scroll rule          │
├──────────────────────────────────────────────────────────────┤
│ 02 INTRODUCTION            5/12 text  ·  7/12 portrait       │
│    Short first-person statement, 3 sentences max,            │
│    no skill bars, no flags.                                  │
├──────────────────────────────────────────────────────────────┤
│ 03 SERVICES — three tall panels, asymmetric heights          │
│    I. Design & Build   II. Maintain   III. Secure            │
│    each: headline · one paragraph · 3 deliverables ·  [→]    │
├──────────────────────────────────────────────────────────────┤
│ 04 BEYOND THE WEBSITE. BEYOND THE CODE.   6 numbered rows    │
│    hairline separated, no icons, generous leading            │
├──────────────────────────────────────────────────────────────┤
│ 05 WHO I WORK WITH        two-column list, champagne labels  │
│    (explicitly framed as "suited to", not "past clients")    │
├──────────────────────────────────────────────────────────────┤
│ 06 SELECTED WORK          2-up editorial grid, 3:2 frames    │
│    Client work badge · title · category · year · [View]      │
├──────────────────────────────────────────────────────────────┤
│ 07 APPROACH               6 steps, sticky left title,        │
│                           steps scroll on right              │
├──────────────────────────────────────────────────────────────┤
│ 08 SECURITY & PERFORMANCE PHILOSOPHY                        │
│    quoted statement on ivory panel — single inversion block  │
├──────────────────────────────────────────────────────────────┤
│ 09 TESTIMONIALS           hidden until genuine consent       │
├──────────────────────────────────────────────────────────────┤
│ 10 FINAL ENQUIRY          full-bleed ink, single CTA,        │
│                           email + WhatsApp + private form    │
├──────────────────────────────────────────────────────────────┤
│ FOOTER                    wordmark · links · legal · sec.txt │
└──────────────────────────────────────────────────────────────┘
```

---

## 8. Conversion strategy

1. **One primary action above the fold** — "Request a private consultation". No competing buttons.
2. **Two-channel pair everywhere** — every service ends with an email link *and* a WhatsApp link,
   each pre-filled:

   | Service | WhatsApp `text` | Email `subject` |
   |---|---|---|
   | Design & Build | "Hello Abumilo, I'm interested in commissioning a bespoke website. I'd like to discuss my requirements and explore how we can work together." | "Bespoke website enquiry" |
   | Maintenance | "Hello Abumilo, I'm interested in professional website maintenance and management. I'd like to discuss my website and the support options available." | "Website maintenance enquiry" |
   | Security | "Hello Abumilo, I'm interested in an authorized website security assessment. I'd like to discuss the scope and requirements." | "Website security assessment enquiry" |

   Built in `lib/whatsapp.ts` and `lib/content/contact.ts` — one source of truth, env-overridable.
3. **Qualification, not friction** — six fields + budget band + preferred contact. Optional company
   field. No account, no captcha puzzle (honeypot + timing instead).
4. **Expectation setting** — "I reply within one business day" (only if you commit to it) and a
   three-step "what happens next" strip under the form.
5. **Discretion as a feature** — "NDA available on request" near the form, not buried in terms.
6. **No fake scarcity.** Availability line is CMS-driven and must be true.
7. **Measurement** — Vercel Analytics + a single `enquiry_submitted` event; no cookie banner
   required if analytics is cookieless.

---

## 9. Security, performance, SEO plan

**Headers (`middleware.ts`)**
`Content-Security-Policy`, `Strict-Transport-Security` (start at 6 months; preload only after
confidence), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`,
`Permissions-Policy` (deny camera/mic/geo), `X-Frame-Options: DENY`,
`Cross-Origin-Opener-Policy: same-origin`.

**CSP trade-off (needs your call, §10 Q4).** Next injects hydration scripts, so a strict
`nonce`-based CSP forces dynamic rendering on those routes. Option A: strict nonce CSP + edge
caching (`s-maxage`, `stale-while-revalidate`) — strongest headers, slightly more origin work.
Option B: static pages, CSP with hashes for known inline scripts, no `unsafe-inline` for
`script-src` but relaxed for `style-src`. I recommend **A** for the contact/API routes and **B**
for static marketing pages, allowing `api.sanity.io`, `cdn.sanity.io`, `fonts.gstatic.com`,
and `resend` server-side only.

**Forms** — `POST /api/enquiry`: zod validation server-side, length caps, email normalisation,
honeypot field + minimum-time check, IP rate limit (Upstash Redis, 5/hour), structured error
responses, no PII in logs, Resend delivery to you with `reply-to` set to the enquirer, plus a
plain-text copy. `.env` validated at boot via `lib/env.ts`.

**Sanity** — public dataset read-only token used **server-side only**; Studio login via Sanity
accounts; datasets: `production`. Private case studies (if ever needed) via a separate
`private` dataset, never bundled to the client.

**Performance** — `next/image` with AVIF/WebP, explicit dimensions, priority only on the hero;
`next/font` self-hosted with `display: swap`; Tailwind (no Bootstrap, no jQuery); target
< 120 KB JS on the home route; images re-shot at 1600/2400 px and compressed.

**SEO** — per-route `generateMetadata`, canonical to `https://www.abumilo.name.ng`, OG image
generated at build, `sitemap.ts` from CMS content, `robots.ts`, JSON-LD
(`ProfessionalService`, `Person`, `Service`, `BreadcrumbList`, `FAQPage`), semantic headings
(one `h1` per page), `/work/*` case studies as the primary ranking surface.

**Accessibility** — skip link, visible focus rings in champagne, 4.5:1 contrast minimum
(champagne on ink measured before shipping), `aria-label` on icon links, form errors announced
via `aria-live`, full keyboard path, `prefers-reduced-motion` honoured.

**Trust artifacts** — `/.well-known/security.txt` with a contact and expiry, real privacy policy
covering the enquiry data you collect, "NDA available" statement. **No** trust badges, no
"100% secure" language, no invented audit results, no Lighthouse number published until measured.

---

## 10. Decisions required before Stage 2

**Q1 — Sanity.** Do you have a Sanity account/project? If not I scaffold with a placeholder
project ID and typed fallback content, then wire it live once you create one (free tier is
sufficient). *Recommended: scaffold now, connect before deployment.*

**Q2 — Email delivery.** Resend needs a verified sending domain, which needs DNS access to
`abumilo.name.ng`. Options: (a) verify `abumilo.name.ng` in Resend now, (b) keep the existing
Formspree endpoint as an interim transport, (c) I build the route and you add keys at deploy.
*Recommended: (a) if you control DNS, else (c).*

**Q3 — Business email.** The domain currently publishes a **null MX** record, so
`hello@abumilo.name.ng` cannot receive mail. Do you want to set up a mailbox (Zoho Mail free,
Google Workspace, Fastmail) or keep `taiyeabubakar11@gmail.com` on the site for launch?
*Recommended: set up Zoho `studio@` or `hello@` before launch — a Gmail address undercuts the
positioning.*

**Q4 — CSP posture.** Strict nonce CSP + edge caching (best headers, dynamic routes) vs static
pages with hash-based CSP (best raw speed). *Recommended: hybrid — A on `/contact` and
`/api/*`, B on marketing pages.*

**Q5 — Pricing.** Show bands ("Investment from ₦—" / "$—") or "pricing on application"?
Premium practice is a floor, not a menu. *Recommended: a single "Projects from" band per
service, values supplied by you — I will not invent prices.*

**Q6 — Real project facts.** For Olokun, Adesola and People Trust I need, per project: objective,
what you actually built, stack, timeline (optional), and any outcome you can evidence. Without
these I will label outcomes as "not publicly disclosed" rather than invent them. Can you supply
notes, or should I interview you for ten minutes per project?

**Q7 — Photography.** Do you have a professional portrait and clean 1600px screenshots of the
three live sites? I can generate neutral placeholders, but premium positioning needs real
photography. *I will not fabricate imagery and pass it off as client work.*

**Q8 — Deployment shape.** Keep one repo and merge `rebuild/ultra-premium` into `main` when
approved (Vercel preview URLs in the meantime), or move to a new repo? Also: may I upgrade the
local Node runtime to 20/22 LTS (Node 18 is end-of-life)?

**Q9 — Legal identity.** Footer should read "Abumilo", "Abumilo Digital", or a registered
business name? This affects the privacy policy wording and the `ProfessionalService` schema.

**Q10 — Testimonials.** Confirm: no testimonials ship until you have written consent from a real
client. The section stays hidden.

---

## 11. Staging plan after approval

| Stage | Output | Gate |
|---|---|---|
| 2 | Design system: tokens, type scale, grid, 12 core components, light/dark | your visual sign-off |
| 3 | All pages built with typed fallback content, fully responsive | preview link |
| 4 | Sanity schemas, Studio at `/studio`, content migrated | Studio login test |
| 5 | Enquiry API + Resend, WhatsApp/email links, motion, nav | end-to-end enquiry test |
| 6 | Security headers, rate limit, a11y pass, Lighthouse run, SEO/JSON-LD | report of **measured** scores |
| 7 | Deploy, env vars, domain/DNS, docs (CMS guide, content replacement, checklists) | production switch |

**Nothing is pushed to `main` or to production without your explicit approval at each gate.**
