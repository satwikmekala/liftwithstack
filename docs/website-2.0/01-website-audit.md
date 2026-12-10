# Website 1.0 audit

Audited at `origin/main` 217a846 (10 Dec 2026), the commit serving www.liftwithstack.com. Baseline screenshots:
198 images, desktop 1440 × 900 and mobile 390 × 844, for `/`, `/about`, `/guides`, `/science`, `/privacy`
(kept locally in the ignored `outputs/baseline/`; the hero pair is in `screens/`).

## What it is

One long page (20,250 px on desktop) on the Next.js App Router. Vercel builds it with `next build`; `vinext` on a
Cloudflare Worker runtime is used for local development and for the test suite. Twelve sections in this order:
Hero, Thesis, Story, Your Stack, Circle, Moments, Body Map, Workout summary, Little things, Progress, Science
teaser, Get started, Closing.

## What is strong and was kept

| Area | Finding |
| --- | --- |
| Stack rendering | `lib/stack/` is a faithful port of the app's block geometry, layout, drop physics and week fusion, drawn with three.js. Loaded on approach, paused off-screen and when the tab is hidden, with a text fallback when WebGL fails. This is the site's signature and is unchanged. |
| `DemoJourney` | One context carries the demo workout from the logger to the finale, Circle and Moments. Only sets the visitor logs count; a visitor who logs nothing sees a curated example. Covered by `tests/demo-journey.test.mjs`. |
| Phone screens | Drawn at the app's 402 × 874 pt metrics and scaled as a whole, so they stay true to the app. Logger, Lock Screen Live Activity, history and form sheets all work. |
| Body Map | The app's real 3D sculpt (`public/app/body.bin`, lazy-loaded) with turntable and picking. |
| Tokens and type | `lib/tokens.ts` mirrors the app. Three local font files. Bricolage Grotesque, Hanken Grotesk, JetBrains Mono. |
| Motion | Reduced motion respected everywhere checked: hero drops, finale, wheels, reveals. Lenis only on desktop fine pointers. |
| SEO | Canonicals, JSON-LD (Organization, WebSite, MobileApplication, FAQPage, Article), `robots.txt`, `sitemap.xml`, `/llms.txt`, one facts file (`lib/facts.ts`). |
| Truth rules | A rendered-HTML test bans style-sheet words and unverified claims (price, AI form analysis, App Store badge). |
| Routing contracts | `/r/*`, `/i/*`, `/staging/i/*` proxied to the routine-sharing server; AASA served with the right headers; tested. |

## What was weak

| Area | Finding | What 2.0 does |
| --- | --- | --- |
| Narrative order | Twelve equal sections read as a feature list. Getting started (routines, plan) came last, after progress and friends. | Seven chapters in the order a person meets the product. |
| First screen | Clear headline, but nothing said "strength training app for iPhone" until the small beta note. On a phone the Stack began below the first screen. | A category label above the headline; the Stack starts inside the first screen on phones. |
| Scanning | Section headlines were good but uneven in rank: three top-level headlines in a row for Body Map, summary and Progress. | One headline per chapter; features inside a chapter are second-level. |
| Navigation | Seven links, shown only above 1100 px. The action read "DM on Instagram for beta access". | Product, Training, (Pricing when confirmed), one action. |
| Example data | Dates disagreed between screens (8 Oct on Train, 12 Nov on the summary and graph); the summary showed 3 exercises for a 6-exercise workout. | One example day and one example workout used everywhere (`EXAMPLE_WORKOUT`). |
| Positioning copy | `lib/facts.ts` and `/about` said "without making the gym their whole life" and "The gym is part of your life. Not the other way around." | Rewritten to celebrate training; see the founder note. |
| Outdated claims | Hevy Pro / API-key routine import (removed from the app); "Coming soon" for Circle routines and playlists; "nudges have no replies". | Corrected or removed. |
| Missing | Home Screen widget, weekly recap, curated workouts, supersets and share cards as shipped features; pricing; a founder voice; any FAQ on the home page; any measurement. | Added, each gated by availability. |
| Contrast | Small labels in `--ash-dim` measured 3.0–3.3:1 on `/` and `/about`. | Raised to the app's muted text colour; axe reports none. |
| Conversion | Two actions (hero, closing) with no way to tell which was used; destination hard-coded in one component. | One `ACQUISITION` config, labelled by position, switchable to the App Store by one value. |

## Not changed, deliberately

`/science` (the lesson and its sources), the legal pages' words, the guides' structure, the routing contracts, the
hosting set-up, the WebGL stage, the phone screens' drawing code.

One pre-existing issue is left as found: answered quiz options on `/science` measure 3.44:1. It is outside this
brief ("preserve the science article") and is listed in the QA report.
