import { Footer } from "@/components/sections/Closing";
import { Nav } from "@/components/sections/Hero";
import { Analytics } from "@/components/ui/Analytics";
import { isShown } from "@/lib/availability";

/** The quiet frame shared by /about, the guides and the legal pages: the site navigation, then plain reading text. */
export function RefShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="about">
      <Analytics />
      <Nav home={false} pricing={isShown("pricing")} />
      <main className="about__main">{children}</main>
      <Footer />
    </div>
  );
}
