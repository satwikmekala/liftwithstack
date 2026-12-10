import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Plate } from "@/components/science/Plate";

/** The door to /science, after the product story and before the closing. */
export function ScienceTeaser() {
  return (
    <section className="teaser" aria-labelledby="teaser-title">
      <a className="teaser__card" href="/science">
        <Reveal className="teaser__copy">
          <p className="eyebrow">THE SCIENCE</p>
          <h2 id="teaser-title" className="teaser__title">Remember when 10&nbsp;kg felt heavy?</h2>
          <p className="teaser__body">What actually happens inside your muscles as you get stronger? Follow a single dumbbell curl, from the movement of your arm to the smallest structures inside your muscles.</p>
          <span className="teaser__link">Explore the science<Icon name="arrowRight" size={18} /></span>
          <span className="teaser__meta mono">6 MIN · 6 STOPS</span>
        </Reveal>
        <div className="teaser__stage" aria-hidden="true">
          <Plate className="teaser__figure" angle={96} />
        </div>
      </a>
    </section>
  );
}
