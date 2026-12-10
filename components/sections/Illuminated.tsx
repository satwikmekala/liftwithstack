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
 * Chapter 05's opening: one workout, understood. The workout finishes; the app's 3D figure, at
 * full height outside any phone, lights the muscles those exercises trained (the visitor's own,
 * if they logged the demo); then Bench Press over three months, and the set that beat it.
 * An example of how Stack shows a lift moving, not a promise of how fast anyone's will.
 */
export function Illuminated() {
  const { completed } = useDemoJourney();
  const yours = completed?.mode === "tracked" ? completed : null;
  const names = useMemo(() => (yours ? yours.exercises : THURSDAY.exercises.map((item) => item.name)), [yours]);
  const states = useMemo(() => statesOf(names), [names]);
  const primary = BODY_REGIONS.filter((region) => states[region] === "primary");
  const secondary = BODY_REGIONS.filter((region) => states[region] === "secondary");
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
          <p className="chapter-head__label mono"><span>05</span>YOUR TRAINING, ILLUMINATED</p>
          <div className="lit__beats">
            <div className="lit__beat">
              <h2 id="lit-title" className="lit__title">Workout complete.</h2>
              <p className="lit__card"><span className="summary__pill"><Icon name="check" size={13} stroke={3} color="#FF7A3D" />WORKOUT COMPLETE</span><b>{THURSDAY.title}</b><small>{yours ? "Your demo workout" : THURSDAY.day} · {meta}</small></p>
            </div>
            <div className="lit__beat">
              <p className="lit__title">This is what it trained.</p>
              <ul className="lit__muscles">
                {primary.map((region) => <li key={region}><i style={{ background: regionColor(region) }} />{REGION_INFO[region].name}</li>)}
              </ul>
              {secondary.length > 0 && <p className="lit__secondary">And a little {secondary.slice(0, 3).map((region) => REGION_INFO[region].name.toLowerCase()).join(", ")}.</p>}
            </div>
            <div className="lit__beat">
              <p className="lit__title">This is how it’s moving.</p>
              <p className="lit__body-copy">Bench Press, the heaviest set of 8, every workout since July.</p>
            </div>
            <div className="lit__beat">
              <p className="lit__title">Same 8 reps. <span className="gold">12.5 kg more.</span></p>
              <p className="lit__body-copy">The day it happened, the summary said so in gold. An example; everyone’s lifts move at their own pace.</p>
            </div>
          </div>
        </div>

        <div className="lit__chart" aria-hidden="true">
          <p className="lit__chart-head"><b>Bench Press</b><span className="mono">30 JUL → 8 OCT</span><em className="mono">82.5 KG × 8 · PR</em></p>
          <LiftLine width={980} height={260} />
        </div>
      </div>
    </section>
  );
}
