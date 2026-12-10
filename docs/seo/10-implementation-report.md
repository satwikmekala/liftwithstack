# 10 · Implementation report

Branch `feature/website-2.0-seo`, from live `main` (c24649b; Website 2.0 was merged and deployed on 10 Dec 2026).
Nothing here is merged or deployed. The home page's design, copy and interactions are untouched.

## Before and after

| Measure | Live (before) | This branch |
| --- | --- | --- |
| Audit command (`npm run seo:audit`) | 232 / 241 | **260 / 260** on the local production build |
| Indexable copies of the site on other hosts | 4 (`*.vercel.app`) | 0 once deployed (`X-Robots-Tag: noindex` off the canonical host) |
| 404 page canonical | points to the home page | none |
| Sitemap dates | 7 of 10 identical, tied to a facts date | each page's own content date; 11 URLs |
| Home description | 362 characters | 131 |
| Titles over 65 characters | 3 | 0 |
| Articles with publish and update dates | 0 of 4 | 5 of 5 |
| Pages with a breadcrumb in structured data | 3 guides | 7 |
| Pages with their own social image | 0 (one shared image) | 7 |
| `/llms.txt` on price | "Pricing has not been announced" | the same price as the home page, from one source |
| Guides | 3 | 4 (three upgraded, one new) |
| Tests | 27 | 38 |
| Lab performance, home | LCP ≈ 1.1 s, CLS 0, JS 325 KB | LCP 1.1–1.3 s, CLS 0, JS 328 KB (single runs; within noise) |

## Status of everything

**Implemented and verified (tests and audit pass)**
- Host isolation, personal-link `noindex`, canonical fix, registry-driven sitemap.
- Metadata at snippet length, unique per page; per-page social images.
- Structured data: dates, breadcrumbs, founder, support contact, guides collection; no offers or ratings.
- Price and trial from one source in About, FAQ data and `/llms.txt`.
- `/about`: price and free trial, privacy and support sections.
- Guides: Hevy (real export path, limits, a fair "move or stay"), friends (who can see what), choosing (metadata),
  new "How to use a ChatGPT workout plan in Stack" (pasted text only; says plainly there is no connection).
  Per-guide dates, visible breadcrumbs, related links.
- robots.txt with documented names; training policy unchanged.
- `npm run seo:audit`, `npm run seo:indexnow` (dry run by default), `tests/seo.test.mjs`.
- Landing-source classification in the analytics layer (category and site name only). Inert until a provider is on.

**Implemented, verified only after a production deploy**
- The `X-Robots-Tag` rule on the `*.vercel.app` hosts. It is a Vercel routing rule, so it cannot run locally.
  After deploying: `npm run seo:audit -- https://liftwithstack.vercel.app --preview` must report the header, and
  `npm run seo:audit -- https://www.liftwithstack.com` must report none.

**Awaiting founder confirmation**: see `12-founder-actions.md` (Search Console, Bing, Vercel projects, training
crawlers, minimum iOS version, other social profiles, analytics provider).

**Awaiting production availability**
- App Store listing → `APP_STORE_URL`, `offers`, later genuine ratings (`05-product-entity-and-facts.md`).
- Stack in ChatGPT, Smart Stacking, the fuller Circle: stay out of every public surface until their flags are public.

**Experimental (kept honest)**
- `/llms.txt`. No engine documents using it; it is not a ranking factor.

**Long-term**: the content roadmap in `07-content-strategy.md`, the off-site plan, the monthly benchmark in `09`.

## Decisions worth knowing

- **Five pages, not fifty.** `/about`, three upgraded guides and one new guide. A Strong-alternative page, an exercise
  library, calculators and a share-card gallery page are on the roadmap, not published: each needs either an
  import Stack doesn't have or assets not yet supplied.
- **No Markdown mirrors or facts API.** One Markdown file from the same source already exists; more copies add
  drift and nothing consumes them.
- **FAQ markup stays** because it matches visible content, but Google stopped showing FAQ rich results in May 2026,
  so no result is expected from it.
- **Search reality.** App-style queries ("workout tracker with friends", "gym log app") are answered almost
  entirely by App Store listings and vendor "alternatives" pages. The website's realistic wins are branded
  queries, the Hevy migration, the ChatGPT-plan guide and `/science`; the App Store listing will carry the rest.
- **The home page was not touched** beyond its `<title>`, description and canonical tag.
