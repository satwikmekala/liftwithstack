import type { ReactNode } from "react";
import { DemoJourney } from "@/components/stack/DemoJourney";
import { Hero, Nav } from "@/components/sections/Hero";
import { Lift } from "@/components/sections/Lift";
import { ReviewBar } from "@/components/review/ReviewFrame";
import { linksFor, OPENINGS } from "@/lib/review";

/** An opening exploration in context: the real hero above it and the real workout story after it. */
export function OpeningShell({ href, children }: { href: string; children: ReactNode }) {
  const current = OPENINGS.find((item) => item.href === href)!;
  return (
    <>
      <Nav />
      <DemoJourney>
        <main>
          <Hero />
          {children}
          <Lift />
        </main>
      </DemoJourney>
      <ReviewBar title={`${current.label}: ${current.title}`} links={linksFor(OPENINGS, href)} />
    </>
  );
}
