# 12 · Founder actions

Things only you can do, in order of value. Nothing below has been done for you.

## 1. Clean up the Vercel projects (10 minutes)

Four Vercel projects build this repository to production: `liftwithstack`, `liftwithstack-app`,
`liftwithstack-bkpr`, `liftwithstack-z9sd`. Each has a public `*.vercel.app` address serving a full copy of the site.
This branch stops them being indexed, but the cleaner fix is yours:

- [ ] Delete or disconnect the three you don't use (probably the last three).
- [ ] On the one you keep: Settings → Domains → make `liftwithstack.vercel.app` redirect to `www.liftwithstack.com`.
- [ ] Settings → Domains: make `liftwithstack.com` redirect straight to `https://www.liftwithstack.com` (today `http://liftwithstack.com` takes two hops).
- [ ] Settings → Firewall / Bot protection: confirm nothing challenges Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot or PerplexityBot.

## 2. Google Search Console

- [ ] Add a **Domain property** for `liftwithstack.com` (DNS TXT record at your registrar).
- [ ] Sitemaps → submit `https://www.liftwithstack.com/sitemap.xml`.
- [ ] URL Inspection on `/`, `/about`, one guide: note "Google-selected canonical" and "Crawled as".
- [ ] Pages report: export indexed / not indexed. Removals: none needed.
- [ ] Performance: export the last 3 months of queries and pages (the real baseline for `01`).
- [ ] If any `*.vercel.app` URL appears as indexed, it will drop after the next crawl once this branch is live.

## 3. Bing Webmaster Tools

`public/BingSiteAuth.xml` is already live, so the site may be verified already.

- [ ] Sign in, confirm the site, submit the sitemap.
- [ ] Note the IndexNow section shows the key as valid.
- [ ] Look for the AI Performance report (Copilot citations) and export what it shows.

## 4. Decisions

- [ ] **Training crawlers.** GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Meta-ExternalAgent and Amazonbot may use the public pages to train models today. Blocking them does not affect search or citations (those use different crawlers); allowing them does not guarantee recommendations. Keep, or tell me to block. `04-crawler-policy.md` has the table.
- [ ] **Analytics.** The site sends nothing today. To measure search and assistant referrals, enable Vercel Web Analytics and set `PROVIDER = "vercel"` in `lib/analytics.ts`; add one line to the Privacy Policy.
- [ ] **Facts to confirm:** minimum iOS version; that `com.liftwithstack.stack` is the App Store bundle id; any other official profiles (X, YouTube, TikTok) for `sameAs`.
- [ ] **"Stacker"** means a subscriber on the pricing block and a workout-sharing friend in the app. Pick one meaning before it spreads.

## 5. First benchmark run (30 minutes)

- [ ] Run the 36 queries in `09-search-and-ai-benchmark.md` on Google, ChatGPT, Claude and Perplexity; fill the log. That is the "before".

## 6. Off-site (nothing is sent without you)

`07-content-strategy.md` lists the plan: the App Store listing text and screenshots, a Product Hunt launch,
Apple-focused publications, genuine communities, a short press kit. No bought links, no planted posts, no
invented reviews.

## 7. Assets that would unlock roadmap pages

- [ ] A week Stack or all-time sculpture Story, and a few more share-card Stories, for a share-cards page.
- [ ] Two or three real routines you'd stand behind, for a small routine templates page with import links.
