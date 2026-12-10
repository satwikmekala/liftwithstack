#!/usr/bin/env node
/**
 * Deterministic SEO regression audit. Read-only: it only sends GET requests.
 *
 *   npm run seo:audit                      # against http://localhost:3000 (run `npx next start` first)
 *   npm run seo:audit -- https://www.liftwithstack.com
 *   npm run seo:audit -- <preview url> --preview     # expects noindex on a non-canonical host
 *
 * The sitemap is the list of pages. Nothing here depends on rankings, AI answers or any
 * third-party service, so it is safe to run in CI. Exit code 1 when a check fails.
 */
const CANONICAL = "https://www.liftwithstack.com";
const args = process.argv.slice(2);
const BASE = (args.find((arg) => arg.startsWith("http")) ?? "http://localhost:3000").replace(/\/$/, "");
const PREVIEW = args.includes("--preview");
const UA = "Mozilla/5.0 (compatible; StackSeoAudit/1.0; +https://www.liftwithstack.com/about)";
/** Words that must never reach a production page, feed or file until their feature is public. */
const GATED = [/Smart Stacking/, /preview-ribbon/, /DESIGN REVIEW/, /Cheered on by/, /ANI’S PHONE/, /Barbell Squat PR/, /Apple Watch/];
const PRIVATE_PATHS = ["/review", "/review/opening-a", "/review/circle-c", "/review/chatgpt", "/review/smart-stacking"];

const results = [];
const check = (name, pass, detail = "") => { results.push({ name, pass, detail }); if (!pass || process.env.VERBOSE) console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  — ${detail}` : ""}`); };
const warn = (name, detail) => console.log(`WARN  ${name}  — ${detail}`);
const get = (path, init = {}) => fetch(path.startsWith("http") ? path : BASE + path, { redirect: "manual", headers: { "user-agent": UA, accept: "text/html,*/*" }, ...init });
const pick = (html, re) => (html.match(re) || [])[1];
const decode = (text = "") => text.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const visible = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");

// ── robots.txt ──────────────────────────────────────────────────────────────
const robots = await (await get("/robots.txt")).text();
check("robots.txt names the canonical sitemap", new RegExp(`Sitemap: ${CANONICAL}/sitemap\\.xml`, "i").test(robots));
check("robots.txt keeps personal links out (/r/, /i/)", /Disallow: \/r\//.test(robots) && /Disallow: \/i\//.test(robots));
check("robots.txt does not block the site", !/^Disallow: \/\s*$/m.test(robots));
for (const agent of ["Googlebot", "Bingbot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot", "Applebot"]) {
  // Allowed either by name or by the * group; never disallowed by name.
  const group = robots.split(/\n\s*\n/).find((block) => new RegExp(`User-Agent: ${agent}\\b`, "i").test(block));
  check(`robots.txt lets ${agent} in`, !group || !/^Disallow: \/\s*$/m.test(group));
}

// ── sitemap ─────────────────────────────────────────────────────────────────
const sitemapResponse = await get("/sitemap.xml");
const sitemap = await sitemapResponse.text();
const entries = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => ({ loc: m[1], lastmod: m[2] }));
check("sitemap.xml is served as XML with pages", sitemapResponse.status === 200 && entries.length >= 5, `${entries.length} URLs`);
check("every sitemap URL is on the canonical host", entries.every((e) => e.loc.startsWith(CANONICAL)), entries.filter((e) => !e.loc.startsWith(CANONICAL)).map((e) => e.loc).join(", "));
check("no sitemap URL is private, a review route or a duplicate", entries.every((e) => !/\/(r|i|review|staging)(\/|$)/.test(new URL(e.loc).pathname)) && new Set(entries.map((e) => e.loc)).size === entries.length);
check("every sitemap URL has a lastmod, and they are not all the same day", entries.every((e) => e.lastmod) && new Set(entries.map((e) => e.lastmod?.slice(0, 10))).size > 1, [...new Set(entries.map((e) => e.lastmod?.slice(0, 10)))].join(", "));
const paths = entries.map((e) => new URL(e.loc).pathname);

// ── every page in the sitemap ───────────────────────────────────────────────
const pages = [];
const links = new Set();
for (const path of paths) {
  const response = await get(path);
  const html = response.status === 200 ? await response.text() : "";
  const page = { path, status: response.status, html, title: decode(pick(html, /<title>([^<]*)<\/title>/)), description: decode(pick(html, /<meta name="description" content="([^"]*)"/)) };
  pages.push(page);
  check(`${path} returns 200 without redirecting`, response.status === 200, `status ${response.status}`);
  if (!html) continue;
  const canonical = pick(html, /<link rel="canonical" href="([^"]+)"/);
  const expected = CANONICAL + (path === "/" ? "" : path);
  check(`${path} canonical points to itself`, canonical === expected || canonical === `${expected}/`, canonical ?? "missing");
  check(`${path} is indexable (no noindex meta)`, !/<meta name="robots" content="[^"]*noindex/.test(html));
  check(`${path} has exactly one h1`, (html.match(/<h1\b/g) || []).length === 1, `${(html.match(/<h1\b/g) || []).length} found`);
  check(`${path} declares its language`, /<html[^>]* lang="en/.test(html));
  check(`${path} has a title and a description`, Boolean(page.title) && Boolean(page.description));
  if (page.description && (page.description.length > 165 || page.description.length < 50)) warn(`${path} description length`, `${page.description.length} characters (aim for 50–160)`);
  if (page.title && page.title.length > 65) warn(`${path} title length`, `${page.title.length} characters`);
  check(`${path} has Open Graph title, description and image`, /property="og:title"/.test(html) && /property="og:description"/.test(html) && /property="og:image" content="https:\/\/www\.liftwithstack\.com\//.test(html));
  // Structured data: parses, and articles carry real dates.
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } });
  check(`${path} structured data parses`, blocks.every(Boolean), `${blocks.length} block(s)`);
  const nodes = blocks.filter(Boolean).flatMap((block) => block["@graph"] ?? [block]);
  const types = nodes.flatMap((node) => [].concat(node["@type"]));
  for (const node of nodes.filter((n) => [].concat(n["@type"]).includes("Article"))) check(`${path} Article has datePublished and dateModified`, /^\d{4}-\d\d-\d\d/.test(node.datePublished ?? "") && /^\d{4}-\d\d-\d\d/.test(node.dateModified ?? ""));
  check(`${path} structured data never states a rating, review or price`, !nodes.some((n) => n.aggregateRating || n.review || n.offers), types.join(","));
  for (const node of nodes.filter((n) => [].concat(n["@type"]).includes("FAQPage"))) {
    const missing = node.mainEntity.filter((q) => !decode(visible(html)).includes(q.name));
    check(`${path} every FAQ question in structured data is visible on the page`, missing.length === 0, missing.map((q) => q.name).slice(0, 2).join(" | "));
  }
  if (path !== "/" && !["/privacy", "/terms", "/support"].includes(path)) check(`${path} has a breadcrumb in structured data`, types.includes("BreadcrumbList"));
  // Headings: no level skipped on the way down.
  const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  const skip = levels.findIndex((level, index) => index > 0 && level > levels[index - 1] + 1);
  if (skip > 0) warn(`${path} heading order`, `h${levels[skip - 1]} is followed by h${levels[skip]}`);
  // Images: every one has an alt attribute (empty is right for decoration).
  const images = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  check(`${path} every image has an alt attribute`, images.every((tag) => /\balt=/.test(tag)), `${images.filter((tag) => !/\balt=/.test(tag)).length} without`);
  for (const gated of GATED) if (!PREVIEW) check(`${path} shows nothing unreleased (${gated.source})`, !gated.test(visible(html)));
  for (const m of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)) if (!/^\/(r|i)\//.test(m[1])) links.add(m[1]);
}
const titles = pages.map((p) => p.title);
const descriptions = pages.map((p) => p.description);
check("every page has its own title", new Set(titles).size === titles.length, titles.filter((t, i) => titles.indexOf(t) !== i).join(" | "));
check("every page has its own description", new Set(descriptions).size === descriptions.length);

// ── the home page states the product in plain HTML (no scripts, no WebGL, no clicks) ─────────
const home = decode(visible(pages.find((p) => p.path === "/")?.html ?? "")).replace(/<[^>]+>/g, " ");
for (const fact of [/iPhone/, /Every workout\s+stacks up/, /Log your lifts/, /Lift effortlessly/, /See your progress/, /Grow together/, /Your Stack/, /Body Map|muscle/i, /friends/i, /Privacy Policy/])
  check(`home page HTML says: ${fact.source}`, fact.test(home));

// ── internal links ─────────────────────────────────────────────────────────
for (const link of [...links].sort()) {
  const response = await get(link);
  check(`internal link ${link} resolves`, response.status === 200, `status ${response.status}${response.headers.get("location") ? ` → ${response.headers.get("location")}` : ""}`);
}
const orphans = paths.filter((path) => path !== "/" && !links.has(path));
check("no page in the sitemap is an orphan", orphans.length === 0, orphans.join(", "));

// ── things that must not be public ──────────────────────────────────────────
if (!PREVIEW) for (const path of PRIVATE_PATHS) check(`${path} is not published`, (await get(path)).status === 404);
const missing = await get("/this-page-does-not-exist");
const missingHtml = await missing.text();
check("an unknown URL is a real 404", missing.status === 404);
check("the 404 page does not claim another page as canonical", !/<link rel="canonical"/.test(missingHtml), pick(missingHtml, /<link rel="canonical" href="([^"]+)"/) ?? "");

// ── host isolation: only the canonical host may be indexed ─────────────────
const host = new URL(BASE).host;
const xRobots = (await get("/")).headers.get("x-robots-tag") ?? "";
if (host === new URL(CANONICAL).host) check("the canonical host sends no noindex header", !/noindex/.test(xRobots), xRobots);
else if (!/^localhost|^127\./.test(host)) check("a non-canonical host sends X-Robots-Tag: noindex", /noindex/.test(xRobots), xRobots || "header missing");

// ── agent-readable files ───────────────────────────────────────────────────
const llmsResponse = await get("/llms.txt");
const llms = await llmsResponse.text();
check("/llms.txt is served as UTF-8 text", llmsResponse.status === 200 && /text\/(markdown|plain); ?charset=utf-8/i.test(llmsResponse.headers.get("content-type") ?? ""), llmsResponse.headers.get("content-type") ?? "");
check("/llms.txt follows the proposal's shape (H1, summary, linked sections)", /^# Stack\n\n> /.test(llms) && /\n## /.test(llms));
const llmsLinks = [...llms.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map((m) => m[1]);
check("/llms.txt links only to pages in the sitemap", llmsLinks.filter((url) => url.startsWith(CANONICAL)).every((url) => entries.some((e) => e.loc.replace(/\/$/, "") === url.replace(/\/$/, ""))), llmsLinks.filter((url) => url.startsWith(CANONICAL) && !entries.some((e) => e.loc.replace(/\/$/, "") === url.replace(/\/$/, ""))).join(", "));
for (const gated of GATED) check(`/llms.txt says nothing unreleased (${gated.source})`, !gated.test(llms));
const homeHasPrice = /₹\s?\d/.test(home);
check("/llms.txt and the home page agree on whether a price is public", homeHasPrice === /₹\s?\d/.test(llms), `home ${homeHasPrice}, llms ${/₹\s?\d/.test(llms)}`);

// ── IndexNow key ───────────────────────────────────────────────────────────
const keyFile = "cddb44337311da55d4f218d2771894c2";
const keyResponse = await get(`/${keyFile}.txt`);
check("the IndexNow key file is reachable and contains its key", keyResponse.status === 200 && (await keyResponse.text()).trim() === keyFile);

// ── caching ────────────────────────────────────────────────────────────────
const cache = (await get("/about")).headers.get("cache-control") ?? "";
if (!/^localhost|^127\./.test(host)) check("public pages are publicly cacheable", /public/.test(cache) && !/no-store|private/.test(cache), cache);

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed against ${BASE}${failed.length ? `\nFailed: ${failed.map((r) => r.name).join("; ")}` : ""}`);
process.exit(failed.length ? 1 : 0);
