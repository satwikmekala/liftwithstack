"use client";

import { useMemo, type CSSProperties } from "react";
import { BodyFigure } from "@/components/body/BodyFigure";
import { useDemoJourney } from "@/components/stack/DemoJourney";
import { regionsOf, statesOf } from "@/lib/body/demo";
import { BODY_REGIONS, REGION_INFO, regionColor } from "@/lib/body/regions";
import { artFor } from "@/lib/exercises";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { color, muscle } from "@/lib/tokens";
import { EXAMPLE_WORKOUT, formatWeight } from "@/lib/workout";

type Row = { name: string; color: string; sets: string; top: string; record?: boolean };

/** The curated example: the same Push workout the story finishes, with its Bench Press PR. */
const EXAMPLE_ROWS: Row[] = [
  { name: "Bench Press", color: muscle.chest, sets: "3 × 8", top: "82.5 kg", record: true },
  { name: "Incline Dumbbell Press", color: muscle.chest, sets: "3 × 10", top: "26 kg" },
  { name: "Lateral Raise", color: muscle.shoulders, sets: "4 × 12", top: "10 kg" },
];

const EXAMPLE_NAMES = ["Bench Press", "Incline Dumbbell Press", "Lateral Raise", "Triceps Pushdown"];

/**
 * The workout summary (app/workout-summary.tsx): what you did, the muscles it reached, any PRs,
 * and Share. If the visitor logged sets in the demo, this is that workout: the same sets and
 * weight moved as their block in the Stack. Otherwise it is the curated example.
 */
export function Recap() {
  const { completed } = useDemoJourney();
  const yours = completed?.mode === "tracked" ? completed : null;
  const rows: Row[] = useMemo(() => {
    if (!yours) return EXAMPLE_ROWS;
    return yours.exercises.map((name) => {
      const lifts = yours.lifts.filter((lift) => lift.name === name);
      const top = lifts.reduce((best, lift) => (lift.weight > best.weight ? lift : best), lifts[0]);
      return { name, color: artFor(name)?.color ?? color.accent, sets: `${lifts.length} × ${top.reps}`, top: `${formatWeight(top.weight)} kg` };
    });
  }, [yours]);
  const states = useMemo(() => statesOf(yours ? yours.exercises : EXAMPLE_NAMES), [yours]);
  const focus = useMemo(() => regionsOf(states), [states]);
  const primary = BODY_REGIONS.filter((region) => states[region] === "primary").slice(0, 3);
  const secondary = BODY_REGIONS.filter((region) => states[region] === "secondary").slice(0, 2);
  const shown = rows.slice(0, 3);
  const meta = yours
    ? `${yours.exercises.length} ${yours.exercises.length === 1 ? "exercise" : "exercises"} · ${yours.sets} ${yours.sets === 1 ? "set" : "sets"} · ${formatWeight(yours.movedKg)} kg moved`
    : `${EXAMPLE_WORKOUT.exercises} exercises · ${EXAMPLE_WORKOUT.sets} sets · ${EXAMPLE_WORKOUT.minutes} min`;

  return (
    <section className="recap" id="recap" aria-labelledby="recap-title">
      <div className="recap__stage">
        <Reveal className="recap-card card-surface" style={{ "--c": color.accent } as CSSProperties} aria-label={yours ? "Your demo workout, as Stack’s workout summary" : "Workout summary in Stack, an example"}>
          <span className="summary__pill"><Icon name="check" size={13} stroke={3} color={color.accent} />WORKOUT COMPLETE</span>
          <p className="recap-card__title">{EXAMPLE_WORKOUT.title}</p>
          <p className="recap-card__date">{yours ? "Your demo workout" : EXAMPLE_WORKOUT.day}</p>
          <p className="recap-card__meta" aria-live="polite">{meta}</p>
          {!yours && <p className="recap-card__pr"><Icon name="trophy" size={14} color={color.accent} />1 PR this workout</p>}

          <div className="recap-card__muscles">
            <div>
              <p className="bm-label mono">MUSCLES WORKED</p>
              <ul>
                {primary.map((region) => <li key={region}><i style={{ background: regionColor(region) }} />{REGION_INFO[region].name}</li>)}
              </ul>
              {secondary.length > 0 && <>
                <p className="bm-label mono">SECONDARY</p>
                <p className="recap-card__secondary">{secondary.map((region) => REGION_INFO[region].name).join(", ")}</p>
              </>}
            </div>
            <BodyFigure states={states} focus={focus} interactive={false} className="recap-card__figure" label="Stack’s 3D figure with the muscles this workout trained lit" />
          </div>

          <p className="bm-label mono">EXERCISES COMPLETED</p>
          <ul className="recap-card__lifts">
            {shown.map((lift) => (
              <li key={lift.name} style={{ "--c": lift.color } as CSSProperties}>
                <i />
                <span><b>{lift.name}</b><small>{lift.sets}{lift.record ? <em>PR</em> : null}</small></span>
                <span className="mono">{lift.top}</span>
              </li>
            ))}
          </ul>
          {(yours ? rows.length : EXAMPLE_WORKOUT.exercises) > shown.length && <p className="recap-card__more">and {(yours ? rows.length : EXAMPLE_WORKOUT.exercises) - shown.length} more</p>}
          <div className="recap-card__actions" aria-hidden="true">
            <span><Icon name="share" size={17} stroke={2} />Share</span>
            <span>Done</span>
          </div>
        </Reveal>
      </div>

      <Reveal className="recap__copy">
        <p className="eyebrow">WORKOUT SUMMARY</p>
        <h3 id="recap-title" className="sub-title">{yours ? "The workout you just logged." : "Every workout gets a proper recap."}</h3>
        <p className="section-body">{yours ? "The same sets as your block in the Stack: what you lifted, what it trained, and a card to share." : "What you hit, any PRs, and a card to share."}</p>
        <ul className="circle__points">
          <li><Icon name="trophy" size={18} stroke={1.8} /><span><b>PRs called out.</b> Beat your best and the summary says so, in gold.</span></li>
          <li><Icon name="share" size={18} stroke={1.8} /><span><b>Share it your way.</b> Pick a card for the workout, a PR or your week. Sharing is always your choice.</span></li>
          <li><Icon name="pencil" size={17} stroke={1.8} /><span><b>Fix it later.</b> Rename it, edit a set or delete it from the same screen.</span></li>
        </ul>
      </Reveal>
    </section>
  );
}
