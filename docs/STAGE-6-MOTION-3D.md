# Motion, 3D hero and About portraits (Stage 6)

Status: implemented and verified locally on the `rebuild/ultra-premium` branch,
not yet pushed or deployed. The production build passes, the motion QA run
passes 61/61 checks, and the About page was checked in dark and light themes at
desktop, tablet and mobile widths.

## What changed

### Site-wide motion system

All motion is transform/opacity based, uses one easing family
(`cubic-bezier(0.16, 1, 0.3, 1)`) and never controls whether content exists.

- `components/ui/reveal.tsx`: scroll reveal with IntersectionObserver and
  `data-shown`. Entrance variants: `up` (default), `fade`, `left`, `right`,
  `scale`. Supports optional delay and stagger.
- `components/ui/mask-reveal.tsx`: headings rise from behind their own
  baseline. The outer wrapper clips the inner element without changing layout
  height.
- `components/ui/parallax.tsx`: subtle vertical drift for images inside an
  overflow-hidden frame (`--parallax-y`). Runs only while the element is on
  screen and is skipped for reduced motion.
- `components/ui/marquee.tsx`: slow editorial ticker between the hero and the
  introduction. It is `aria-hidden` because every phrase also appears
  elsewhere on the page, and it pauses on hover.
- `components/layout/scroll-progress.tsx`: two-pixel champagne reading
  progress hairline driven by a single rAF per scroll burst.
- Header (`components/layout/site-header.tsx`): hides on scroll down, returns
  on scroll up or near the top, and gains a blurred surface once scrolled.
- Mobile menu: staggered item entrances, body scroll lock while open, Escape
  closes it. The panel is rendered next to the header (not inside it) so the
  header's transform and backdrop filter cannot become its containing block.
- Theme toggle: colours cross-fade through a short `theme-switching` class
  instead of snapping.
- Micro-interactions: button sheen, link-arrow nudge, service and principle
  card top hairline with title colour shift, image hover zoom, step-list
  stagger and self-drawing eyebrow rules.

Accessibility and resilience:

- `@media (prefers-reduced-motion: reduce)` disables reveals, masks, the
  marquee, the scroll cue, the scroll-progress bar, the mobile menu items and
  menu panel entrance. The 3D scene is rendered once in a static pose.
- A `<noscript>` style block in `app/layout.tsx` forces reveals, masks and
  hero lines to their visible, untransformed state without JavaScript.
- No horizontal overflow is introduced at 390, 768 or 1440 widths.

### 3D hero

- Raw `three` (`three@0.187.0`) with `RoomEnvironment` PMREM lighting, no
  React Three Fiber wrapper.
- Sculpture "The Meridian": a polished champagne sphere inside slowly turning
  armillary rings, a double rail, bead satellites, a graduated bead ring and
  drifting dust particles.
- `components/hero/hero-visual.tsx` loads the scene after the page is idle
  (falling back to a 120ms timeout when `requestIdleCallback` is unavailable).
  It skips the scene on Save-Data or 2g/2g-like connections.
- `components/hero/hero-scene.tsx` handles layout, palette, pointer parallax,
  off-screen and hidden-tab pausing, context loss and cleanup. Light and dark
  palettes follow the `light` class on `<html>`.
- A CSS armillary fallback is shown while the scene loads, when Save-Data is
  on, and when WebGL is unavailable or the context is lost. The canvas fades in
  over it only after the first rendered frame.
- Layout: desktop positions the sculpture at 78% x / 36% y of the visible
  field, scaled from the visible height (`visibleHeight * 0.09`); mobile
  centres it above the headline in a `34svh` stage (minimum `15rem`). The
  desktop hero keeps the orb clear of the headline.
- The animation clock is seeded from the first rAF timestamp and delta is
  clamped to `[0, 0.05]`. This fixes rAF timestamps that can precede
  `performance.now()` on the first frame, which previously produced a negative
  elapsed time and an oversized sculpture.

### About page portraits

The About page places the two portraits in separate editorial moments
(`app/(site)/about/page.tsx`):

- **02, portrait:** inside the page hero, to the right of "One person,
  accountable for the whole surface." `PageHero` now accepts an optional
  `aside` prop that renders beside the label, heading and standfirst, with the
  meta facts under the text column.
- **01, at work:** beside the Introduction closing call to action ("If this
  sounds like the right kind of working relationship."). `ClosingCta` now
  accepts an optional `aside` prop; other pages that use it are unchanged.

| Source | Destination | Notes |
|---|---|---|
| `~/Downloads/IMG_7016.jpg` | `public/images/abubakar-at-work.jpg` | 4:5 crop, 1400 x 1750, warm muted grade, EXIF/GPS stripped |
| `~/Documents/uopeople/9372750_n.jpg` | `public/images/abubakar-portrait.jpg` | 4:5 crop, 960 x 1200, warm grade, metadata stripped |

- Both images sit inside the existing `ImageFrame` component, so they inherit
  the reveal, subtle parallax, hover zoom and caption typography.
- Portrait 02 is right-aligned at up to 21rem wide on desktop and 68% wide on
  phones, so it fits inside the hero.
- From 1024px up the at-work photo 01 sits to the right of the Introduction
  copy, up to 21rem wide, vertically centred against the text and buttons.
  Below 1024px it follows the copy, centred at up to 22rem wide.
- No separate portraits section sits before "The practice".
- Captions read "01 · At work" and "02 · Abubakar Taiye". The portrait
  backdrop includes event partner logos; captions and alt text do not claim
  any affiliation with them.

### Copy and positioning

- Abumilo is described as a "web developer" throughout; the earlier
  "front-end developer" phrasing has been removed.
- Em dashes have been removed from user-facing copy, metadata, labels, alt
  text, admin strings, chat prompt/fallback messages and email content. They
  are replaced with commas, colons, full stops, `|` or `·` as appropriate.
  En dashes remain only in budget range labels (`$1,000 – $2,500`).
- Metadata title separators now use `|` (`Abumilo | ...`, `%s | Abumilo`).
- Project title in `data/projects.json` uses `SÀLÀ ESSENCE · Hair Care,
  Perfume & Skincare`.

### Tooling fix

`lib/utils.ts` now builds `cn` with `extendTailwindMerge`, registering the
custom `fontSize` scale from `tailwind.config.ts` (`text-h2`, `text-display`,
etc.). Previously `tailwind-merge` treated those classes as text colours and
stripped them whenever they were merged with `text-foreground` or similar.

## QA

- `npx tsc --noEmit` and `npm run build` pass.
- `scripts/_tmp-qa.mjs` (temporary, run headful under Xvfb) passed 61/61
  checks: WebGL hero ready, light/dark hero, reveal and mask coverage, image
  loading, header hide/return, service card hover, theme round-trip, reduced
  motion, no-JavaScript fallback, WebGL failure fallback, Save-Data fallback,
  mobile hero fit, mobile menu (panel height, clickable links, stagger, scroll
  lock, Escape, navigation, theme toggle) and no horizontal overflow on the
  mobile routes.
- About portraits were checked in dark and light themes at 1440, 1024, 768 and
  390 widths: portrait 02 sits to the right of the headline at desktop and
  laptop widths, the at-work photo sits beside the Introduction copy at those
  widths and below it on smaller screens, both load and reveal, captions do
  not overflow and the page has no horizontal overflow.
- Important test-harness note: when driving headed Chrome under Xvfb, launch
  with `env -u WAYLAND_DISPLAY DISPLAY= xvfb-run -a ...` and pass
  `--ozone-platform=x11`, otherwise real host pointer/touch events can reach
  the test browser and scroll the page.
- `scripts/test-chat.mjs` now waits for `domcontentloaded` instead of
  `networkidle2`. Once the home page creates a WebGL context, Chrome stops
  reporting network idle, so the old wait timed out even though every request
  had finished.

## Still open

- Live Upstash storage and Resend alert paths need keys and a verified sender.
- Rotate the Gemini key that was shared during development before deploying.
- Production admin needs a fine-grained GitHub token with `contents: write`
  plus `GITHUB_REPO` and `GITHUB_BRANCH`.
- Push to `main` and deployment await explicit approval.
- Decisions still needed from the owner: pricing floors, working mailbox,
  legal entity/address, 30-day chat retention wording and deeper project
  facts.
