import { HeroPhone } from "@/components/sections/HeroPhone";
import { HeroStack } from "@/components/stack/HeroStack";
import { Download } from "@/components/ui/Download";
import { Icon, StackMark } from "@/components/ui/Icon";
import { ACQUISITION } from "@/lib/site";

/**
 * Site navigation: three destinations and the acquisition control. On the home page the product
 * links are same-page anchors; elsewhere they lead back to it. Everything else lives in the footer.
 */
export function Nav({ home = true, pricing = false }: { home?: boolean; pricing?: boolean }) {
  const anchor = (id: string) => (home ? `#${id}` : `/#${id}`);
  return (
    <header className="nav">
      {/* Plain anchors throughout: next/link pulls a second React into the vinext dev bundle. */}
      <a className="nav__brand" href={home ? "#top" : "/"} aria-label={home ? "Stack, back to top" : "Stack, home"}>
        <StackMark size={26} />
        <span>Stack</span>
      </a>
      <nav className="nav__links" aria-label="Site">
        <a href={anchor("plan")} data-track="nav_click" data-track-value="product">Product</a>
        <a href="/science" data-track="nav_click" data-track-value="training">Training</a>
        {pricing && <a href={anchor("pricing")} data-track="nav_click" data-track-value="pricing">Pricing</a>}
      </nav>
      <Download size="small" location="nav" short />
    </header>
  );
}

/**
 * Chapter 01, the promise. The Stack itself is the picture; the app sits beside it on desktop,
 * and its Slide to start really starts the demo workout further down the page.
 * Everything here reads with scripts and motion off: label, headline, line and one clear action.
 */
export function Hero() {
  return (
    <section className="hero" id="top" data-chapter="promise" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__copy">
        <p className="hero__label mono">STRENGTH TRAINING <span aria-hidden="true">·</span> FOR IPHONE</p>
        <h1 id="hero-title" className="hero__title">
          <span className="line"><span>Every workout</span></span>
          <span className="line"><span>stacks up.</span></span>
        </h1>
        <p className="hero__body">Plan your training. Log your lifts. See yourself getting stronger.</p>
        <div className="hero__actions">
          <Download location="hero" />
          <a className="text-link" href="#lift" data-track="nav_click" data-track-value="try_a_workout">Try a workout<Icon name="arrowDown" size={16} /></a>
        </div>
        <p className="hero__beta-note">{ACQUISITION.note}</p>
      </div>
      <div className="hero__object">
        <HeroStack />
        <HeroPhone />
      </div>
    </section>
  );
}
