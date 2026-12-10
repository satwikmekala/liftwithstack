"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { BodyFigure } from "@/components/body/BodyFigure";
import { useDemoJourney } from "@/components/stack/DemoJourney";
import { LiftLine } from "@/components/world/Fragments";
import { Icon } from "@/components/ui/Icon";
import { useScene } from "@/components/ui/useScene";
import { regionsOf, statesOf } from "@/lib/body/demo";
import { BODY_REGIONS, REGION_INFO, regionColor, type BodyRegion } from "@/lib/body/regions";
import { formatWeight } from "@/lib/workout";
import { THURSDAY } from "@/lib/world";

const BEATS = 4;

/**
 * Chapter 05, Your progress. The workout (the visitor's own, if they logged the demo) lights the
 * muscles it trained on the app's 3D figure at full height; then Bench Press from 30 July (70 kg × 8)
 * to 8 October (82.5 kg × 8), ten weeks of example history, kept apart from the visitor's own result.
 */
export function Illuminated() {
  const { completed } = useDemoJourney();
  const yours = completed?.mode === "tracked" ? completed : null;
  const names = useMemo(() => (yours ? yours.exercises : THURSDAY.exercises.map((item) => item.name)), [yours]);
  const states = useMemo(() => statesOf(names), [names]);
  const primary = BODY_REGIONS.filter((region) => states[region] === "primary");
  const [pulse, setPulse] = useState<{ key: number; regions: readonly BodyRegion[] } | null>(null);
  const scene = useScene<HTMLElement>(BEATS, (beat) => {
    if (beat === 1) setPulse({ key: Date.now(), regions: regionsOf(states) });
  });
  const meta = yours
    ? `${yours.sets} ${yours.sets === 1 ? "set" : "sets"} · ${formatWeight(yours.movedKg)} kg moved`
    : `${THURSDAY.exercises.length} exercises · ${THURSDAY.sets} sets · ${THURSDAY.minutes} min`;

  return (
    <section ref={scene} className="lit" data-beat="0" aria-labelledby="lit-title" style={{ "--beats": BEATS } as CSSProperties}>
      <div className="lit__stage">
        <div className="lit__figure" aria-hidden="true">
          <BodyFigure states={states} interactive={false} pulse={pulse} label="Muscles this workout trained" className="lit__body" />
        </div>

        <div className="lit__copy">
          <p className="chapter-head__label mono"><span>05</span>YOUR PROGRESS</p>
          <div className="lit__beats">
            <div className="lit__beat">
              <h2 id="lit-title" className="lit__title">See how far you’ve come.</h2>
              <p className="lit__body-copy">Every workout tells you a little more about your training.</p>
              <p className="lit__card"><span className="summary__pill"><Icon name="check" size={13} stroke={3} color="#FF7A3D" />WORKOUT COMPLETE</span><b>{THURSDAY.title}</b><small>{yours ? "Your demo workout" : THURSDAY.day} · {meta}</small></p>
            </div>
            <div className="lit__beat">
              <p className="lit__title">What did you train today?</p>
              <p className="lit__body-copy">See which muscles you’ve worked, right down to the exercises that trained them.</p>
              <ul className="lit__muscles">
                {primary.map((region) => <li key={region}><i style={{ background: regionColor(region) }} />{REGION_INFO[region].name}</li>)}
              </ul>
            </div>
            <div className="lit__beat">
              <p className="lit__title">How’s your bench press coming along?</p>
              <p className="lit__body-copy">Look back at your lifts over the past few weeks.</p>
            </div>
            <div className="lit__beat">
              <p className="lit__title">Remember when 70&nbsp;kg was your best?</p>
              <p className="lit__body-copy">Ten weeks later, you’re lifting <span className="gold">82.5 kg</span> for the same eight reps.</p>
              <p className="lit__example">Example history. Everyone’s lifts move at their own pace.</p>
            </div>
          </div>
        </div>

        <div className="lit__chart" aria-hidden="true">
          <p className="lit__chart-head"><b>Bench Press</b><span className="mono">HEAVIEST SET OF 8 · 30 JUL → 8 OCT</span><em className="mono">PR</em></p>
          <LiftLine width={980} height={260} />
        </div>
      </div>
    </section>
  );
}
