import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

/**
 * A chapter's opening: its number and name in small type, one headline, one supporting line.
 * The seven headlines read as the whole story for anyone who only scans them.
 */
export function ChapterHead({ number, label, title, id, children, align = "center" }: {
  number: string; label: string; title: ReactNode; id: string; children?: ReactNode; align?: "center" | "start";
}) {
  return (
    <Reveal className={`chapter-head chapter-head--${align}`}>
      <p className="chapter-head__label mono"><span>{number}</span>{label}</p>
      <h2 id={id} className="section-title">{title}</h2>
      {children && <p className="section-body">{children}</p>}
    </Reveal>
  );
}

/** A second-level heading inside a chapter: the feature's name and one line. */
export function SubHead({ label, title, children, id }: { label: string; title: ReactNode; children?: ReactNode; id?: string }) {
  return (
    <>
      <p className="eyebrow">{label}</p>
      <h3 id={id} className="sub-title">{title}</h3>
      {children && <p className="section-body">{children}</p>}
    </>
  );
}
