# 05 · Product entity and facts

"Stack" is a common name. The site makes one entity unmistakable and states its facts from one place.

## The entity

| Field | Value | Source |
| --- | --- | --- |
| Name | Stack; written "Stack (liftwithstack.com)" where a machine reads it | `lib/facts.ts` `NAME` |
| Website | https://www.liftwithstack.com | `lib/site.ts` `SITE_URL` |
| Category | iPhone workout tracker for strength training (`HealthApplication`) | `JsonLd.tsx` |
| Platform | iPhone (iOS). No Android or web app | `AT_A_GLANCE` |
| Bundle identifier | `com.liftwithstack.stack` | `JsonLd.tsx` `identifier` |
| Release status | TestFlight beta; not on the App Store | `ACQUISITION` in `lib/site.ts` |
| Get it | Beta request by Instagram DM until `APP_STORE_URL` is the verified listing | `lib/site.ts` |
| Price and trial | 14 days free from the first finished workout, no payment details; then ₹129 a month or ₹999 a year in India | `lib/commerce.ts` → `PRICING` |
| Founder | Wik (as signed on the home page; no fuller name is published) | `FOUNDER_NOTE`, `JsonLd.tsx` |
| Support | wik@liftwithstack.com, `/support` | `lib/site.ts`, `lib/legal.ts` |
| Social | Instagram @liftwithstack (the only profile claimed) | `INSTAGRAM_URL` |
| Not to be confused with | "Stack - Gym Tracker" (Lauterstar), Stacked, Stacking, WorkoutStack, RepStack, IronStack | `NOT_TO_CONFUSE` |

Stable identifiers in structured data: `/#organization`, `/#website`, `/#app`, `/#founder`.

## One source, many readers

```
lib/site.ts          where to get it (beta ↔ App Store)
lib/commerce.ts      trial and prices
lib/availability.ts  what may be said in public
        │
        ▼
lib/facts.ts  ──►  /about · home FAQ · JSON-LD · /llms.txt · sitemap (PAGES)
lib/guides.ts ──►  /guides/* · JSON-LD · /llms.txt · sitemap
```

Changing a price, the trial, the release status or a feature's availability is a one-line change in the first three
files; every reader follows. `tests/seo.test.mjs` fails if the home page, About and `/llms.txt` disagree on price.

## Release-aware

`PRICING` is `null` unless `FEATURES.pricing` is public, so price disappears everywhere at once if that changes.
Unreleased features (`future`: Smart Stacking, Stack in ChatGPT, Apple Watch) and unconfirmed ones (`confirm`:
This Week, cheers, conversations, PR replies, photo sharing, Stackers, monthly recap) appear in no metadata,
structured data, guide, sitemap or `/llms.txt`. The audit and tests search every public page and file for them.

## At the App Store launch (one sitting)

1. Set `APP_STORE_URL` in `lib/site.ts`. Every button, the app's structured data (`installUrl`, no more beta
   status) and the acquisition copy follow.
2. Update `AT_A_GLANCE` "Availability", the two FAQ answers about the App Store, `BETA`, the "GET THE BETA"
   sections and `FACTS_UPDATED`.
3. Only then consider `offers` (with the verified price) and, later, `aggregateRating` from genuine App Store
   ratings. Until both exist, Google's software-app result is not available.
4. `npm test && npm run seo:audit`, deploy, then `npm run seo:indexnow -- --since <previous production commit> --send`.

## Still to verify with the founder

- Minimum iOS version (not stated anywhere on the site yet).
- Whether the bundle identifier above is the App Store one.
- Any other official profiles (X, YouTube, TikTok) to add to `sameAs`.
