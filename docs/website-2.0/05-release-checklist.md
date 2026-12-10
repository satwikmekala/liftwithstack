# Release-readiness checklist

Nothing merges or deploys to production without the founder's approval.

## Decisions only the founder can make

- [ ] Which commit is the public 1.0: Build 22 / main, or the billing line (PR #80). This decides monthly recap and pricing.
- [ ] Production server flags at launch: `SOCIAL_ENABLED`, `MEDIA_ENABLED`, `CIRCLE_WEEK_ENABLED`, `CIRCLE_TALK_ENABLED`, `MOMENT_CAPTIONS_ENABLED`, `AVATARS_ENABLED`, `STACKERS_ENABLED`, `CIRCLE_PAGE_ENABLED`. Then set `circleWeek`, `circleCheers`, `circleTalk`, `momentsSharing`, `stackers` in `lib/availability.ts` to `public` or leave them.
- [ ] Conversations (`circleTalk`): their migration asks for message reporting first, which is only on the 1.0 line. Confirm production is safe before making it public.
- [ ] Choose the creative pass II directions as shipped (overture A, Circle A + C) or another from `/review`.
- [ ] Pricing. The brief says ₹99 a month and ₹999 a year; the app repo's documents say ₹129 and ₹999. Confirm against App Store Connect, then set `COMMERCE.verified` and `FEATURES.pricing`.
- [ ] Trial wording: "14 days of full access, starting with your first finished workout" and "a subscription is only needed to log new workouts". Confirm both against the release build.
- [ ] "Your Stack" (site) or "My Stack" (app tab and widget).
- [ ] Founder note signature, currently "Wik, founder".
- [ ] Whether Circle should stay on the page if `SOCIAL_ENABLED` is off at launch. (`circle` is `public` on Build 22's production profile and the production API answering on 10 Dec.)
- [ ] Moments and the in-workout Body Map section were removed from the home page in pass II (kept at tag `website-2.0-checkpoint-1`). Confirm.

## At App Store availability

- [ ] Set `APP_STORE_URL` in `lib/site.ts` to the verified listing. Every control switches from beta request to the App Store.
- [ ] Replace the text button with Apple's official badge artwork, unmodified, with its clear space.
- [ ] Update `lib/facts.ts`: `AT_A_GLANCE` availability, the two FAQ answers about the App Store, `FACTS_UPDATED`. Update `creativeWorkStatus` in `components/seo/JsonLd.tsx` and add `offers` only with a verified price.
- [ ] Update the three tests that assert beta status.
- [ ] Resubmit changed URLs to IndexNow.

## Before merging this branch

- [ ] Founder review of the preview deployment (it shows the gated items with a ribbon at the top) and of `/review`.
- [ ] VoiceOver pass on the sticky scenes (overture, Your Stack, illuminated, Circle conversation).
- [ ] Physical iPhone Safari pass: hero, slider, logger wheels, finale scroll, year replay, Body Map drag.
- [ ] WebKit pass on desktop Safari.
- [ ] Decide on measurement: enable Vercel Web Analytics and set `PROVIDER` in `lib/analytics.ts`, or leave it off. If on, add one line to the Privacy Policy.

## Done on this branch

- [x] Tests, lint, types and the Vercel build pass.
- [x] Routing contracts untouched: `/r/*`, `/i/*`, `/staging/i/*`, AASA, legal and support URLs.
- [x] No production deploy, no change to `main`.
- [x] Pass II: `/review/*` returns 404 in production (tested); axe 0 on home in both stages and on `/science`; keyboard, touch, reduced motion, short viewports and WebGL-off checks pass (16/16).
