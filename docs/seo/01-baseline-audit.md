# 01 · Baseline audit (10 December 2026)

What was true of https://www.liftwithstack.com before this branch, measured read-only. Raw output:
`baseline-audit-live-2026-12-10.txt` (the audit command run against the live site: **232 of 241 checks passed**).

## Verified

| Area | Finding |
| --- | --- |
| Canonical host | `https://www.liftwithstack.com`. `http://` and the bare domain answer 308 to it (`http://liftwithstack.com` takes two hops: → `https://liftwithstack.com` → `www`). `/about/` answers 308 to `/about`. |
| Status codes | All 10 sitemap URLs 200. Unknown URLs and `/review/*` are real 404s. |
| Canonical tags | Every page had its own. The **404 page declared the home page as canonical**, inherited from the root layout. |
| Duplicate hosts | **Four public copies of the whole site**, each indexable (no `noindex`), one per Vercel project: `liftwithstack.vercel.app`, `liftwithstack-app.vercel.app`, `liftwithstack-bkpr.vercel.app`, `liftwithstack-z9sd.vercel.app`. Their canonical tags point to `www`, which helps but does not stop crawling. |
| Previews | Deployment URLs redirect to Vercel login and carry `X-Robots-Tag: noindex`. Good. |
| Sitemap | 10 URLs, all canonical. Seven of ten carried the same date (the facts date), whatever had changed. `changefreq` and `priority` present (ignored by Google and Bing). |
| Titles | Home 83 characters; About 72; one guide 74. |
| Descriptions | Home **362 characters**; guides 183–210; science 181. |
| Structured data | Organization, WebSite, MobileApplication on `/` and `/about`; FAQPage on `/about`; Article + FAQPage + BreadcrumbList on guides; Article + LearningResource on `/science`. All parse. Articles had **no dates**; `/about`, `/guides`, `/science` had no breadcrumb. No rating, review or price anywhere (correct). |
| Server-rendered content | Home HTML (285 KB) contains the hero, every chapter's headline and copy, pricing and the FAQ without running scripts. |
| Social image | One image (`/og.png`) for every page. |
| robots.txt | Open to all; `/r/` and `/i/` disallowed; 19 assistants named. Two names are not documented by their operators (`anthropic-ai`, `cohere-ai`); `Host:` is ignored by Google. |
| llms.txt | Served as `text/markdown`, generated from `lib/facts.ts`. It said **"Pricing has not been announced"** while the home page showed ₹129 / ₹999. |
| IndexNow | Key file reachable. No submission tooling in the repo. |
| Crawler access | Simulated requests with the user agents of Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, PerplexityBot and Applebot all got 200 with full HTML on `/`, `/about`, a guide and `/llms.txt`. These are simulations from one machine, not verified crawler traffic. |
| Lab performance (home) | LCP ≈ 1.1 s, CLS 0, 325 KB JavaScript (4× CPU slowdown, slow 4G profile, one machine). |

## Not measurable from here

| Item | Why |
| --- | --- |
| Which URLs Google and Bing have indexed; impressions, clicks, queries, positions | Needs Search Console and Bing Webmaster Tools access (`12-founder-actions.md`). |
| Branded and non-branded visibility in Google | The research tooling is not Google and cannot reach Reddit; see `06-keyword-and-intent-map.md` for what could be observed. |
| AI citations and recommendations today | Needs manual runs of the benchmark in `09-search-and-ai-benchmark.md`. |
| Field Core Web Vitals | Needs real visitors (CrUX) or Search Console. |
| Referring domains | Needs Search Console / Bing links reports or a link index. |
| Firewall or bot-protection rules on Vercel | Not visible without the Vercel dashboard; nothing blocked the simulated requests. |
