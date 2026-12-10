"use client";

import { useMemo, useSyncExternalStore } from "react";
import { MiniStack, stackAspect, TRUE_UNIT } from "@/components/stack/MiniStack";
import { useDemoJourney } from "@/components/stack/DemoJourney";
import { COMMERCE, storefrontFor, trialLine } from "@/lib/commerce";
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

const subscribe = () => () => {};

/**
 * Trial and price, from lib/commerce.ts. Rendered only when pricing is allowed to show
 * (lib/availability.ts). The storefront follows the browser's region; an unlisted region gets
 * the trial and the "prices vary" line rather than someone else's price.
 */
export function Pricing() {
  const locale = useSyncExternalStore(subscribe, () => navigator.language, () => undefined);
  const store = storefrontFor(locale);
  return (
    <section className="pricing" id="pricing" aria-labelledby="pricing-title">
      <p className="eyebrow">PRICING</p>
      <h3 id="pricing-title" className="pricing__title">Try all of it first.</h3>
      <p className="pricing__trial">{trialLine()} Not when you download it.</p>
      <div className="pricing__plans">
        {store ? <>
          <div className="pricing__plan"><p className="bm-label mono">MONTHLY</p><p className="pricing__price">{store.monthly}<small> a month</small></p></div>
          <div className="pricing__plan"><p className="bm-label mono">YEARLY</p><p className="pricing__price">{store.yearly}<small> a year</small></p></div>
        </> : <p className="pricing__elsewhere">Monthly or yearly. {COMMERCE.elsewhere}</p>}
      </div>
      <p className="pricing__after">{COMMERCE.afterTrial} Nothing is charged when the trial ends.</p>
      {store && <p className="example-note">Prices for {store.country}. {COMMERCE.elsewhere}</p>}
    </section>
  );
}
