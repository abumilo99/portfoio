# Stage 2 — Design System

**Branch:** `rebuild/ultra-premium`
**Preview:** `npm run dev` → <http://localhost:3000/design>
**Production site:** untouched (`main` unchanged)

---

## What was built

Next.js 15 (App Router) · TypeScript strict · Tailwind 3.4 · Framer Motion · Lenis.
No Bootstrap, no jQuery, no template leftovers.

### Tokens (`app/globals.css`)

| Token | Dark (default) | Light | Contrast |
|---|---|---|---|
| `--surface` | `#0B0B0C` | `#F5F1E8` | — |
| `--surface-raised` | `#121214` | `#FBFAF6` | — |
| `--text` | `#F5F1E8` | `#0B0B0C` | 17.5:1 |
| `--text-muted` | `#C9C3B6` | `#4A4742` | 11.3:1 / 8.2:1 |
| `--text-faint` | `#8C887F` | `#6E6A62` | 5.6:1 / 5.3:1 |
| `--accent` | `#B8975A` | `#6F5A2E` | 7.1:1 / 5.8:1 |
| `--accent-hover` | `#D8BE8C` | `#57441F` | — |
| `--line` | ivory @ 14% | ink @ 14% | decorative |

Champagne on ivory fails body contrast (3.95:1), so light mode deepens the accent to
`#6F5A2E` (5.8:1). This is why the accent is a per-theme token rather than a constant.

### Type

- Display: **Cormorant Garamond** 300–600 + italic, via `next/font` (self-hosted, `display: swap`).
- Body: **Inter** 300–500.
- Scale: `display-xl` `clamp(3rem, 7vw, 6.5rem)` / 0.98 → `label` 11px at 0.18em tracking.
- Numerals use `lining-nums tabular-nums`; Cormorant's default old-style figures made `01`
  read as `OI`.

### Layout

12 columns, 1440px max, gutters 24/48/80. Section rhythm `clamp(96px, 12vh, 180px)`.
Editorial compositions use a 5/7 split. Hairline rules, no card shadows, no border radius.

### Components (`components/`)

| Component | Purpose |
|---|---|
| `ui/button` | solid / outline / text × sm / md / lg, arrow variant |
| `ui/cta-pair` | email + WhatsApp, pre-written per service |
| `ui/eyebrow` | small-caps label with optional rule |
| `ui/section-heading` | label + editorial title + standfirst |
| `ui/reveal` | the single scroll animation (16px, 700ms) |
| `ui/image-frame` | 4:5 / 3:2 / 1:1 / 16:9 with slow hover scale |
| `ui/service-card` | numeral, title, promise, deliverables, link |
| `ui/principle-row` | numbered hairline row |
| `ui/step-list` | numbered process list with durations |
| `ui/quote-block` | **renders nothing without `consent`** |
| `forms/field` | label + underline control + hint |
| `forms/enquiry-form` | 6 fields + budget band + honeypot (presentational) |
| `layout/theme-toggle` | dark/light, persisted, pre-paint script |
| `layout/smooth-scroll` | Lenis, disabled under reduced motion |
| `design/grid-overlay` | 12-column QA overlay (preview only) |

### Resilience

- Skip link, `lang="en"`, one `h1` per page, all fields labelled.
- `prefers-reduced-motion` kills animation and Lenis.
- `<noscript>` forces reveals visible, so content never disappears without JS.
- Focus rings in accent at 4px offset.
- Monogram favicon at `app/icon.svg` (closes the old 404).

---

## Verification (measured, not claimed)

```
npm run build    ✓ compiled, 5 static routes
npx tsc --noEmit ✓ no errors
/design          163 kB first load (framer + form); home 103 kB shared
```

Browser smoke test (`node scripts/verify.mjs`), Chrome 151:

```json
{
  "afterClick":  { "classes": "... light", "stored": "light" },
  "afterReload": { "classes": "... light", "buttonLabel": "Light" },
  "audit": {
    "lang": "en", "h1Count": 1, "skipLink": true,
    "unlabeledFields": 0, "externalLinksWithoutRel": 0,
    "robots": "noindex, nofollow", "iconLinks": ["/icon.svg?ef5b4b11f4f9e54b"]
  },
  "errors": []
}
```

Screenshots: `/tmp/opencode/shots/` — dark/light, desktop/mobile, components,
enquiry form, full page.

---

## Deliberately not done yet

- Real copy and page assembly (Stage 3).
- Form delivery, validation, rate limiting (Stage 5).
- CSP / HSTS headers beyond the baseline set (Stage 6).
- Any claim of Lighthouse scores — measured in Stage 6.
- Testimonials — component exists, section stays hidden until consent is real.

## Open decisions (from Stage 1)

1. Sanity account or scaffold-first.
2. Business mailbox — domain currently publishes a **null MX** record.
3. Pricing: "from" bands or on application. Budget bands in the form are placeholders.
4. Real project facts, photography, legal entity name.
5. Node 20/22 upgrade (current runtime 18.19).
