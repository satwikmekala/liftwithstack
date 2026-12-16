import { ACQUISITION } from "@/lib/site";

/**
 * The acquisition control. Every instance reads the same destination from lib/site.ts.
 * The large control is Apple's own "Download on the App Store" badge (public/app-store-badge.svg),
 * used as supplied: Apple's marketing guidelines don't allow it to be redrawn, recoloured or
 * cropped, and ask for clear space of a quarter of its height. The small control, for the
 * navigation bar, is a plain text button.
 */
export function Download({ size = "large", location, short = false }: { size?: "large" | "small"; location: string; short?: boolean }) {
  const track = { "data-track": "cta_click", "data-track-location": location, "data-track-mode": ACQUISITION.mode };
  if (size === "large") {
    return (
      <a className="store-badge" href={ACQUISITION.href} target="_blank" rel="noopener noreferrer" {...track}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/app-store-badge.svg" alt={ACQUISITION.label} width={168} height={56} />
      </a>
    );
  }
  return (
    <a className="download download--small" href={ACQUISITION.href} target="_blank" rel="noopener noreferrer" {...track}>
      {short ? ACQUISITION.short : ACQUISITION.label}
    </a>
  );
}
