import { StackMark } from "@/components/ui/Icon";
import { Download } from "@/components/ui/Download";
import { LessonRail } from "./lesson";

export function ScienceNav() {
  return (
    <header className="nav sci-nav">
      {/* A plain anchor: next/link pulls a second React into the vinext dev bundle. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a className="nav__brand" href="/" aria-label="Stack, home">
        <StackMark size={26} />
        <span>Stack</span>
      </a>
      <LessonRail />
      <Download size="small" location="science_nav" short />
    </header>
  );
}
