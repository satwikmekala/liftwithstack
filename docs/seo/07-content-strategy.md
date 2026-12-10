# 07 — Content strategy

Accessed 10 Dec 2026. Read with `06-keyword-and-intent-map.md` and `competitors.md`. **No volume data** was used. Everything here comes from SERP evidence and from what Stack can honestly claim.

## The situation in one paragraph

Searches for downloading an app ("gym log app", "workout tracker with friends", "progressive overload tracker app", "muscle map", "aesthetic", "share card") return **App Store listings almost exclusively**. Stack can't compete for those until it launches, and then it competes through App Store optimisation, not the website. Searches for comparisons and alternatives are crowded with vendor-written "alternatives" pages, many of them thin AI-generated *.pages.dev sites, and with Hevy's own hub of eight comparison pages. Hevy also already owns the ChatGPT/Claude integration angle. The website's realistic job for the next 12 months is to win a **small number of explanation-led, people-first pages** where Stack has a true and visible difference: the Hevy move, training with friends privately, the paste-a-plan flow, share cards and the /science lesson. Those pages must stay accurate as competitors change.

## First wave: five pages (upgrade and consolidate before creating)

| # | Page | Action | Why this one | What makes it exceptional |
|---|---|---|---|---|
| 1 | **/guides/switch-from-hevy**, "Moving from Hevy to Stack" | **Upgrade.** Absorb the "Hevy alternative" intent here. Do not publish a separate /hevy-alternative page | Clusters E1 and E2. Stack has a real import, and the export-guide SERP is held by help centres and small competitors | The exact Hevy export path (Profile → Settings → Export & Import Data → Export Data → Export Workouts), **dated and checked on a device**. Measurements are a separate file. Routines aren't exported, so show the paste-a-routine fallback. Include a fair comparison table with a "Hevy is better if…" column (free tier, Android, public community, ChatGPT/Claude plugin), with access dates and source links. Add import screenshots |
| 2 | **/guides/workout-tracker-with-friends**, "Train with friends, without a public feed" | **Upgrade** | Cluster C. Stack's clearest differentiator (a private Circle) against Hevy's public feed, leaderboards and discovery | A "who can see what" table, how invites work, what a nudge is, what happens when a friend leaves, and that both people need iPhones. Screenshots only from real builds |
| 3 | **/science**, "Why weights feel lighter" | **Optimise** (no new page) | Cluster G1/B. This is a unique asset. The SERP for the phrasing is muddled with body-weight pages, so a clear answer can stand out | Make sure the lesson's core text is server-rendered and crawlable, add an FAQ answer in plain words, cite primary sources, and add a calm "track it in Stack" link at the end |
| 4 | **New: /guides/chatgpt-workout-plan**, "Turn a ChatGPT workout plan into workouts you can log" | **Create** | Cluster F. Lots of people get plans from ChatGPT, then have nowhere to log them. Publisher articles stop at the plan | Built only on the verified **paste a routine as text** feature. Works with any assistant. Show a sample prompt, the paste → review → edit flow, and a short "sanity-check an AI plan" checklist (volume, rest days, exercise you can do safely). State clearly that Stack has no ChatGPT integration. Acknowledge Hevy's plugin as an option for Hevy users |
| 5 | **New: /share-cards** (or /features/share-cards), "Share cards for your Stories" | **Create** | Cluster D. A visual, linkable gallery that suits the brand, and each shared card is a backlink and brand loop | Real card renders (only the card styles in the shipping build; confirm the list with the founder) using clearly labelled sample data, short guidance on posting to Instagram Stories, and no invented user stats |

Also, as part of #1–#2, **rework /guides/choosing-a-workout-tracker** into the hub that links all the guides. Keep its criteria-led structure, which is better than a self-ranked listicle. Add offline/export criteria and dated "where Stack doesn't fit" points. Do not turn it into a "Best 10 apps" list.

**Not in the first wave, on purpose:** "Strong alternative" (no Strong import), an exercise library, calculators, "best workout tracker app" listicles, and Fitbod/JEFIT comparisons.

## 12-month editorial roadmap (candidates; do not publish yet)

Each item needs its stated evidence before it moves to drafting.

| When (earliest) | Candidate | Cluster | Gate / evidence |
|---|---|---|---|
| After App Store launch | "Log a set from your Lock Screen" how-to | A | Live App Store build; iOS version requirements; screen recording |
| After App Store launch | App Store–linked versions of all CTAs; remove TestFlight wording sitewide | all | Launch |
| Q1–Q2 2027 | "How to know you're getting stronger (without a spreadsheet)", a progressive-overload explainer | B | Progress-tab screenshots; citations; honest note that Stack shows history and doesn't prescribe |
| Q2 2027 | Body Map page with an interactive web demo | B | A web-renderable model; a definition of the colours; no recovery claims |
| Q2 2027 | "Your first 8 weeks lifting", an interactive lesson in the /science style | G | A qualified reviewer named on the page; citations |
| If Strong import ships | "Moving from Strong to Stack" | E | Importer shipped and tested; Strong export steps verified and dated |
| If the ChatGPT app launches publicly | Update page #4 with the integration; add a directory link | F | Public listing |
| If Circle usage shows pairs | "Training with a partner" | C | Internal usage pattern (not published as a stat unless real and consented) |
| If curated routines are public as routine links | 3–5 routine pages (e.g. a beginner full-body routine) with a "save to Stack" link | G | Routine links live; a coach review |
| Yearly | A "Year in your Stack" recap explainer (only if the feature exists) | D | Feature shipped |

## Rules

1. **No doorway pages.** One page per real user problem. No city, gym or "X alternative" permutations, no programmatic exercise pages, no pages for apps Stack can't import from.
2. **Fair comparisons only.** Every competitor claim links to that competitor's own page (site, help centre or App Store listing) with an **access date**. Each comparison includes a "choose them instead if…" section. Prices are shown with region and date. Recheck comparison pages **monthly** (Hevy) or **quarterly** (others). Remove any claim we can't re-verify.
3. **People-first.** Explanation first, few questions, plain literal copy (see the plain-product-copy preference). The page should be useful even if the reader never installs Stack.
4. **Truth constraints.** Only verified Stack facts. Do not claim App Store availability, Android, the ChatGPT integration, AI coaching, recovery modelling, user counts, ratings or testimonials until they are true and documented.
5. **Real assets.** Screenshots and recordings come from real builds. Sample data is labelled. No stock "fitness" imagery that implies real users.
6. **Maintenance owner + date** on every comparison or migration page, shown as "Checked against Hevy's app on {date}".
7. **Crawlability.** Interactive pages (/science, the Body Map demo) must render their core text without JavaScript.

## Off-site and brand plan

**Nothing is submitted, posted or sent without the founder's explicit approval.** These are drafts and plans only.

- **App Store listing (biggest lever).** App-intent searches are App Store–dominated, so the listing is the real ranking surface. Plan: title + subtitle (30 characters each), keyword field, screenshots showing Your Stack, the Body Map, the Circle and share cards, a preview video, and in-app events for launches. Track the same query set (friends, muscle map, share card, gym log) in App Store search after launch.
- **Product Hunt.** One launch, on App Store release day, with the founder present in the comments. Use real screenshots and no upvote solicitation outside normal sharing.
- **Apple-focused publications and newsletters** (pitched personally by the founder, one at a time): the angle is a design-led iPhone strength tracker with a private Circle, Live Activity logging and a 3D Body Map. Submit to Apple's own "Featuring" nomination form in App Store Connect.
- **Genuine communities.** Founder-led participation with disclosure ("I make Stack"), only where self-promotion rules allow (check each subreddit's rules, e.g. r/Fitness, r/iOSProgramming, r/weightroom). Answer questions without dropping links. **No astroturfing, sock-puppets, paid or incentivised reviews, or fake testimonials.**
- **Share-card loop.** Every card shared to Instagram Stories carries the Stack mark. This is the most natural brand-search driver, and it's people-first.
- **Directories and comparison sites** (AlternativeTo, Product Hunt alternatives): claim or create a factual listing after launch. Do not post fake user reviews.
- **Measure.** Google Search Console (queries, pages), App Store Connect (impressions by source), and branded search growth. Review monthly, and drop pages that bring no qualified visits after 6 months rather than padding them.
