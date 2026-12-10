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
  | "nav_click";           // props: target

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
