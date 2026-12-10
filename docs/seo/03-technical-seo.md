# 03 · Technical SEO: what changed and why

Evidence class in brackets: **[O]** officially supported, **[P]** established practice, **[E]** experimental.

| # | Change | Where | Why |
| --- | --- | --- | --- |
| 1 | Only `www.liftwithstack.com` can be indexed. Every other host gets `X-Robots-Tag: noindex` | `vercel.json` (a header rule that applies when the host is *missing* `www.liftwithstack.com`) | Four `*.vercel.app` copies were public and indexable. `noindex` must be seen by the crawler, so it is a header, not a robots.txt block. [O] The rule cannot fire on the real host; the audit checks that the canonical host never sends `noindex`. |
| 2 | Personal links `/r/*`, `/i/*`, `/staging/i/*` send `X-Robots-Tag: noindex, nofollow` | `vercel.json` | They stay disallowed in robots.txt (crawlers that obey never fetch them); the header covers any that do. [O] |
| 3 | Canonical removed from the root layout; the home page declares its own | `app/layout.tsx`, `app/page.tsx` | A layout canonical is inherited by any page without one, including the 404 page. [O] |
| 4 | Sitemap generated from the page registry (`PAGES` in `lib/facts.ts`) and the guides, each with its own content date; `changefreq` and `priority` dropped | `app/sitemap.ts` | Google and Bing use `lastmod` only when it is reliably accurate and ignore the other two. [O] |
| 5 | Home title "Stack — Workout Tracker & Strength Training App for iPhone"; description 131 characters. All titles ≤ 65 and descriptions 50–160, each unique | `lib/facts.ts`, `lib/guides.ts`, page metadata | Long titles and descriptions are truncated or rewritten in results. [O] The visible hero is unchanged. |
| 6 | Articles carry `datePublished` and `dateModified`, and each guide shows its own "Last updated" | `components/seo/JsonLd.tsx`, guide template | Dates in structured data must match what the page shows. [O] Previously every guide showed the site-wide facts date. |
| 7 | Breadcrumbs (visible on guides; structured on `/about`, `/guides`, guides, `/science`); `CollectionPage` for the guides index; `AboutPage` | `JsonLd.tsx` | BreadcrumbList is a supported result type. [O] |
| 8 | Organization gains `founder` (Wik, as signed on the home page) and a support `contactPoint`; the app node follows the one acquisition setting (beta now; `installUrl` once `APP_STORE_URL` is set) | `JsonLd.tsx` | Entity clarity for a generic name. [P] |
| 9 | No `offers`, `aggregateRating` or `review` | — | The price is public, but there is no store listing and no genuine rating, so Google's software-app result is not available and nothing is invented. [O] |
| 10 | A social image per reference page, made from the home image's own Stack render and typefaces | `public/og/*`, `tools/og/make.mjs` | Distinct previews when a guide is shared. [P] |
| 11 | robots.txt: documented names only; `Host:` dropped; policy otherwise unchanged | `app/robots.ts` | See `04-crawler-policy.md`. [O] |
| 12 | Price and trial flow from `lib/commerce.ts` into About, the FAQ data and `/llms.txt`, only while pricing is public | `lib/facts.ts` | One source; the old `llms.txt` contradicted the home page. |

**Unchanged on purpose:** the home page's design and copy; the legal pages; routing for `/r`, `/i` and Universal Links; the training-crawler policy; `FAQPage` markup (still valid and matches visible content, though Google stopped showing FAQ rich results in May 2026).

**Redirects.** `http://liftwithstack.com` takes two hops to reach `www`. Fixing that is a Vercel domain setting, listed in `12-founder-actions.md`.

**JavaScript and WebGL.** Nothing essential depends on them: the audit reads the raw HTML and finds the product statement, the three opening lines, Your Stack, the Body Map, friends, price and the privacy link without running a script.
