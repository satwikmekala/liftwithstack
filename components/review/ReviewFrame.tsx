import type { ReactNode } from "react";

/** The bar across every review page: what this is, and links between the explorations. */
export function ReviewBar({ title, links }: { title: string; links: { href: string; label: string; current?: boolean }[] }) {
  return (
    <aside className="review-bar" aria-label="Design review">
      <b className="mono">DESIGN REVIEW</b>
      <span>{title}</span>
      <nav>{links.map((link) => <a key={link.href} href={link.href} aria-current={link.current ? "page" : undefined}>{link.label}</a>)}</nav>
    </aside>
  );
}

/** Marks an unreleased experience inside a review page: design work, not an announcement. */
export function Unreleased({ children, note }: { children: ReactNode; note: string }) {
  return (
    <div className="unreleased">
      <p className="unreleased__label mono">NOT RELEASED · DESIGN REVIEW ONLY</p>
      <p className="unreleased__note">{note}</p>
      {children}
    </div>
  );
}
