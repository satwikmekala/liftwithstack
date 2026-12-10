import { SiteJsonLd } from "@/components/seo/JsonLd";
import { Analytics } from "@/components/ui/Analytics";
import { PreviewRibbon } from "@/components/ui/PreviewRibbon";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { DemoJourney } from "@/components/stack/DemoJourney";
import { Closing, Footer } from "@/components/sections/Closing";
import { Hero, Nav } from "@/components/sections/Hero";
import { Lift } from "@/components/sections/Lift";
import { Plan } from "@/components/sections/Plan";
import { ScienceTeaser } from "@/components/sections/ScienceTeaser";
import { StackEverywhere } from "@/components/sections/StackEverywhere";
import { Stronger } from "@/components/sections/Stronger";
import { Together } from "@/components/sections/Together";
import { StackFinale } from "@/components/stack/StackFinale";
import { isShown } from "@/lib/availability";

/**
 * One workout, an entire journey, in seven chapters:
 * 01 the promise · 02 make it yours · 03 experience the lift · 04 every workout stacks up ·
 * 05 see yourself getting stronger · 06 better together · 07 start your journey.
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
          <Plan stackers={isShown("stackers")} />
          <Lift />
          <StackFinale />
          <StackEverywhere monthlyRecap={isShown("monthlyRecap")} />
          <Stronger />
          <ScienceTeaser />
          <Together cheers={isShown("circleCheers")} sharing={isShown("momentsSharing")} />
          <Closing pricing={pricing} />
        </main>
      </DemoJourney>
      <Footer />
    </>
  );
}
