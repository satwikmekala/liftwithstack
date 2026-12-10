# 02 — Research and evidence (official guidance)

Scope: liftwithstack.com (Next.js marketing site for Stack, an iPhone strength-training app in TestFlight beta).
All sources fetched on **10 Dec 2026**. Classifications:

- **OS** = Officially supported (documented by the operator of the system)
- **IP** = Established industry practice (widely used, not a ranking/eligibility promise)
- **EX** = Experimental (preview/beta or proposed standard with partial uptake)
- **US** = Unsupported / speculative (no operator documents it doing anything)

Rule of thumb carried through this file: **valid schema.org markup ≠ rich-result eligibility ≠ AI citation.**

---

## 1. Google Search Central

### 1.1 Crawling, indexing, robots.txt

| Finding | Class | Source |
|---|---|---|
| Google reads only `user-agent`, `allow`, `disallow`, `sitemap`; "other fields such as crawl-delay aren't supported" (so `Host:` is ignored). | OS | https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt |
| User-agent matching is case-insensitive; paths are case-sensitive. Each crawler obeys **one** group (most specific match); `*` rules are not merged into a named group. Several `user-agent` lines may share one rule block. | OS | same |
| robots.txt controls crawling, not indexing; a disallowed URL can still be indexed without content. 500 KiB limit; cached up to 24 h. | OS | same |
| RFC 9309: product tokens matched case-insensitively; groups for the same agent are combined; fall back to `*` if no group matches; unknown records MAY be interpreted but must not break parsing. | OS (IETF standard) | https://www.rfc-editor.org/rfc/rfc9309.html |

### 1.2 JavaScript SEO

| Finding | Class | Source |
|---|---|---|
| Google processes JS apps in three phases (crawl → render queue → index); rendering can lag. | OS | https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics |
| Server-side rendering / pre-rendering recommended — faster, and "not all bots can run JavaScript" (relevant: most AI fetchers do not execute JS). | OS | same |
| A `noindex` in the initial HTML may cause Google to skip rendering; don't add/remove `noindex` with JS. | OS | same |
| Canonical should be in the HTML; if JS sets one it must match the HTML one, and only one canonical per page. | OS | same |
| Only `<a href>` links are followed; use History API routes, not `#/` fragments. SPAs should avoid soft-404s (return real 404 or inject `noindex`). | OS | same |

### 1.3 Canonicalization

| Finding | Class | Source |
|---|---|---|
| Strength order: redirects (strong) > `rel=canonical` HTML/HTTP header (strong) > sitemap inclusion (weak). Combining signals helps. Google may still choose another URL. | OS | https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls |
| Use absolute URLs; self-referencing canonical on canonical pages; don't use robots.txt or `noindex` for canonicalization; don't send conflicting signals (sitemap vs canonical); link internally to the canonical. | OS | same |

### 1.4 Robots meta / X-Robots-Tag

| Rule | Effect (Google) | Class |
|---|---|---|
| `noindex` | Removed from results. Only seen if the URL is **not** blocked in robots.txt. | OS |
| `nosnippet` | No text snippet; **also prevents content being used as direct input for AI Overviews and AI Mode.** | OS |
| `max-snippet:[n]` | Caps snippet length; **also limits content used as direct input for AI Overviews/AI Mode**; `0` = nosnippet. | OS |
| `data-nosnippet` (on `span`/`div`/`section`) | Excludes that text from snippets. Page doesn't explicitly mention AI features for this attribute. | OS |
| `max-image-preview`, `max-video-preview`, `indexifembedded`, `unavailable_after`, `noimageindex`, `notranslate` | As named. | OS |
| `noarchive`, `nocache`, `nositelinkssearchbox` | **Ignored by Google Search.** (Bing uses NOARCHIVE/NOCACHE — see §2.) | OS |

Source: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag

### 1.5 Sitemaps

| Finding | Class | Source |
|---|---|---|
| `lastmod` is used only if "consistently and verifiably … accurate"; copyright-date changes don't count; time needs a zone offset. | OS | https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap |
| "Google ignores `<priority>` and `<changefreq>` values." | OS | same |
| Limits: 50 MB uncompressed / 50,000 URLs per file; absolute URLs; submit via Search Console, API, or `Sitemap:` line in robots.txt. No ping endpoint documented. | OS | same |
| Site observation (10 Dec 2026): live sitemap has 10 URLs, 7 with `lastmod` = 2026-12-10 and 3 with 2026-12-09, plus `changefreq`/`priority`. If these dates come from build time rather than real content edits, Google may stop trusting them. | — | https://www.liftwithstack.com/sitemap.xml |

### 1.6 Title links and snippets

| Finding | Class | Source |
|---|---|---|
| Title-link sources: `<title>`, main visual title/`<h1>`, `og:title`, prominent text, anchor text, `WebSite` structured data. Keep titles unique, descriptive, concise; brand with a separator. | OS | https://developers.google.com/search/docs/appearance/title-link |
| Snippets "are primarily created from the page content itself"; meta description used when more accurate. No length limit; unique per page. | OS | https://developers.google.com/search/docs/appearance/snippet |
| Site name: `WebSite` markup on the home page only, required `name` + `url`, optional `alternateName`; `www` treated as domain-level. | OS | https://developers.google.com/search/docs/appearance/site-names |

### 1.7 Structured data

| Finding | Class | Source |
|---|---|---|
| JSON-LD recommended; mark up only visible content; no misleading markup (e.g. fake reviews); missing required props = not eligible; problems can bring a manual action that removes rich-result eligibility. "Google does not guarantee that your structured data will show up." | OS | https://developers.google.com/search/docs/appearance/structured-data/sd-policies |
| Current gallery (25 features) includes Article, Breadcrumb, Organization, Profile page, Review snippet, **Software app**, Video, Q&A, Discussion forum, etc. **FAQ and HowTo are not listed.** | OS | https://developers.google.com/search/docs/appearance/structured-data/search-gallery |
| **Software app rich result**: types `SoftwareApplication`, `MobileApplication`, `WebApplication`. Required: `name`, `offers.price` (`0` if free), and **one of `aggregateRating` or `review`**. Recommended: `applicationCategory`, `operatingSystem`. Implication for Stack: with no genuine public ratings/reviews and no App Store listing, the page is **not eligible**; markup is still valid as entity description. Never invent ratings. | OS | https://developers.google.com/search/docs/appearance/structured-data/software-app |
| **FAQ rich result is gone**: "no longer appear in Google Search starting May 7, 2026"; docs say it "is no longer shown". (The earlier gov/health-only restriction is moot.) `FAQPage` markup remains valid schema.org but earns no Google rich result. | OS | https://developers.google.com/search/docs/appearance/structured-data/faqpage |
| **Organization**: home page or About page; no required props; recommended `name`, `alternateName`, `url`, `logo` (≥112×112 px, crawlable, looks right on white), `sameAs`. Name should match site name. | OS | https://developers.google.com/search/docs/appearance/structured-data/organization |
| **BreadcrumbList**: `itemListElement` with ≥2 `ListItem` (`position`, `name`, `item`; last item may omit `item`). Doc says the feature "is available on desktop". | OS | https://developers.google.com/search/docs/appearance/structured-data/breadcrumb |
| **Article**: `Article`/`NewsArticle`/`BlogPosting`; no required props; recommended `author` (Person/Organization with `name` + `url`), `datePublished`/`dateModified` (ISO 8601 with TZ), `headline`, `image` (multiple ratios, ≥50K px). | OS | https://developers.google.com/search/docs/appearance/structured-data/article |

### 1.8 Image SEO

| Finding | Class | Source |
|---|---|---|
| Use `<img src>` (CSS backgrounds not indexed); `srcset`/`<picture>` with `src` fallback; supported formats incl. WebP/AVIF/SVG; descriptive filenames + specific alt text; images near relevant text; stable image URLs; preferred image via `primaryImageOfPage`, `image` property, or `og:image` (avoid logos/text-heavy images); image sitemaps optional. | OS | https://developers.google.com/search/docs/appearance/google-images |

### 1.9 AI features (AI Overviews / AI Mode) and controls

| Finding | Class | Source |
|---|---|---|
| AI features are built on core ranking; use grounding + query fan-out from the Search index. Eligibility: page **indexed and eligible to show with a snippet**, and site not excluded via the Search Console control. No guarantee. | OS | https://developers.google.com/search/docs/appearance/ai-features |
| "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add." | OS | same |
| On llms.txt / "special" files: you don't need new machine-readable files, AI text files, markup or Markdown; creating them "will neither harm nor help" — "Google Search ignores" them. No need to chunk/rewrite content for AI. | OS | same |
| Search Console has a Generative AI performance report and Insights for AI Overviews/AI Mode. | OS | same |
| **Search generative AI control** (Search Console): excludes a site from AI Overviews, AI Mode and Discover gen-AI features; not a ranking signal for regular Search; does not limit training. Rolled out worldwide as of 31 Aug 2026. | OS | https://support.google.com/webmasters/answer/16908024?hl=en |
| **Google-Extended**: robots.txt token only (no separate UA). Controls training of future foundation models and grounding "aside from Search and other Search services". Does **not** affect Search inclusion or ranking. Google plans to support `user-agent: __usage_ai-training` in early 2027. | OS (token) / EX (`__usage_ai-training`, announced not live) | https://developers.google.com/crawling/docs/google-extended |
| Note: the old URL `developers.google.com/search/docs/crawling-indexing/google-extended` returns **404**; the doc moved to the URL above. | — | — |

### 1.10 Search Console verification

| Method | URL-prefix | Domain property |
|---|---|---|
| HTML file upload | Yes | No |
| HTML `<meta>` tag | Yes | No |
| Google Analytics / Tag Manager | Yes | No |
| DNS TXT record | Yes | **Yes (only method)** |

Source (OS): https://support.google.com/webmasters/answer/9008080

---

## 2. Bing / Microsoft

| Finding | Class | Source |
|---|---|---|
| Bing Webmaster Guidelines page (`/webmasters/help/webmaster-guidelines-30fba23a`) is client-rendered; **could not be fetched** (HTML shell only). Guidance below is from official Bing blog posts. | — | https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a |
| `lastmod` should reflect "the true last modification time of the page content", is "a key signal" for recrawl; "changefreq and priority are ignored by Bing". Reference sitemap in robots.txt or submit in Bing Webmaster Tools; pair sitemaps with IndexNow. (Jul 2025) | OS | https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search |
| **AI Performance report** (public preview, 10 Feb 2026): Total Citations, Average Cited Pages, sample of grounding queries, page-level citations, trend — across Microsoft Copilot, AI summaries in Bing, and select partners. No click data. Bing says it respects robots.txt and other controls. Advice: depth, clear headings/tables/FAQ sections, evidence, freshness, cross-format consistency, IndexNow. | EX (preview) | https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview |
| Content-usage controls for Bing Chat/Copilot: `NOCACHE` / `NOARCHIVE` meta (Sep 2023 announcement). Current guideline wording could not be fetched directly; secondary reports say NOARCHIVE keeps content out of Copilot answers/grounding and NOCACHE limits to URL/title/snippet. Treat exact current semantics as **unverified**. | OS (2023) / unverified current | https://blogs.bing.com/webmaster/september-2023/Announcing-new-options-for-webmasters-to-control-usage-of-their-content-in-Bing-Chat |
| Bingbot verification: public IP JSON `https://www.bing.com/toolbox/bingbot.json` (live, 200) and Verify Bingbot tool `https://www.bing.com/toolbox/verify-bingbot`. | OS | (JSON fetched directly) |

### 2.1 IndexNow

| Item | Spec | Class |
|---|---|---|
| Key | 8–128 chars, `a-z A-Z 0-9 -` | OS |
| Key file | `https://<host>/<key>.txt` (UTF-8, contains the key) at root — recommended; or elsewhere + `keyLocation` param (then only URLs under that path are covered) | OS |
| Single URL | `GET https://<engine>/indexnow?url=<encoded>&key=<key>` | OS |
| Batch | `POST /indexnow`, `Content-Type: application/json; charset=utf-8`, body `{host, key, keyLocation?, urlList}`; **up to 10,000 URLs per POST** | OS |
| Host | URLs must belong to `host`, else 422 | OS |
| Responses | 200 received · 202 key validation pending · 400 bad format · 403 key invalid · 422 host/key mismatch · 429 too many requests | OS |
| Sharing | Participating engines share submissions with each other — submit to one | OS |
| Participants (searchengines.json) | Bing, Yandex, Seznam, Naver, Yep, Internet Archive, Amazonbot. **Google is not a participant.** | OS |

Sources: https://www.indexnow.org/documentation · https://www.indexnow.org/searchengines.json

---

## 3. Schema.org (V30.1)

| Type | Hierarchy / note | Google rich result? |
|---|---|---|
| `WebSite` | CreativeWork > WebSite | Site name (home page) |
| `Organization` | Thing > Organization | Organization knowledge (logo, etc.) |
| `Person` | Thing > Person | Via ProfilePage / Article author only |
| `SoftwareApplication` | CreativeWork > SoftwareApplication | Software app — needs price + rating/review |
| `MobileApplication` | CreativeWork > SoftwareApplication > MobileApplication | Same as above; more specific for an iPhone app |
| `WebPage` | CreativeWork > WebPage ("every web page is implicitly … WebPage") | None by itself |
| `Article` | CreativeWork > Article | Article (enhanced appearance) |
| `LearningResource` | CreativeWork > LearningResource | **None** (Google uses Course/Education Q&A instead) |
| `BreadcrumbList` | ItemList > BreadcrumbList | Breadcrumb (desktop) |
| `FAQPage` | CreativeWork > WebPage > FAQPage | **None since 7 May 2026** |

Valid schema.org ≠ eligibility: Google only renders the features in its gallery, only when required properties are present and content is visible. Sources: https://schema.org/MobileApplication · https://schema.org/FAQPage · https://schema.org/LearningResource · https://schema.org/WebPage · https://schema.org/docs/releases.html

---

## 4. Core Web Vitals (web.dev)

| Metric | Good | Needs improvement | Poor |
|---|---|---|---|
| LCP | ≤ 2.5 s | 2.5–4 s | > 4 s |
| INP | ≤ 200 ms | 200–500 ms | > 500 ms |
| CLS | ≤ 0.1 | 0.1–0.25 | > 0.25 |

- Assessed at the **75th percentile** of page loads, mobile and desktop separately. (OS)
- **Field** (real users): CrUX, PageSpeed Insights, Search Console CWV report. **Lab**: Lighthouse, DevTools — Lighthouse can't measure INP; uses TBT as proxy. A low-traffic site may have no CrUX field data, leaving only lab data. (OS)

Sources: https://web.dev/articles/vitals · https://web.dev/articles/defining-core-web-vitals-thresholds

---

## 5. llms.txt and Markdown alternates

| Finding | Class | Source |
|---|---|---|
| llms.txt: Markdown file at site root; only required element is an H1; then optional blockquote summary, free text, H2 sections of `[name](url): notes` link lists. Proposed by Jeremy Howard, 3 Sep 2024; page calls itself "an informal overview", "open for community input". | EX (community proposal) | https://llmstxt.org/ |
| Markdown alternate convention: same URL + `.md` (e.g. `page.html.md`, or `index.md` for directory URLs). | EX | same |
| **Google**: Search ignores llms.txt; neither helps nor hurts. | OS (negative) | https://developers.google.com/search/docs/appearance/ai-features |
| **OpenAI** crawler doc: no statement that GPTBot/OAI-SearchBot/ChatGPT-User read site llms.txt. OpenAI only *publishes* an llms.txt and `.md` versions of its own docs. | US (consumption) | https://developers.openai.com/api/docs/bots |
| **Anthropic** crawler article: no mention of llms.txt. | US (consumption) | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler |
| **Perplexity** crawler doc: no statement its bots consume llms.txt; it only publishes one for its own docs ("For AI agents…"). | US (consumption) | https://docs.perplexity.ai/guides/bots |
| Content negotiation (`Accept: text/markdown`) to serve Markdown to agents: no operator documents requesting it. | US | — |

**Honest status:** llms.txt is a low-cost, harmless proposal used by documentation sites and some agent tooling (an agent that is pointed at it can read it), but **no major search/AI provider documents consuming it for crawling, ranking or citation**, and Google explicitly says it ignores it. Stack already serves `/llms.txt` (`text/markdown`, 200). Keep it accurate if kept; do not expect measurable visibility from it.
