"use client";

import { useEffect, useRef } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Scroll progress through a tall section, written straight to CSS: `--p` (0–1 across the whole
 * section) and `data-beat` (which of `beats` equal parts is on screen). No React renders per
 * frame, nothing is scroll-jacked, and with reduced motion the CSS lays every beat out in order.
 * `onBeat` hears beat changes, for the odd thing CSS can't do (starting a WebGL figure).
 */
export function useScene<T extends HTMLElement>(beats: number, onBeat?: (beat: number) => void) {
  const ref = useRef<T>(null);
  const callback = useRef(onBeat);
  useEffect(() => { callback.current = onBeat; });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const progress = travel > 0 ? clamp(-rect.top / travel) : 1;
      element.style.setProperty("--p", progress.toFixed(4));
      const beat = String(Math.min(beats - 1, Math.floor(progress * beats)));
      if (element.dataset.beat !== beat) {
        element.dataset.beat = beat;
        callback.current?.(Number(beat));
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [beats]);
  return ref;
}

/** Scroll a scene to the start of one of its beats (for index links and keyboard users). */
export function scrollToBeat(element: HTMLElement | null, beat: number, beats: number) {
  if (!element) return;
  const travel = element.offsetHeight - window.innerHeight;
  const top = element.getBoundingClientRect().top + window.scrollY + (travel * (beat + 0.5)) / beats;
  window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
