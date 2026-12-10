import { ACQUISITION } from "@/lib/site";

/**
 * The acquisition control. Every instance reads the same destination from lib/site.ts, so the
 * whole site moves from beta requests to the App Store by changing one value.
 */
export function Download({ size = "large", location, short = false }: { size?: "large" | "small"; location: string; short?: boolean }) {
  return (
    <a className={`download download--${size}`} href={ACQUISITION.href} target="_blank" rel="noopener noreferrer"
      data-track="cta_click" data-track-location={location} data-track-mode={ACQUISITION.mode}>
      {short ? ACQUISITION.short : ACQUISITION.label}
    </a>
  );
}
