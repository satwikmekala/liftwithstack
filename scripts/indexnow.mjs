#!/usr/bin/env node
/**
 * Tell IndexNow (Bing and its partners, not Google) which production URLs changed.
 *
 *   npm run seo:indexnow -- --since <git ref>      # URLs whose content changed since that commit
 *   npm run seo:indexnow -- /about /guides/switch-from-hevy
 *   add --send to submit; without it this only prints what it would send.
 *
 * Run it after a production deploy, never for previews. It submits only pages in the live
 * sitemap, so private, review and unreleased URLs can't be sent. One request covers every
 * participating engine (api.indexnow.org).
 */
import { execFileSync } from "node:child_process";

const HOST = "www.liftwithstack.com";
const KEY = "cddb44337311da55d4f218d2771894c2";
const args = process.argv.slice(2);
const send = args.includes("--send");
const since = args.includes("--since") ? args[args.indexOf("--since") + 1] : null;

/** Which pages a changed file affects. Shared code (facts, layout, components) touches them all. */
const AFFECTS = [
  [/^lib\/guides\.ts$|^app\/guides\//, (paths) => paths.filter((p) => p.startsWith("/guides"))],
  [/^app\/science\/|^components\/science\/|^lib\/science\//, () => ["/science"]],
  [/^app\/about\//, () => ["/about"]],
  [/^lib\/legal\.ts$|^app\/(privacy|terms|support)\//, () => ["/privacy", "/terms", "/support"]],
  [/^app\/page\.tsx$|^components\/sections\/|^components\/(stack|circle|phone|world|body)\//, () => ["/"]],
  [/^lib\/facts\.ts$|^lib\/commerce\.ts$|^lib\/availability\.ts$/, () => ["/", "/about", "/llms.txt"]],
];

const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const live = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
let paths = args.filter((arg) => arg.startsWith("/"));
if (since) {
  const changed = execFileSync("git", ["diff", "--name-only", `${since}..HEAD`], { encoding: "utf8" }).split("\n").filter(Boolean);
  const hit = new Set();
  for (const file of changed) for (const [pattern, pages] of AFFECTS) if (pattern.test(file)) pages(live).forEach((p) => hit.add(p));
  paths = [...hit];
}
// Only pages that are live and in the sitemap (llms.txt is public and allowed as well).
const urls = [...new Set(paths)].filter((p) => live.includes(p) || p === "/llms.txt").map((p) => `https://${HOST}${p === "/" ? "/" : p}`);
if (!urls.length) { console.log("Nothing to submit."); process.exit(0); }
console.log(`${send ? "Submitting" : "Would submit"} ${urls.length} URL(s):\n${urls.map((u) => `  ${u}`).join("\n")}`);
if (!send) { console.log("\nAdd --send to submit."); process.exit(0); }
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow answered ${response.status} ${response.statusText}`);
process.exit(response.ok ? 0 : 1);
