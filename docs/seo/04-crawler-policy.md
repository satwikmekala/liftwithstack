# 04 — Crawler policy reference

All vendor pages fetched **10 Dec 2026**. Purpose categories:
**1** search indexing · **2** retrieval / citation index for AI answers · **3** model training · **4** user-initiated fetch · **5** action-taking agent.
"Robots?" = what the operator's own doc says. Tokens are matched case-insensitively (RFC 9309; Google robots.txt spec).

## 1. Reference table

| Agent (robots.txt token) | Operator | Cat. | Honours robots.txt? | Verification / IP ranges | Doc |
|---|---|---|---|---|---|
| `Googlebot` | Google | 1 (also feeds AI Overviews / AI Mode grounding) | Yes ("always obey") | rDNS `*.googlebot.com` / `*.geo.googlebot.com` + forward DNS; https://developers.google.com/static/crawling/ipranges/common-crawlers.json | https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers |
| `Googlebot-Image` | Google | 1 | Yes | as Googlebot | same |
| `Google-Extended` | Google | 3 + non-Search grounding (control token only, **no crawler/UA**) | n/a — read from robots.txt by existing Google crawlers | n/a | https://developers.google.com/crawling/docs/google-extended |
| `Google-CloudVertexBot` | Google | 2 (site-owner-requested crawls for Vertex AI Agents; "no effect on Google Search") | Yes | common-crawlers.json | google-common-crawlers (above) |
| `GoogleOther` | Google | generic research/one-off crawls | Yes | common-crawlers.json | same |
| `Google-Agent` | Google | 5 (agents on Google infra browsing/acting on user request) | User-triggered fetchers "generally ignore robots.txt" | https://developers.google.com/static/crawling/ipranges/user-triggered-agents.json; experimenting with Web Bot Auth identity `https://agent.bot.goog` | https://developers.google.com/search/docs/crawling-indexing/google-user-triggered-fetchers |
| `Google-GeminiNotebook` (replaces `Google-NotebookLM`) | Google | 4 | Generally ignores | user-triggered-fetchers(-google).json | same |
| `bingbot` | Microsoft | 1 + 2 (Bing index grounds Copilot / Bing AI summaries) | Yes (Bing states it respects robots.txt) | https://www.bing.com/toolbox/bingbot.json; tool https://www.bing.com/toolbox/verify-bingbot | Bing crawler help page is JS-only — **could not be fetched**; JSON verified live |
| `OAI-SearchBot` | OpenAI | 2 (ChatGPT search) | Yes — "use OAI-SearchBot in robots.txt for managing Search opt outs" | https://openai.com/searchbot.json | https://developers.openai.com/api/docs/bots |
| `ChatGPT-User` | OpenAI | 4 (ChatGPT / Custom GPT / GPT Actions) | "robots.txt rules may not apply"; not used for Search inclusion | https://openai.com/chatgpt-user.json | same |
| `GPTBot` | OpenAI | 3 | Yes (disallow = don't use for training) | https://openai.com/gptbot.json | same |
| `OAI-AdsBot` | OpenAI | ad landing-page safety (not training) | Not stated | https://openai.com/adsbot.json | same |
| ChatGPT agent / cloud browser (no robots token) | OpenAI | 5 | Not stated; "separate from OpenAI's web crawlers" | RFC 9421 signatures, `Signature-Agent: "https://chatgpt.com"`, keys at https://chatgpt.com/.well-known/http-message-signatures-directory | https://developers.openai.com/commerce/agent-access |
| `Claude-SearchBot` | Anthropic | 2 ("improve search result quality") | Yes (Anthropic bots honour robots.txt, incl. Crawl-delay) | https://claude.com/crawling/bots.json (live, creationTime 2026-12-08) | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler |
| `Claude-User` | Anthropic | 4 | Covered by the general "honour robots.txt" statement; disabling it stops retrieval for user queries | bots.json | same |
| `ClaudeBot` | Anthropic | 3 | Yes | bots.json | same |
| `anthropic-ai` | Anthropic (legacy) | — | **Not in current Anthropic doc** | — | — |
| `PerplexityBot` | Perplexity | 2 (search results; "not used to crawl content for AI foundation models") | Yes (recommends allowing) | https://www.perplexity.ai/perplexitybot.json | https://docs.perplexity.ai/guides/bots |
| `Perplexity-User` | Perplexity | 4 | "generally ignores robots.txt rules" | https://www.perplexity.ai/perplexity-user.json | same |
| `Applebot` | Apple | 1 (Spotlight/Siri/Safari) — data may also train Apple models | Yes; falls back to Googlebot rules if no Applebot rules; honours robots meta/X-Robots-Tag | rDNS `*.applebot.apple.com` + forward; https://search.developer.apple.com/applebot.json | https://support.apple.com/en-us/119829 |
| `Applebot-Extended` | Apple | 3 (control token; "does not crawl webpages") | n/a — governs use of Applebot data; not used in ranking | n/a | same |
| `CCBot` | Common Crawl | 3 (open dataset widely used for training) | Yes | rDNS `crawl.commoncrawl.org` + forward; https://index.commoncrawl.org/ccbot.json | https://commoncrawl.org/ccbot |
| `meta-externalagent` | Meta | 3 ("training foundation AI models or improving products by indexing content directly") | Yes (block via Disallow) | No IP list on page | https://developers.facebook.com/docs/sharing/webmasters/web-crawlers/ |
| `meta-webindexer` | Meta | 2 (cite/link in Meta AI) | Yes | — | same |
| `meta-externalfetcher` | Meta | 4 | "may bypass robots.txt rules" | — | same |
| `facebookexternalhit` | Meta | link previews | May bypass for security checks | — | same |
| `Amazonbot` | Amazon | 1/3 (improve products; "may train Amazon AI models") | Yes (REP; no crawl-delay) | https://developer.amazon.com/amazonbot/ip-addresses/ | https://developer.amazon.com/amazonbot |
| `Amzn-SearchBot` | Amazon | 2 (Alexa/search; not gen-AI training) | Yes; follows other search-bot rules if unnamed | https://developer.amazon.com/amazonbot/searchbot-ip-addresses/ | same |
| `Amzn-User` | Amazon | 4 | "may not follow all robots.txt directives" | https://developer.amazon.com/amazonbot/live-ip-addresses/ | same |
| `DuckAssistBot` | DuckDuckGo | 2 (real-time crawl for cited AI answers; "not used … to train AI models") | Yes (72 h to take effect; no effect on organic ranking) | https://duckduckgo.com/duckassistbot.json | https://duckduckgo.com/duckduckgo-help-pages/results/duckassistbot |
| `MistralAI-User` | Mistral | 4 | robots.txt controls it | https://mistral.ai/mistralai-user-ips.json | https://docs.mistral.ai/robots |
| `MistralAI-Index` | Mistral | 2 | (implied) | https://mistral.ai/mistralai-index-ips.json | same |
| `MistralAI-Training` | Mistral | 3 | Yes | none listed | same |
| `Coherebot` | Cohere | Cohere says it does not crawl for gen-AI training "at this time"; table lists no active bots | Yes | none | https://docs.cohere.com/docs/cohere-web-crawlers |
| `Bytespider` | ByteDance | reported as search/training (contested) | **Unverified** — official site (zhanzhang.toutiao.com) is a JS shell; only third-party sources, which conflict | — | none fetched |

## 2. What the vendor docs establish

| Statement | Evidence |
|---|---|
| Allowing a training crawler does **not** put you in search/AI answers. | OpenAI: "Each setting is independent"; ChatGPT search uses OAI-SearchBot, not GPTBot. Anthropic separates ClaudeBot (training) from Claude-SearchBot / Claude-User. Perplexity: PerplexityBot is for search, not training. Google: AI Overviews eligibility = indexed + snippet-eligible, unrelated to Google-Extended. |
| Blocking a training crawler does **not** block search crawling. | Google-Extended "doesn't impact a site's inclusion in Google Search nor is it used as a ranking signal". Apple: pages disallowing Applebot-Extended "can still be included in search results". OpenAI: disallow GPTBot while allowing OAI-SearchBot. DuckAssistBot opt-out doesn't affect organic ranking. |
| Removing from Google AI features specifically | Search Console "Search generative AI control" (not robots.txt), or `nosnippet` / `max-snippet` per page. |
| User-initiated fetchers may ignore robots.txt | Google user-triggered fetchers, ChatGPT-User, Perplexity-User, Amzn-User, meta-externalfetcher. |

## 3. Verifying real crawlers

1. **Reverse + forward DNS** (Google, Apple, Common Crawl): `host <ip>` → hostname must end in the documented domain (`googlebot.com`/`google.com`/`googleusercontent.com`, `applebot.apple.com`, `crawl.commoncrawl.org`) → `host <hostname>` must return the same IP. Source: https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot
2. **Published IP JSON** (Google ×5 files, Bing, OpenAI ×4, Anthropic, Perplexity ×2, Apple, Common Crawl, DuckDuckGo, Mistral, Amazon HTML lists): match source IP against CIDR prefixes. All JSON URLs above returned HTTP 200 on 10 Dec 2026.
3. **HTTP Message Signatures (RFC 9421 / Web Bot Auth)** for agents: OpenAI ChatGPT agent (documented); Google-Agent (experimental).
4. User-agent strings alone are spoofable — every vendor doc warns about this. On Vercel, the platform's bot verification can be used instead of hand-rolled checks.

## 4. Current policy vs documented tokens

Sources: live https://www.liftwithstack.com/robots.txt (fetched 10 Dec 2026) and `app/robots.ts`. They match.

**What it does:** group `*` → `Allow: /`, `Disallow: /r/`, `/i/`. A second group names 19 agents with the **identical** rules. Plus `Host:` and `Sitemap:` lines.

| Token in file | Status | Category |
|---|---|---|
| `GPTBot` | Correct | Training |
| `OAI-SearchBot` | Correct | Search/retrieval |
| `ChatGPT-User` | Correct (robots "may not apply") | User fetch |
| `ClaudeBot` | Correct | Training |
| `Claude-SearchBot` | Correct | Search/retrieval |
| `Claude-User` | Correct | User fetch |
| `anthropic-ai` | **Legacy/undocumented** — not in Anthropic's current doc. Harmless. | — |
| `PerplexityBot` | Correct | Search/retrieval |
| `Perplexity-User` | Correct (generally ignores robots) | User fetch |
| `Google-Extended` | Correct | Training + non-Search grounding |
| `Applebot` | Correct | Search (data may also train) |
| `Applebot-Extended` | Correct | Training (control token) |
| `Amazonbot` | Correct | Products / may train |
| `Bingbot` | Correct (case-insensitive match to `bingbot`) | Search + Copilot grounding |
| `DuckAssistBot` | Correct | Retrieval/citation |
| `Meta-ExternalAgent` | Correct (case-insensitive) | Training |
| `MistralAI-User` | Correct | User fetch |
| `CCBot` | Correct | Training (open dataset) |
| `cohere-ai` | **Not a documented Cohere token** (Cohere's doc only shows `Coherebot`). Harmless. | — |
| `Host:` line | **Not supported by Google** ("other fields … aren't supported"); RFC 9309 lets parsers ignore it. Emitted by Next.js `host` option. Harmless. | — |

**Documented tokens not named** (all currently fall through to `*`, i.e. allowed with the same `/r/`, `/i/` exclusions — no functional gap): `Googlebot`, `Google-CloudVertexBot`, `Amzn-SearchBot`, `Amzn-User`, `meta-webindexer`, `meta-externalfetcher`, `MistralAI-Index`, `MistralAI-Training`, `OAI-AdsBot`, `Bytespider`.

**Functional note:** because the named group repeats the `*` rules exactly, naming agents changes no crawler's behaviour today — it is a declaration only. If the named group ever diverges, remember a crawler obeys only its most specific group, so `/r/` and `/i/` must be repeated there (they currently are).

**Training vs search — choice for the founder (documented, not recommended either way):**

- Currently **allowed for training**: GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Meta-ExternalAgent, Amazonbot (and, by `*`, MistralAI-Training, Bytespider).
- Currently **allowed for search / AI citation**: Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot, Applebot, DuckAssistBot, (by `*`) Amzn-SearchBot, meta-webindexer, MistralAI-Index.
- Per vendor docs, the two sets can be set independently: disallowing the training set would not remove the site from the search set, and allowing training does not earn citations.
