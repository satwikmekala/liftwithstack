# 08 · Agent discoverability

Five different things, kept apart:

| | What it is | What Stack does |
| --- | --- | --- |
| 1 Search indexing | Googlebot, Bingbot, Applebot build indexes | Open; sitemap; canonical host only |
| 2 Retrieval and citation | OAI-SearchBot, Claude-SearchBot, PerplexityBot fetch pages to cite | Open; server-rendered facts on `/about` and guides |
| 3 Model training | GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot… | Allowed today (existing policy, the founder's choice). Does not affect 1 or 2 |
| 4 User-initiated fetches | ChatGPT-User, Claude-User, Perplexity-User act for a person | Open. Several operators say these may not follow robots.txt |
| 5 Agents that act | An assistant creating a routine for someone | Nothing public yet. Stack in ChatGPT is built but not submitted; it is not advertised |

## What exists

| Resource | Status | Evidence class |
| --- | --- | --- |
| Server-rendered HTML with headings, lists and real links on every page | Implemented, audited | Officially supported (how every engine reads a page) |
| `/about` as the definitive reference: what Stack is, who for, features, price, privacy, support, questions | Implemented | Established practice |
| `/llms.txt`, generated from `lib/facts.ts`: summary, at a glance, price, pages, features, questions, guides | Implemented (already existed; price and stale line fixed) | **Experimental.** A community proposal. Google says Search ignores it; no operator documents reading it on third-party sites. Kept because it is free to keep accurate |
| Native controls, accessible names, keyboard operation, live-region announcements in the demos | Implemented in Website 2.0; axe clean | Established practice; helps browser agents and assistive technology alike |

## Considered and not built

| Idea | Decision | Why |
| --- | --- | --- |
| Markdown copies of reference pages | Not built | `/llms.txt` already carries the same facts as Markdown from the same source. More copies are more places to drift and to de-duplicate |
| `/llms-full.txt` | Not built | The whole site's facts fit in `/llms.txt` (16 KB) |
| A public product-facts JSON endpoint | Not built | No consumer exists. JSON-LD on `/about` already is machine-readable product facts with stable identifiers. Revisit if an integration asks for it |
| Agent "action" endpoints, MCP discovery files, plugin manifests on the marketing site | Not built | Nothing public to act on. Inventing them for discoverability would be fake |

## The real journey an agent can support today

1. Find Stack for a query such as "workout tracker with private friends": `/guides/workout-tracker-with-friends`, `/about`.
2. Confirm facts: iPhone only, beta, price, offline, privacy (`/about`, `/llms.txt`).
3. Send the person to the verified destination: the beta request (Instagram DM) today; the App Store listing once `APP_STORE_URL` is set.
4. Bring a plan in: paste routine text into Stack (`/guides/chatgpt-workout-plan`). Shared routine links (`/r/…`) open in the app through Universal Links; they are personal and stay out of indexes.

When Stack in ChatGPT is approved: set `chatgptApp` to public, add its page and its line in `/llms.txt`, and extend step 4. The design for that page already exists under `/review/chatgpt` (previews only).
