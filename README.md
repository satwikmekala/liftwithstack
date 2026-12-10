# liftwithstack.com

Stack's marketing site: one page, built with the Next.js App Router on vinext and
deployed as a Cloudflare Worker (unchanged hosting setup).

## Run locally

Node.js 22.13 or newer:

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npx tsc --noEmit
npm test        # production build, then a rendered-HTML smoke test
```

The smoke test also fails if a banned term from the content style sheet (split,
program, session, sealed, volume, lbs, exclamation marks…) reaches the page.

## How the page is built

Website 2.0 tells one story in seven chapters. Working documents (audit, availability matrix, creative direction,
QA report, release checklist) are in `docs/website-2.0/`.

| # | Chapter | Components | Source of truth in the app |
| --- | --- | --- | --- |
| 01 | The promise | `sections/Hero.tsx`, `HeroPhone.tsx`, `stack/HeroStack.tsx` | `features/build/model.ts`, `app/(tabs)/index.tsx` |
| 02 | Make it yours | `sections/Plan.tsx`, `RoutineImportDemo.tsx`, `lib/plan.ts` | `features/stacked-plan`, `features/explore/catalog.ts`, `app/paste-routine.tsx` |
| 03 | Experience the lift | `sections/Lift.tsx`, `Story.tsx`, `components/phone/*` | `app/workout.tsx`, `components/ActiveSetCard.tsx`, the Live Activity layout, `features/build/CastingScreen.tsx` |
| 04 | Every workout stacks up | `stack/StackFinale.tsx`, `sections/StackEverywhere.tsx` | `features/build/fusion.ts`, `fusionCopy.ts`, `features/my-stack-widget` |
| 05 | See yourself getting stronger | `sections/Stronger.tsx`, `Progress.tsx`, `BodyMap.tsx`, `Recap.tsx` | `app/(tabs)/profile.tsx`, `components/body-map`, `app/workout-summary.tsx` |
| 06 | Better together | `sections/Together.tsx`, `Circle.tsx`, `Moments.tsx` | `features/circle`, `features/moments` |
| 07 | Start your journey | `sections/Closing.tsx`, `ClosingParts.tsx` | `lib/facts.ts`, `lib/commerce.ts` |

- **`DemoJourney`** carries the visitor's choices down the page: training days (02) become the plan and the week's
  goal (05); the hero's slider starts the workout (03); logged sets become the block (03, 04), the widget (04), the
  workout summary (05), their Stack in Circle (06) and the block that closes the page (07). A visitor who does
  nothing sees one curated workout throughout (`EXAMPLE_WORKOUT` in `lib/workout.ts`). State resets on reload.
- **`lib/availability.ts`** decides what may be said. `public` always shows; `confirm` shows only on preview
  deployments (Vercel sets `VERCEL_ENV`) or with `STACK_SITE_STAGE=preview npm run dev`, under a ribbon; `future`
  never shows. Evidence is in `docs/website-2.0/02-product-availability-matrix.md`.
- **`lib/commerce.ts`** holds the trial and prices. Nothing prints in production until `verified` is true.
- **`lib/site.ts` `ACQUISITION`** is the one destination behind every Get Stack control.
- **`lib/analytics.ts`** defines the events. No provider is wired, so nothing leaves the page until one is chosen.
- `public/exercises/` holds the app's exercise art. Circle people and all figures are examples and are labelled.
- `lib/tokens.ts` mirrors `constants/theme.ts`. Phone screens are drawn at 402 × 874 pt and scaled as a whole.
- `lib/stack/` is a port of the app's block geometry, layout, drop physics and week-close motion (three.js).
- Copy follows the Stack content style sheet. Verify any new claim against the app before adding it.
- Styles: `globals.css`, `chapters.css`, `refresh.css` are 1.0's; `v2.css` is loaded last and holds everything new.

## Launch handoff

- **Download:** set `APP_STORE_URL` in `lib/site.ts` to the verified production listing. Until then the main controls read “Request beta access” and open the existing Instagram destination. When it's live, swap in Apple's official App Store badge artwork.
- **Shared routines:** `/r/*`, `/routine-share-assets/*` and `/.well-known/apple-app-site-association` belong to the routine-sharing server (see `server/deploy/routine-sharing.nginx.conf` in the app repo). This site must not claim those paths.
- **Instagram:** `INSTAGRAM_URL` in `lib/site.ts` powers the closing section’s follow, updates and beta request links.
- `public/og.png` is rendered from the real block geometry and fonts by a script, not drawn by hand.

## Demo journey and scrolling

Desktop fine-pointer visits use light Lenis smoothing; mobile touch scrolling and
reduced-motion visits stay native. `lib/scroll.ts` keeps chapter jumps on the same
scroll controller. The weight/reps wheels and block details scroll independently.

The story and finale share `DemoJourney`. Only sets the visitor logs count toward
"Your first block"; the prefilled example set is excluded. Finish demo, enter the
Stack chapter, or choose Explore the stack to carry those sets into the finale.
The orange slab, thickness, and workout details all use the same snapshot. Visitors
who do not log a set continue to see the example sequence. State resets on reload.

Mobile story chapters use 55svh per transition and the finale uses 280svh. The
four labeled chapter buttons and Explore the stack link provide direct navigation.

The later hero Add a workout interaction is intentionally deferred: its eventual
infinite stack should stay inside a fixed-height view, fading older blocks at the
bottom. No QR flow is planned.

## Finishing pass (6 Oct 2026)

The routine demo offers Push / Pull, Full body and From Notes. Select a sample,
then Read routine to see an editable-draft example. These are curated local
examples, not a live parser. They show workout and exercise structure only:
`features/routineImport/importDraft.ts` does not carry set targets or notes into
the current app editor. On mobile, reading brings the result into view.

The app tab is My Stack; the object remains Your Stack. The site follows the
content style sheet except for that current native-tab label. Hevy import is workout history from
an export file (the API-key route was removed from the app). The builder copy promises exercise
selection and ordering, not editable targets. Privacy copy avoids claiming that
all workout content always stays on-device: paste parsing and routine sharing
use the app backend.

WebGL loads on approach, and off-screen stages are deferred. The same typefaces
use 3 local Latin assets rather than 13 preloaded subset assets. The existing tower,
55svh mobile chapters, 280svh mobile finale and first-block journey are preserved.
Number-wheel snapping respects reduced motion. Small-screen ruler labels are
hidden because the week panel already supplies their meaning and the duplicate
label overlapped the metrics at 320 × 568.

QA evidence and the browser runner are in ignored `outputs/` and `work/`.
The checks below record the tested scope and remaining limits.

Short landscape and zoomed views place the phone beside the chapter copy so the
fixed navigation does not cover the logger. Unavailable WebGL falls back to text
and usable week controls.

### QA scope and results

- Production build, TypeScript, lint and all 4 existing smoke/continuity tests pass.
- Chromium and WebKit: 1440 × 1000 desktop, 390 × 664 iPhone 13 emulation,
  320 × 568 narrow phone, 768 × 1024 tablet and reduced-motion phone.
- All 3 import samples, radio keyboard navigation, touch conversion and mobile
  result navigation; no horizontal page overflow or browser exceptions.
- Log 80 kg × 9, finish and explore: the same 1-set / 720 kg orange block remains
  in the tower in both engines, including reduced-motion visits.
- Lenis enables on desktop fine pointers, disables on mobile/reduced motion and
  switches correctly when resized or the motion preference changes. Focused
  number-wheel scrolling changes reps while the page stays still. Slider drag
  and keyboard start both work.
- 720 × 450 viewport (200% desktop zoom equivalent): logger and chapter controls
  remain visible; short landscape has a phone-and-copy layout.
- Axe WCAG A/AA/2.1 AA scans: no violations in settled tested views. Transitions
  are frozen for the scan so partially revealed off-screen copy is not misread.
  WebGL-disabled visits show text and retain working week navigation.
- Local production load, cold cache, 4× CPU slowdown, 150 ms latency and 1.6 Mbps
  download: LCP about 1.7 s, CLS 0. This is a local lab observation, not field data.
  Fonts request 3 files / 88,404 bytes instead of 13 / 169,488 bytes. Routine demo
  adds about 1.7 KB gzipped. The renderer is a separate chunk; only the hero stage
  initializes on arrival, with the completion and finale stages deferred.

### Remaining limits

Physical iPhone Safari, real pinch zoom, VoiceOver and sustained low-end-device
GPU/battery behavior were not tested. WebKit emulation is not a physical-device
sign-off. The retained renderer is about 129 KB gzipped and still triggers the
build's large-chunk warning; replacing it or simplifying the tower is outside this
finishing pass. The App Store destination remains unset; beta access uses the
existing Instagram path. Routine targets and notes remain an app limitation, made
explicit in the demo. The infinite/fixed-height hero interaction remains deferred.

Same-page anchors now use one scroll handler; the Chromium native/Lenis double
jump is removed, and the opening chapter lands below navigation.

## Mobile mockup follow-up

The mobile phone now fills the space remaining after the chapter navigation and
caption, instead of being capped at 53svh / 44svh. The pinned view follows `dvh`
so collapsing Safari chrome exposes more useful space. Caption controls sit near
the bottom, and the small-height landscape arrangement remains intact. Very short
portrait screens use a keyboard-focusable scrolling caption so the phone remains
usable; changing chapters resets that caption to its beginning.

Checked all four chapters in Chromium and WebKit at 393 × 852, 393 × 740,
390 × 664, 375 × 812, 320 × 568, 768 × 1024 and 720 × 450. No horizontal overflow
or browser errors. The existing logged-set/first-block flow and reduced-motion
checks still pass. Physical iPhone Safari remains unverified.

## /privacy, /terms and /support

Plain reference pages in the /about frame (`components/legal/LegalDoc.tsx`, `app/legal.css`). The words live in
`lib/legal.ts`; the app repo keeps the same text as markdown in `docs/legal/`, with the evidence for each claim in
`docs/legal/claims-to-confirm.md`. Change a claim there first.

- `[CONFIRM: …]` marks a fact only the owner or a lawyer can supply (legal name, address, governing law, support
  email, minimum age, retention periods). It renders as a highlighted placeholder, never as plain text.
- `LEGAL_IS_DRAFT` shows "Draft — not yet in effect" on all three pages. Flip it to `false` only when every
  placeholder is replaced; the smoke test then fails if any placeholder is left.
- Answered by wik on 9 Dec 2026: the operator is an individual (Satwik Mekala), support is wik@liftwithstack.com, the
  minimum age is 16, OpenRouter may not use inputs or outputs, PostHog discards IPs and keeps events 1 year (free
  plan). If the PostHog plan or the OpenRouter settings change, update `lib/legal.ts`.
- 10 Dec 2026 (App Review reconciliation): `LEGAL_IS_DRAFT` is `true` again while the placeholders listed at the top
  of `lib/legal.ts` are open. Do not merge or deploy until they are replaced and it is back to `false`.
- The Terms and Privacy Policy describe the 14 days of free access and the subscription (Stack 1.0). No price is written on the
  pages; a test fails if one appears. Circle messages and photo captions are not described while they are off.
- The app opens these URLs from `constants/legal.ts` (`LEGAL_URLS`); keep the paths stable.

## /science: Remember when 10 kg felt heavy?

One article in seven chapters answering a single question: why does a weight that once felt heavy become
easier? The manuscript and storyboard live in `docs/the-weight-story.md`; change the words there first.

- `components/science/Descent.tsx`: the opening and chapters 1 and 2. The article scrolls normally beside one
  sticky canvas: our own plate of the arm (bones as a lever, the biceps as a spindle of fibres, in
  `lib/science/arm.ts`) curls, then one continuous zoom goes down five nested levels to actin and myosin
  (`lib/science/scene.ts`). `Plate.tsx` is the same drawing in SVG for the home teaser and the no-script view.
- `Pull.tsx` (sliding filaments, cross-bridge cycle), `Adapt.tsx` (nervous system and fiber lanes),
  `SameWeight.tsx` (the same set in week 1 and week 6), `TwoPaths.tsx` (two aligned logs and the 2026 trial),
  `YourLog.tsx` (the live logger on Dumbbell Curl).
- Every made-up number is in `lib/science/story.ts` and is labelled on the page as an example. Citations
  are in `lib/science/sources.ts`, numbered in the order they are first cited.
- Only chapter 3's small arm is pre-rendered (`public/science/curl`, from `tools/science-frames/`). It is
  adapted from Écorché and is CC BY-SA 4.0: keep the Credits section and `public/science/curl/LICENSE.txt`.

Science rules: keep growth and strength separate, never present an illustration as a forecast, keep the
nuance that repeating a workout still trains you, and keep more reps and extra sets as real ways to progress.
