"use client";

import { useEffect } from "react";
import { landingSource, track, type TrackEvent } from "@/lib/analytics";

/**
 * One listener for the whole page: clicks on anything marked `data-track`, and chapters
 * (`data-chapter`) that stay in view for a moment. Components with richer events call track() themselves.
 */
export function Analytics() {
  useEffect(() => {
    // Once per visit: how the person arrived, as a category only.
    try {
      if (!sessionStorage.getItem("stack:landed")) {
        sessionStorage.setItem("stack:landed", "1");
        const { source, name } = landingSource(document.referrer, new URLSearchParams(location.search).get("utm_source") ?? "", location.hostname);
        track("landing", { source, name, page: location.pathname });
      }
    } catch { /* private windows without storage: skip the landing event */ }
    const onClick = (event: MouseEvent) => {
      const element = (event.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (!element) return;
      const { track: name, trackLocation, trackValue } = element.dataset;
      const props: Record<string, string> = {};
      if (trackLocation) props.location = trackLocation;
      if (trackValue) props.value = trackValue;
      track(name as TrackEvent, props);
      if (name === "cta_click" && element.dataset.trackMode === "appstore") track("app_store_outbound", props);
    };
    document.addEventListener("click", onClick);

    const seen = new Set<string>();
    const timers = new Map<Element, ReturnType<typeof setTimeout>>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const chapter = (entry.target as HTMLElement).dataset.chapter;
        if (!chapter || seen.has(chapter)) continue;
        clearTimeout(timers.get(entry.target));
        if (!entry.isIntersecting) continue;
        timers.set(entry.target, setTimeout(() => {
          seen.add(chapter);
          track("chapter_view", { chapter });
          observer.unobserve(entry.target);
        }, 1500));
      }
    }, { rootMargin: "-35% 0px -35% 0px" });
    document.querySelectorAll("[data-chapter]").forEach((element) => observer.observe(element));
    return () => {
      document.removeEventListener("click", onClick);
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);
  return null;
}
