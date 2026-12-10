import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Everything public is open to search engines and to assistants, both the crawlers that build
 * their indexes and the agents that fetch a page when someone asks about Stack. They are named
 * so the welcome is explicit; the named group repeats the rules for everyone, so it changes
 * nothing today. Shared routine and invite links are personal, so they stay out of both groups.
 *
 * Tokens are the ones each operator documents (docs/seo/04-crawler-policy.md, checked 10 Dec 2026).
 * Search and retrieval: OAI-SearchBot, Claude-SearchBot, PerplexityBot, Applebot, Bingbot,
 * DuckAssistBot. Fetches a person asks for: ChatGPT-User, Claude-User, Perplexity-User,
 * MistralAI-User. Model training: GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot,
 * Meta-ExternalAgent, Amazonbot. Training access is the founder's choice and is unchanged here;
 * allowing or blocking it does not affect search visibility.
 */
const ASSISTANTS = [
  "OAI-SearchBot", "ChatGPT-User", "GPTBot",
  "Claude-SearchBot", "Claude-User", "ClaudeBot",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot", "Applebot-Extended",
  "Bingbot", "DuckAssistBot", "Amazonbot", "Meta-ExternalAgent", "MistralAI-User", "CCBot",
];
const PRIVATE = ["/r/", "/i/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: ASSISTANTS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
