# 11 · Release checklist

Nothing merges or deploys without the founder's approval.

## Before merging

- [ ] Founder reads the four guides and the two new About sections (price; privacy and support).
- [ ] Founder confirms the Hevy "move or stay" wording is fair.
- [ ] `npm test` (38), `npm run lint`, `npx next build` pass.
- [ ] `npx next start` then `npm run seo:audit` → all checks pass.

## Right after the production deploy

- [ ] `npm run seo:audit -- https://www.liftwithstack.com` → all pass, and "the canonical host sends no noindex header".
- [ ] `npm run seo:audit -- https://liftwithstack.vercel.app --preview` → "a non-canonical host sends X-Robots-Tag: noindex" passes. Repeat for `-app`, `-bkpr`, `-z9sd` if those projects still exist.
- [ ] `curl -sI https://www.liftwithstack.com/ | grep -i x-robots` prints nothing.
- [ ] `npm run seo:indexnow -- --since c24649b` (review the list), then add `--send`.
- [ ] Search Console and Bing: resubmit `sitemap.xml`; inspect `/`, `/about`, `/guides/chatgpt-workout-plan`.
- [ ] Share a guide link in a chat app to see its own preview image.

## Each time content changes

- [ ] Update that page's `updated` date (`PAGES` in `lib/facts.ts`, or the guide's `updated`), not everything's.
- [ ] `npm run seo:audit`; after deploy, `npm run seo:indexnow -- --since <last production commit> --send`.

## At the App Store launch

Follow "At the App Store launch" in `05-product-entity-and-facts.md`.

## Monthly

- [ ] Run the benchmark in `09-search-and-ai-benchmark.md` and add rows to its log.
- [ ] Search Console and Bing: indexing, queries, the AI reports where offered.
- [ ] Re-check competitor facts quoted in the Hevy guide (dated December 2026).
