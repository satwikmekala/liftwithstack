import type { Metadata } from "next";
import { SiteJsonLd } from "@/components/seo/JsonLd";
import { Analytics } from "@/components/ui/Analytics";
import { PreviewRibbon } from "@/components/ui/PreviewRibbon";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { DemoJourney } from "@/components/stack/DemoJourney";
import { CircleChapter } from "@/components/sections/CircleChapter";
import { Closing, Footer } from "@/components/sections/Closing";
import { Hero, Nav } from "@/components/sections/Hero";
import { Lift } from "@/components/sections/Lift";
import { Overture } from "@/components/sections/Overture";
import { Plan } from "@/components/sections/Plan";
import { ScienceTeaser } from "@/components/sections/ScienceTeaser";
import { Stronger } from "@/components/sections/Stronger";
import { StackFinale } from "@/components/stack/StackFinale";
import { circleAvailability, isShown } from "@/lib/availability";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/**
 * One workout, an entire journey, in eight chapters:
 * 01 every workout stacks up · 02 this is Stack · 03 experience the lift · 04 look what showing up
 * becomes · 05 your progress (and sharing) · 06 keep up with your gym friends · 07 what are we
 * training today, then the science · 08 it starts with one workout.
 * DemoJourney carries the visitor's choices and their demo workout from one chapter to the next;
 * anyone who doesn't interact sees the same story told with a curated example.
 */
export default function Home() {
  const pricing = isShown("pricing");
  return (
    <>
      <SiteJsonLd />
      <SmoothScroll />
      <Analytics />
      <Nav pricing={pricing} />
      <DemoJourney>
        <main>
          <PreviewRibbon />
          <Hero />
          <Overture />
          <Lift />
          <StackFinale />
          <Stronger />
          <CircleChapter features={circleAvailability()} />
          <Plan stackers={isShown("stackers")} />
          <ScienceTeaser />
          <Closing pricing={pricing} />
        </main>
      </DemoJourney>
      <Footer />
    </>
  );
}
