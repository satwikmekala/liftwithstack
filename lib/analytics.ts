/**
 * Site measurement, kept small on purpose. An event is a name and a few coarse labels: where a
 * control sits, which chapter, which example. Never what someone typed or logged, never an id.
 *
 * Events are counted as intent on the website. A click on "Get Stack" is not a download, and a
 * finished demo is not a workout: installs and activation are measured by the App Store and the app.
 *
 * No provider is wired by default, so nothing leaves the page. To turn measurement on, enable
 * Vercel Web Analytics for the project and set PROVIDER to "vercel" (cookieless, no cross-site ids).
 */
export type TrackEvent =
  | "cta_click"            // an acquisition control was used; props: location, mode
  | "app_store_outbound"   // the App Store listing was opened; props: location
  | "demo_start"           // Slide to start was completed
  | "demo_set_logged"      // a set was logged in a demo; props: surface (logger | lock)
  | "demo_complete"        // the demo workout became a block; props: sets (bucketed)
  | "routine_interaction"  // props: action (plan_days | read_routine | way), value
  | "circle_interaction"   // props: action (tower | cheer | nudge | reply | send | open_workout | save), value: an example person
  | "progress_interaction" // props: action (lift), value: an example lift
  | "chapter_view"         // a chapter stayed in view; props: chapter
  | "stack_interaction"    // props: action (year | week | block)
  | "nav_click"            // props: target
  | "landing";             // the first page of a visit; props: source (search | assistant | social | direct | other), name, page

type Props = Record<string, string | number | boolean>;

const PROVIDER: "vercel" | null = null;

/** 1, 2-5, 6-10, 11+: enough to see engagement without recording the workout. */
export const bucket = (count: number) => (count <= 1 ? "1" : count <= 5 ? "2-5" : count <= 10 ? "6-10" : "11+");

export function track(event: TrackEvent, props: Props = {}) {
  if (typeof window === "undefined") return;
  // Always observable locally (tests, debugging); carries no personal data.
  window.dispatchEvent(new CustomEvent("stack:track", { detail: { event, props } }));
  if (PROVIDER === "vercel") {
    const va = (window as unknown as { va?: (kind: "event", payload: { name: string; data: Props }) => void }).va;
    va?.("event", { name: event, data: props });
  }
}

/**
 * Where a visit came from, as a category and a site name only. Never the query, the full
 * referrer or anything about the person. Assistants are the ones that send a referrer or a
 * utm_source when they link out; many send neither, so "direct" includes some of them.
 */
const SEARCH: [RegExp, string][] = [[/(^|\.)google\./, "google"], [/(^|\.)bing\.com$/, "bing"], [/(^|\.)duckduckgo\.com$/, "duckduckgo"], [/(^|\.)yahoo\./, "yahoo"], [/(^|\.)ecosia\.org$/, "ecosia"], [/(^|\.)brave\.com$/, "brave"]];
const ASSISTANT: [RegExp, string][] = [[/(^|\.)chatgpt\.com$|(^|\.)openai\.com$/, "chatgpt"], [/(^|\.)claude\.ai$/, "claude"], [/(^|\.)perplexity\.ai$/, "perplexity"], [/(^|\.)copilot\.microsoft\.com$/, "copilot"], [/(^|\.)gemini\.google\.com$/, "gemini"]];
const SOCIAL: [RegExp, string][] = [[/(^|\.)instagram\.com$/, "instagram"], [/(^|\.)reddit\.com$/, "reddit"], [/(^|\.)x\.com$|(^|\.)twitter\.com$|^t\.co$/, "x"], [/(^|\.)youtube\.com$/, "youtube"], [/(^|\.)producthunt\.com$/, "producthunt"]];

export function landingSource(referrer: string, utmSource = "", ownHost = "www.liftwithstack.com"): { source: "search" | "assistant" | "social" | "direct" | "other"; name: string } {
  const tagged = utmSource.toLowerCase();
  // Assistants that tag their links (ChatGPT adds utm_source=chatgpt.com).
  for (const [pattern, name] of ASSISTANT) if (tagged && pattern.test(tagged)) return { source: "assistant", name };
  let host = "";
  try { host = referrer ? new URL(referrer).hostname.toLowerCase() : ""; } catch { host = ""; }
  if (!host || host === ownHost) return { source: "direct", name: "none" };
  for (const [pattern, name] of ASSISTANT) if (pattern.test(host)) return { source: "assistant", name };
  for (const [pattern, name] of SEARCH) if (pattern.test(host)) return { source: "search", name };
  for (const [pattern, name] of SOCIAL) if (pattern.test(host)) return { source: "social", name };
  return { source: "other", name: "other" };
}
