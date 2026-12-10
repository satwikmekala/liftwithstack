import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

/** Search and agent discoverability: the deterministic rules, checked on the built site. */
async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `seo-${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}
const text = async (path) => (await render(path)).text();
const graph = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])["@graph"]);
const decode = (value = "") => value.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
const GUIDES = ["choosing-a-workout-tracker", "workout-tracker-with-friends", "switch-from-hevy", "chatgpt-workout-plan"];
const PAGES = ["/", "/about", "/guides", ...GUIDES.map((slug) => `/guides/${slug}`), "/science", "/support", "/privacy", "/terms"];

test("the sitemap lists exactly the public pages, each with its own content date", async () => {
  const xml = await text("/sitemap.xml");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  assert.deepEqual([...urls].sort(), [...PAGES].sort());
  assert.ok(!/changefreq|priority/.test(xml), "changefreq and priority are ignored by search engines, so they are not sent");
  const dates = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1].slice(0, 10));
  assert.equal(dates.length, urls.length);
  assert.ok(new Set(dates).size >= 3, "pages changed on different days carry different dates");
  assert.ok(!/\/(r|i|review|staging)\//.test(xml));
});

test("every page has a self-canonical, one h1, and a unique title and description at snippet length", async () => {
  const seen = { titles: new Set(), descriptions: new Set() };
  for (const path of PAGES) {
    const html = await text(path);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(canonical?.replace(/\/$/, ""), `https://www.liftwithstack.com${path === "/" ? "" : path}`, `${path} canonical`);
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${path} h1`);
    const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1]);
    const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1]);
    assert.ok(title && title.length <= 65, `${path} title is ${title?.length} characters`);
    assert.ok(description && description.length >= 50 && description.length <= 160, `${path} description is ${description?.length} characters`);
    assert.ok(!seen.titles.has(title) && !seen.descriptions.has(description), `${path} repeats another page's title or description`);
    seen.titles.add(title); seen.descriptions.add(description);
    assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(html), `${path} is indexable`);
  }
});

test("a missing page is a real 404 and claims no canonical", async () => {
  const response = await render("/no-such-page");
  assert.equal(response.status, 404);
  assert.ok(!/<link rel="canonical"/.test(await response.text()));
});

test("only the canonical host can be indexed: every other host gets X-Robots-Tag noindex", () => {
  const config = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
  const rule = config.headers.find((item) => item.source === "/(.*)" && item.missing);
  assert.deepEqual(rule.missing, [{ type: "host", value: "www.liftwithstack.com" }]);
  assert.deepEqual(rule.headers, [{ key: "X-Robots-Tag", value: "noindex" }]);
  // Nothing sends noindex to the canonical host itself.
  assert.ok(config.headers.filter((item) => !item.missing && !/^\/(r|i|staging)\b/.test(item.source)).every((item) => !item.headers.some((header) => /noindex/.test(header.value))));
  for (const source of ["/r/:path*", "/i/:path*"]) assert.ok(config.headers.find((item) => item.source === source).headers.some((header) => header.key === "X-Robots-Tag"));
});

test("guides are dated articles with breadcrumbs and their own social image", async () => {
  for (const slug of GUIDES) {
    const html = await text(`/guides/${slug}`);
    const nodes = graph(html);
    const article = nodes.find((node) => node["@type"] === "Article");
    assert.match(article.datePublished, /^\d{4}-\d\d-\d\d$/);
    assert.ok(article.dateModified >= article.datePublished);
    assert.ok(html.includes(`dateTime="${article.dateModified}"`), "the visible Last updated date is the article's own");
    const crumbs = nodes.find((node) => node["@type"] === "BreadcrumbList");
    assert.deepEqual(crumbs.itemListElement.map((item) => item.item), ["https://www.liftwithstack.com/", "https://www.liftwithstack.com/guides", `https://www.liftwithstack.com/guides/${slug}`]);
    assert.match(html, new RegExp(`property="og:image" content="https://www\\.liftwithstack\\.com/og/guide-${slug}\\.png"`));
    assert.ok(existsSync(new URL(`../public/og/guide-${slug}.png`, import.meta.url)));
    for (const other of GUIDES.filter((item) => item !== slug)) assert.match(html, new RegExp(`href="/guides/${other}"`), "guides link to each other");
  }
  const science = graph(await text("/science"));
  assert.ok(science.some((node) => node["@type"] === "BreadcrumbList"));
  assert.equal(science.find((node) => [].concat(node["@type"]).includes("Article")).datePublished, "2026-10-30");
});

test("the ChatGPT guide only claims what the app does: pasted text, no connection", async () => {
  const html = (await text("/guides/chatgpt-workout-plan")).replace(/<script[\s\S]*?<\/script>/g, "");
  assert.match(html, /Stack doesn’t connect to ChatGPT/);
  assert.match(html, /Paste my routine/);
  assert.ok(!/ChatGPT (app|plugin|integration)|Stack in ChatGPT|MCP/i.test(html));
});

test("structured data names one organisation, never a rating, review or price, and FAQ answers are on the page", async () => {
  for (const path of ["/", "/about", "/guides", "/guides/switch-from-hevy", "/science"]) {
    const html = await text(path);
    const nodes = graph(html);
    assert.equal(nodes.filter((node) => node["@type"] === "Organization").length, 1, path);
    assert.ok(nodes.every((node) => !node.aggregateRating && !node.review && !node.offers), `${path} states no rating, review or offer`);
    const visible = decode(html.replace(/<script[\s\S]*?<\/script>/g, ""));
    for (const faq of nodes.filter((node) => node["@type"] === "FAQPage")) for (const question of faq.mainEntity) assert.ok(visible.includes(question.name), `${path}: ${question.name}`);
  }
  const organisation = graph(await text("/")).find((node) => node["@type"] === "Organization");
  assert.equal(organisation.founder.name, "Wik");
  assert.equal(organisation.contactPoint.url, "https://www.liftwithstack.com/support");
});

test("price is stated once, from one source: home, About, FAQ data and llms.txt agree", async () => {
  const [home, about, llms] = [await text("/"), await text("/about"), await text("/llms.txt")];
  for (const [name, body] of [["home", home], ["about", about], ["llms.txt", llms]]) {
    assert.match(body, /₹129/, name);
    assert.match(body, /₹999/, name);
    assert.ok(!/₹99(?!9)/.test(body), `${name} never shows the old ₹99`);
  }
  assert.match(about, /id="price"[\s\S]*free for 14 days[\s\S]*no payment details/);
  assert.ok(!/Pricing has not been announced/.test(llms));
  // No store listing yet, so no offer in structured data even though the price is public.
  assert.ok(graph(about).every((node) => !node.offers));
});

test("robots.txt uses documented crawler names and keeps personal links out", async () => {
  const robots = await text("/robots.txt");
  for (const agent of ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "Claude-SearchBot", "Claude-User", "ClaudeBot", "PerplexityBot", "Perplexity-User", "Applebot", "Bingbot", "Google-Extended"]) assert.match(robots, new RegExp(`User-Agent: ${agent}\\b`, "i"));
  assert.ok(!/anthropic-ai|cohere-ai|^Host:/im.test(robots), "no undocumented tokens or ignored directives");
  assert.match(robots, /Disallow: \/r\/[\s\S]*Disallow: \/i\//);
  assert.match(robots, /Sitemap: https:\/\/www\.liftwithstack\.com\/sitemap\.xml/);
});

test("llms.txt is generated from the same facts and links only to public pages", async () => {
  const response = await render("/llms.txt");
  assert.match(response.headers.get("content-type"), /text\/markdown; charset=utf-8/);
  const llms = await response.text();
  assert.match(llms, /^# Stack\n\n> /);
  const links = [...llms.matchAll(/\]\((https:\/\/www\.liftwithstack\.com[^)]*)\)/g)].map((m) => new URL(m[1]).pathname);
  for (const link of links) assert.ok(PAGES.includes(link), `${link} is a public page`);
  for (const slug of GUIDES) assert.ok(links.includes(`/guides/${slug}`));
  assert.ok(!/Smart Stacking|Apple Watch|Stack in ChatGPT|\/review/.test(llms));
});

test("landing source is a category and a site name, never a query", async () => {
  const { readFileSync } = await import("node:fs");
  const ts = (await import("typescript")).default;
  const source = readFileSync(new URL("../lib/analytics.ts", import.meta.url), "utf8");
  const mod = { exports: {} };
  new Function("module", "exports", ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText)(mod, mod.exports);
  const { landingSource } = mod.exports;
  assert.deepEqual(landingSource("https://www.google.com/search?q=private+workout+tracker"), { source: "search", name: "google" });
  assert.deepEqual(landingSource("https://chatgpt.com/"), { source: "assistant", name: "chatgpt" });
  assert.deepEqual(landingSource("", "chatgpt.com"), { source: "assistant", name: "chatgpt" });
  assert.deepEqual(landingSource("https://www.perplexity.ai/search/abc"), { source: "assistant", name: "perplexity" });
  assert.deepEqual(landingSource("https://www.instagram.com/"), { source: "social", name: "instagram" });
  assert.deepEqual(landingSource(""), { source: "direct", name: "none" });
  assert.deepEqual(landingSource("https://www.liftwithstack.com/about"), { source: "direct", name: "none" });
  assert.deepEqual(landingSource("https://example.org/post"), { source: "other", name: "other" });
  assert.ok(!JSON.stringify(landingSource("https://www.google.com/search?q=secret")).includes("secret"));
});
