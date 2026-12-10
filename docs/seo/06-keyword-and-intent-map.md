# 06 — Keyword and intent map

Accessed 10 Dec 2026. **No volume data**: none of this uses search-volume or keyword-difficulty figures. Priority comes from SERP evidence (see `competitors.md`), how credibly Stack fits each topic and how much upkeep a page would need. Our search tool is not Google, and it cannot read Reddit. Treat the "who ranks" columns as directional only.

## Ground rules for every row

- **Stack relevance** uses only verified public facts: iPhone only; the four-question Plan, paste a routine as text, curated workouts, build your own; a fast logger with last time's weights prefilled; exercise history; form-check videos; Lock Screen / Live Activity logging; supersets; Your Stack blocks and weekly layers; the 3D Body Map; the Progress tab (lift graphs, highlights); share cards for Instagram Stories; a private, invite-only Circle (friends' Stacks, nudges); Hevy CSV import; routine links; offline-first with no account needed; a 14-day trial, then ₹129/mo or ₹999/yr; TestFlight beta only.
- **Not claimable:** a direct ChatGPT integration (not public; only pasting routine text is), App Store availability, Android, Strong/Fitbod import, AI coaching or generated progression, recovery or fatigue modelling, and any review counts or user numbers.
- **Beta constraint:** until Stack is on the App Store, every conversion path ends at a TestFlight / waitlist CTA. That weakens any "download now" intent page, so pages that work as explanations or education come first.

Priority: **P1** = build or upgrade in the first wave. **P2** = within 12 months, once the evidence exists. **P3** = only if a signal appears, or never.

---

## A. Workout logging

| Topic | Intent | Audience | Who ranks now (evidence) | Stack's credible relevance | Existing page that fits | New page justified? | Conversion path | Evidence needed | Maintenance | Priority |
|---|---|---|---|---|---|---|---|---|---|---|
| "best workout tracker app iphone" | Commercial / comparison | iPhone lifters choosing an app | Zapier, Digital Trends, How-To Geek, BGR listicles; App Store listings; vendor self-rankings (hevyapp.com/best-workout-tracker-app, jefit.com) | Medium. Stack is an iPhone strength logger, but in beta with no reviews | /guides/choosing-a-workout-tracker | **No.** Upgrade the existing guide (criteria-led, honest "not for you if") and don't publish a self-ranked listicle | Guide → "Where Stack fits" → TestFlight | Screenshots of the logger and of offline mode working; current competitor prices with dates | Medium (prices and features drift; recheck quarterly) | **P1** (upgrade) |
| "gym log app" / "workout log app" | Transactional (download) | Lifters replacing a notebook | App Store listings only | Medium | Homepage | No. App Store intent can only be won by the App Store listing | App Store listing (after launch) | App Store launch | Low | P3 (handle through ASO) |
| "fast workout logging" / "log sets from lock screen" / "live activity workout tracker" | Informational → commercial | Existing app users frustrated by friction | Hevy feature page /features/live-activity; App Store | **High.** Lock Screen / Live Activity logging and prefilled last-time weights are real | Homepage section | Maybe. One "Log from your Lock Screen" how-to page, once it's on the App Store | How-to → TestFlight | Screen recording of Lock Screen logging; iOS version requirements | Low–medium (changes with iOS releases) | P2 |
| "supersets in workout app" / "how to log supersets" | Informational | Intermediate lifters | Hevy /features/what-are-supersets | Medium | /support | No standalone page; cover in a support article | Support → app | — | Low | P3 |
| "workout tracker no account / offline" | Commercial | Privacy-minded, low-connectivity gyms | Small iOS apps (BestLift, Pocket Fit, LastLift) on the App Store and their own pages | **High.** Offline-first, no account needed to start | /guides/choosing-a-workout-tracker (criterion 5) | No. Strengthen criterion 5 and the FAQ | Guide → TestFlight | Clear statement of what syncs and when; link to the privacy page | Low | P1 (within the guide upgrade) |

## B. Understanding progress

| Topic | Intent | Audience | Who ranks now | Stack relevance | Existing page | New page? | Conversion path | Evidence needed | Maintenance | Priority |
|---|---|---|---|---|---|---|---|---|---|---|
| "how to track progressive overload" | Informational | Beginners and intermediates | hevyapp.com/progressive-overload, Lyfta Answers, JEFIT feature page, Breaking Muscle, BoxRox | Medium–high. Prefilled last-time weights, exercise history and lift graphs support it, but Stack does **not** auto-suggest progression | /science (adjacent) | **Yes**: one excellent explainer ("How to know you're getting stronger"), honest that the app shows history and doesn't prescribe | Explainer → "see it in Stack" screenshot → TestFlight | Annotated Progress-tab screenshot; cited sources (e.g. ACSM position stand) | Low (evergreen) | **P1** |
| "workout app muscle map" / "muscles trained this week" | Commercial | Visual-minded lifters, physique goals | App Store dominates (iMuscleMap, MuscleMap Fitness, BodyAtlas); jefit.com/features/bodymap; GymBook (heat maps, free) | **High.** The 3D Body Map is distinctive, but don't claim recovery or fatigue modelling (Stack shows muscles trained, not readiness) | Homepage | Yes, later: an interactive "Body Map: what you trained this week" page with a web demo | Demo → TestFlight | A web-renderable Body Map demo; a precise definition of what colours mean | Medium | P2 |
| "workout volume per muscle group per week" / "how many sets per muscle" | Informational | Hypertrophy-focused | Hevy feature pages (/features/sets-per-muscle-group-per-week); evidence-based publishers | Low–medium. Only show this if the Body Map or Progress tab actually counts sets per muscle | — | Only if the product shows it | — | Product confirmation | Medium | P3 |
| "why do weights feel lighter / heavier some days" | Informational | Curious lifters | SERP is mixed with body-weight fluctuation pages (Cleveland Clinic, MyFitnessPal); pliability; Built With Science | Medium. Stack's /science lesson already exists | **/science** | No. Optimise /science's title, H1 and FAQ for this phrasing and make sure it's indexable as text | Lesson → app context → TestFlight | Cited physiology sources on the page | Low | **P1** (optimise) |
| "1RM calculator" / "plate calculator" | Tool | All lifters | Lyfta Tools, Hevy feature calculators, many standalone sites | Low. Stack has no such feature | — | No. A tool here would be a traffic grab unrelated to the product | — | — | Medium | P3 / don't |

## C. Training with friends

| Topic | Intent | Audience | Who ranks now | Stack relevance | Existing page | New page? | Conversion path | Evidence needed | Maintenance | Priority |
|---|---|---|---|---|---|---|---|---|---|---|
| "workout tracker with friends" / "workout app with friends" | Commercial | Friends, couples, gym partners | **App Store listings dominate** (Loop, Kalo, Acru, GymCircle, Gymspot, SYNCT, Maxr) | **High.** Private invite-only Circle, friends' Stacks, nudges | **/guides/workout-tracker-with-friends** | No new page. Upgrade the existing one (how invites work, what friends can and can't see, a privacy table) | Guide → "invite a friend" → TestFlight (both people need the app) | Screenshots of the Circle and nudges; exact visibility rules | Medium | **P1** (upgrade) |
| "private workout app" / "workout app without social feed" | Commercial | People put off by Hevy/Strava-style public feeds | No strong page surfaced; Hevy's feed is public by design (Hevy social feature pages) | **High.** This is Stack's differentiator | Same guide | No. Fold it into the friends guide as a section | Same | Same | Low | P1 (in the upgrade) |
| "gym buddy accountability app" / "couples workout app" | Commercial | Pairs | App Store | Medium | Same guide | Maybe later: a "Training with a partner" use-case page, if Circle usage data shows pairs dominate | Same | Usage data (internal), not claims | Low | P3 |

## D. Beautiful sharing

| Topic | Intent | Audience | Who ranks now | Stack relevance | Existing page | New page? | Conversion path | Evidence needed | Maintenance | Priority |
|---|---|---|---|---|---|---|---|---|---|---|
| "workout share card instagram" / "share workout to instagram story" | Commercial | Social-sharing lifters | App Store (Forta, Share My Workout, WorkoutDiary); Product Hunt (FitLayer); Meta case studies (Hevy, Peloton) | **High.** Share cards for Stories exist | Homepage | **Yes**: a visual gallery page of real Stack share cards ("Share cards") with no fake stats; use demo data labelled as such | Gallery → TestFlight; every shared card links back (off-site loop) | Real card renders; a statement that the stats shown are sample data | Low (update when new card styles ship) | **P1** |
| "aesthetic workout tracker" | Commercial (vibe-led) | Design-conscious, often younger lifters | App Store only (Get Aesthetic, Fiore, Setgraph) | Medium–high (the colour-block Stack and layers) | Homepage | No dedicated page. "Aesthetic" is ambiguous: half of results mean physique. Cover it through the share-cards page and the App Store subtitle | ASO | — | Low | P3 |
| "workout year in review / wrapped" | Seasonal | Engaged users | Hevy /features/year-in-review | Unknown. Only if Stack ships a year recap | — | Not yet | — | Feature must exist | Seasonal | P3 |

## E. Switching trackers

| Topic | Intent | Audience | Who ranks now | Stack relevance | Existing page | New page? | Conversion path | Evidence needed | Maintenance | Priority |
|---|---|---|---|---|---|---|---|---|---|---|
| "hevy alternative" | Commercial | Unhappy or curious Hevy users | hevyapp.com/compare; AlternativeTo; Boostcamp, Lyfta, Setgraph alternatives pages; many AI-generated *.pages.dev sites | Medium–high (private Circle, Body Map, Stack visual, Hevy import), but Hevy has a usable free tier and a far bigger feature set. Stack's paid price is lower in India (₹999/yr vs Hevy Pro's ₹1,999/yr; ₹129/mo vs ₹249/mo), yet Stack has no free tier after the trial | /guides/switch-from-hevy (FAQ "Is Stack a good alternative to Hevy?") | **No separate "alternative" page yet.** Merge into one strong "Switching from Hevy" page with a fair, dated comparison table | Migration guide → import → TestFlight | Hevy features/prices with access dates; a tested import walkthrough with screenshots | **High**: Hevy ships fast; recheck monthly | **P1** (upgrade) |
| "import hevy csv" / "export hevy data" / "move from hevy" | Navigational / how-to | Hevy users ready to move | help.hevyapp.com; Arvo, repstack, Taper, Gript guides | **High.** The CSV import exists | /guides/switch-from-hevy | Same page (no split) | Same | Exact Hevy export path verified on a device, dated; supported file formats (.csv; check .tsv) | High | **P1** |
| "strong app alternative" / "import strong csv" | Commercial | Strong users (3-routine free cap) | AlternativeTo, Boostcamp, Lyfta, Setgraph, dr-muscle | **Low today.** Stack does not import Strong (not a verified fact) | — | **No** until a Strong import exists. A page without it would be a doorway | — | Strong importer shipped | High | P3 (blocked) |
| "fitbod / jefit alternative" | Commercial | Varies | Vendor comparison pages | Low. Different product types (generated workouts, huge library) | — | No | — | — | High | P3 / don't |

## F. ChatGPT & strength training

| Topic | Intent | Audience | Who ranks now | Stack relevance | Existing page | New page? | Conversion path | Evidence needed | Maintenance | Priority |
|---|---|---|---|---|---|---|---|---|---|---|
| "chatgpt workout plan" / "is a chatgpt workout plan good" | Informational | People who already asked ChatGPT for a plan | TIME, TechRadar, Tom's Guide, Windows Central, MakeUseOf, Fitbod blog; App Store AI apps | Medium. Stack can turn pasted routine text into workouts, but it is **not** a ChatGPT integration | — | **Yes**: "Turn a ChatGPT workout plan into something you can log": a how-to built on the verified paste-a-routine feature, plus a fair "how to sanity-check an AI plan" section | How-to → paste demo → TestFlight | Screen recording of pasting a plan and the review step; supported text formats and limits | Medium (LLM behaviour and competitor integrations change) | **P1** |
| "chatgpt workout plan to app" / "import chatgpt plan into workout app" | Commercial | Same | **Hevy owns the integration angle** (Hevy Plugin for ChatGPT, Claude connector, MCP, HevyGPT); Reps in the ChatGPT app directory | Medium. Copy-paste works with any assistant (ChatGPT, Claude, Gemini) and needs no account linking, which is a fair, true angle | Same page | Same page | Same | Same | Same | P1 (same page) |
| "chatgpt prompt for workout plan" | Informational | DIY planners | Setgraph prompt templates, TechRadar | Low–medium | Same page (one prompt example) | No separate prompt listicle | — | — | Low | P3 |
| "Stack ChatGPT app" | Branded | — | — | **Not public. Do not mention** until it launches | — | Only after launch | — | Public launch + directory listing | — | Blocked |

## G. Training education

| Topic | Intent | Audience | Who ranks now | Stack relevance | Existing page | New page? | Conversion path | Evidence needed | Maintenance | Priority |
|---|---|---|---|---|---|---|---|---|---|---|
| "why weights feel lighter" (neural adaptation, early strength gains) | Informational | Beginners in months 0–6 | Mixed SERP (see B) | **High.** The /science interactive lesson is unique | /science | No. Optimise it, add FAQ and citations | Lesson → TestFlight | Citations | Low | **P1** |
| "beginner workout plan / how many days a week to lift" | Informational | Beginners | Hevy blog (~120 posts), Boostcamp, JEFIT, big publishers | Medium. Stack's four-question Plan | — | Yes, later: one "Your first 8 weeks" lesson in the /science style, not a generic plan dump | Lesson → "let Stack plan it" | A coach or qualified reviewer; citations | Medium | P2 |
| "workout splits (PPL, upper/lower)" | Informational | Intermediates | Hevy has a dedicated Workout Splits section; Boostcamp programme library | Low–medium. Curated workouts exist, but this is a crowded SERP | — | Only if Stack has curated routines to link (routine links) | Routine link → app | Curated routines published as routine links | Medium | P3 |
| "exercise library / how to do X" | Informational | Everyone | Hevy, JEFIT (1,400+), Lyfta (5,000+), Boostcamp | Low. Form videos exist in-app, but a web library would be thousands of thin pages | — | **No.** A programmatic exercise library would be thin or doorway pages for us | — | — | Very high | Don't |
