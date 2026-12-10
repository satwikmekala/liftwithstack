# QA report: Website 2.0 against 1.0

Run on 10 Dec 2026, on local production builds (`next build`, `next start`) of both versions. Tools: headless
Chromium (Playwright) with software WebGL, axe-core 4, the repository's test suite. Scripts are in the ignored
`work/` folder (`shoot.mjs`, `journey.mjs`, `audit.mjs`); evidence is in the ignored `outputs/` folder.

## Repository checks — tested

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | Clean |
| `npm run lint` | 0 errors; 13 warnings, all `<img>` advisories or pre-existing unused directives |
| `npm test` (vinext build, then tests) | 24 of 24 pass. 1.0 had 19; five were added |
| `npx next build` (what Vercel runs) | Succeeds; all 15 routes static |

New regression tests: chapters in order and readable from headlines; unconfirmed and future features absent from
production HTML; no price on the home page; no retired positioning lines; plan days carry to the weekly goal;
availability gating; pricing stays planned until verified; the example year is 52 weeks and its figures agree;
analytics buckets instead of recording sets.

## Functional — tested (desktop Chromium, 23 scripted checks, all pass)

Plan follows the chosen days. All four "ways" open. A pasted routine becomes workouts. The hero's Slide to start
lands in the logger. A heavier set carries to the next set. The workout-complete screen, the block in the Stack and
the workout summary show the same sets and the same weight moved (1,328 kg in the run). The year replay counts
weeks and ends on the finished Stack. The week's goal reads 3/6 after choosing six days. The closing shows the
visitor's block. Questions open in place. Six event types fire and none contains workout content. No console or
page errors on any page, desktop or mobile.

Routes returning 200: `/`, `/about`, `/guides`, three guides, `/science`, `/privacy`, `/terms`, `/support`,
`/llms.txt`, `/robots.txt`, `/sitemap.xml`, `/.well-known/apple-app-site-association`. The `/r/*` and `/i/*`
proxies are Vercel rewrites and are covered by the configuration test, not by a local request.

## Accessibility — tested with axe (WCAG 2.0 A/AA, 2.1 AA, 2.2 AA)

| Page | 1.0 | 2.0 |
| --- | --- | --- |
| `/` | Contrast failures on small labels (3.05–3.3:1) | 0 violations, mobile and desktop |
| `/about`, a guide, `/support` | Contrast failures on labels | 0 violations |
| `/science` | Contrast on answered quiz options (3.44:1) | Unchanged; not in scope |

Also checked by script: the hero slider, plan days, tabs and questions work from the keyboard; tabs use
`role="tab"` with `aria-selected`; chapters have one `h2` each and features `h3`; every control added is at least
44 px tall; reduced motion shows the finished Stack, hides the replay button and keeps all copy.

## Performance — lab only

Cold cache, 4× CPU slowdown, 150 ms latency, 1.6 Mbps down. These are laboratory numbers from one machine.
**They are not field Core Web Vitals**; field targets (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1) can only be confirmed
from real visits after launch.

| Home page | 1.0 mobile | 2.0 mobile | 1.0 desktop | 2.0 desktop |
| --- | --- | --- | --- | --- |
| LCP | 1,096 ms | 1,000–1,144 ms | 1,012 ms | 964–1,008 ms |
| CLS | 0 | 0 | 0 | 0 |
| Long-task time over 50 ms | 318 ms | 255–297 ms | 147 ms | 146–160 ms |
| JavaScript transferred | 317 KB | 324 KB | 317 KB | 324 KB |
| CSS transferred | 21 KB | 26 KB | 21 KB | 26 KB |
| DOM elements | 2,416 | 2,631 | 2,416 | 2,631 |

No dependency was added. The renderer is still one lazy chunk; the hero stage is still the only one that starts on
arrival. INP was not measured in the lab.

## Partially verified

- Mobile layouts: Chromium emulation at 390 × 844 only, normal and reduced motion. 30 screens reviewed.
- Landscape and short-height hero rules are implemented but were not screenshotted.

## Unverified

- **Physical iPhone Safari.** No device test was run. Emulation is not a device sign-off.
- **WebKit.** No WebKit binary was available on this machine; 1.0's WebKit results do not cover the new chapters.
- VoiceOver, real pinch zoom, 200% zoom, low-end GPU and battery behaviour.
- The preview deployment's own behaviour (Vercel build of this branch) beyond a successful local `next build`.
- INP, and all field metrics.

## Known limits

- The pinned finale is still 360 vh of scroll on desktop.
- The 52-week tower is thin on small phones; the week picker and panel carry the detail.
- Local review of gated content needs `STACK_SITE_STAGE=preview npm run dev`.


## Creative pass II (aedd4cb and after)

Local checks, Chromium headless with SwiftShader, on the vinext dev server in preview stage unless noted.

| Check | Result |
| --- | --- |
| Unit and rendered-page tests | 25/25 pass (new: `/review/*` is 404 in production; Circle shows only confirmed parts) |
| Types, lint | 0 errors (lint warnings are the existing `<img>` notes) |
| `next build` (Vercel's build) | Passes; `/review/*` prerenders with status 404 in production |
| axe, WCAG 2.2 AA | Home 0 violations, production and preview stage, desktop and mobile. `/science` 0 after two inherited fixes below |
| Keyboard | Every focus stop visible; overture index and Circle towers reachable; Enter on an index line moves the scene |
| Touch (390 × 844, touch) | Tapping a tower selects a friend; the bolt cheers |
| Reduced motion | Every overture and illuminated line visible with no sticky scenes; Stack shows its finished state |
| Short viewports | 1280 × 620 and 390 × 600: overture copy fits; type and phones scale to height |
| WebGL off | Canvases report failure, text fallbacks shown, no page errors |

**Inherited `/science` fixes (localized):** answered options and questions further down no longer dim by
opacity (3.44:1, 1.86:1 and 2.1:1 before); they step back by colour and saturation and keep AA. The mobile lesson
rail's links are 24 px wide (WCAG 2.2 target size).

**Performance (lab, `next start`, same method as above):**

| Home page | 2.0 mobile | Pass II mobile | 2.0 desktop | Pass II desktop |
| --- | --- | --- | --- | --- |
| LCP | 1,000–1,144 ms | 1,136 ms | 964–1,008 ms | 1,060 ms |
| CLS | 0 | 0 | 0 | 0 |
| Long-task time over 50 ms | 255–297 ms | 317 ms | 146–160 ms | 176 ms |
| JavaScript | 324 KB | 325 KB | 324 KB | 325 KB |
| CSS | 26 KB | 32 KB | 26 KB | 32 KB |
| DOM elements | 2,631 | 2,998 | 2,631 | 2,998 |

Slightly more main-thread work and DOM from the new scenes; no new dependency, no new WebGL context at load
(the figure and the Stack still load on approach). Single runs; treat ±60 ms LCP as noise.

**Recordings:** `outputs/walkthrough-pass2/walkthrough-desktop.mp4` (54 s) and `walkthrough-mobile.mp4` (66 s),
preview stage, including a cheer in the Circle chapter. Git-ignored; not in the repo.

**Still unverified in pass II:** physical iPhone Safari, WebKit (no binary on this machine), VoiceOver, field
vitals. The Vercel preview built successfully but sits behind Vercel's login, so it was not opened from this
machine; the founder can open it signed in.
