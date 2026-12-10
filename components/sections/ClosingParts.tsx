"use client";

import { useMemo, type CSSProperties } from "react";
import { MiniStack, stackAspect, TRUE_UNIT } from "@/components/stack/MiniStack";
import { useDemoJourney } from "@/components/stack/DemoJourney";
import { COMMERCE, yearlySaving } from "@/lib/commerce";
import { block } from "@/lib/stack/model";
import { muscle } from "@/lib/tokens";

/** One block on the floor: the visitor's own from the demo, or the example Push block. */
export function ClosingStack() {
  const { completed } = useDemoJourney();
  const slabs = useMemo(() => [completed ? completed.slab : block("first-block", muscle.chest, 1.15)], [completed]);
  return (
    <div className="closing2__stack">
      <MiniStack slabs={slabs} width={260} height={Math.round(260 * stackAspect(slabs, TRUE_UNIT))} unit={TRUE_UNIT} base="shadow" glow />
      <p className="closing2__caption mono" aria-live="polite">{completed ? "YOUR FIRST BLOCK · FROM THE DEMO" : "ONE WORKOUT · ONE BLOCK"}</p>
    </div>
  );
}


/**
 * Trial and price, from lib/commerce.ts. Rendered only when pricing is allowed to show
 * (lib/availability.ts). The storefront follows the browser's region; an unlisted region gets
 * the trial and the "prices vary" line rather than someone else's price.
 */
/** One plan, with the founder's comparison drawn as two bars on one scale. */
function Plan({ name, price, per, note, compare, badge }: {
  name: string; price: string; per: string; note?: string; badge?: string;
  compare: { line: string; label: string; amount: number; shown: string; stack: number };
}) {
  const share = Math.max(2.5, (compare.stack / compare.amount) * 100);
  return (
    <article className="plan-price">
      <p className="plan-price__name mono">{name}{badge && <span>{badge}</span>}</p>
      <p className="plan-price__amount">{price}<small>{per}</small></p>
      {note && <p className="plan-price__note">{note}</p>}
      <p className="plan-price__line">{compare.line}</p>
      <div className="plan-price__bars" role="img" aria-label={`${compare.label}: ${compare.shown}. Stack: ${price}${per}.`}>
        <p><span>{compare.label}</span><b className="mono">{compare.shown}</b></p>
        <i className="plan-price__bar" />
        <p><span>Stack</span><b className="mono">{price}</b></p>
        <i className="plan-price__bar plan-price__bar--stack" style={{ "--w": `${share}%` } as CSSProperties} />
      </div>
    </article>
  );
}

export function Pricing() {
  const store = COMMERCE.storefronts[0];
  const days = COMMERCE.trial.days;
  return (
    <section className="pricing pricing--v3" id="pricing" aria-labelledby="pricing-title">
      <div className="pricing__intro">
        <p className="eyebrow">PRICING</p>
        <h3 id="pricing-title" className="pricing__title">{days} days to train with Stack.</h3>
        <p className="pricing__trial">{COMMERCE.trial.lead}</p>
        <p className="pricing__trial pricing__trial--then">If it’s adding real value to your training, become a Stacker and keep going.</p>
        {/* The trial as days: the first is your first finished workout. */}
        <div className="trial-track" aria-hidden="true">
          <ol>{Array.from({ length: days }, (_, index) => <li key={index}>{index === 0 && <span className="trial-track__block" />}</li>)}</ol>
          <p><span>Day 1 · your first workout</span><span>Day {days}</span></p>
        </div>
      </div>
      <div className="pricing__plans">
        <Plan name="MONTHLY" price={store.monthly} per=" a month" compare={COMMERCE.compare.monthly} />
        <Plan name="YEARLY" price={store.yearly} per=" a year" badge={`SAVE ${yearlySaving()}%`} note="About ₹83 a month" compare={COMMERCE.compare.yearly} />
      </div>
      <p className="pricing__after">{COMMERCE.afterTrial} {COMMERCE.elsewhere}</p>
    </section>
  );
}
