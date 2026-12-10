"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { BodyFigure } from "@/components/body/BodyFigure";
import { useDemoJourney } from "@/components/stack/DemoJourney";
import { ChapterHead } from "@/components/ui/Chapter";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { track } from "@/lib/analytics";
import { statesOf } from "@/lib/body/demo";
import { artFor } from "@/lib/exercises";
import { EXAMPLE_PLANS, PLAN_DAYS } from "@/lib/plan";
import { muscle } from "@/lib/tokens";
import { RoutineImportDemo } from "./RoutineImportDemo";

type WayId = "plan" | "paste" | "pick" | "build";
const WAYS: { id: WayId; title: string; line: string; icon: IconName }[] = [
  { id: "plan", title: "Build my plan", line: "A plan built around your goals, equipment and schedule.", icon: "calendarDays" },
  { id: "paste", title: "Paste my routine", line: "Bring over the routine you’ve already been following.", icon: "notebook" },
  { id: "pick", title: "Explore workouts", line: "Find something new to train today.", icon: "dumbbell" },
  { id: "build", title: "Create my routine", line: "Put together your favourite exercises.", icon: "pencil" },
];

/** The four questions Get Stack’s plan asks (features/stacked-plan/steps). The second is the one you answer here. */
const QUESTIONS = [
  { q: "How familiar are you with the gym?", a: "Getting comfortable" },
  { q: "How often can you hit the gym?", a: null },
  { q: "What’s in your gym?", a: "A typical gym" },
  { q: "What would you like to focus on?", a: "Balanced physique" },
];

/** Explore's curated workouts, by the app's own names (features/explore/catalog.ts). */
const CURATED = [
  { group: "Chest & Triceps", color: muscle.chest, workouts: ["Press & Fly", "Machines & Cables"] },
  { group: "Back & Biceps", color: muscle.back, workouts: ["Pull & Row", "Supported Pull"] },
  { group: "Legs", color: muscle.legs, workouts: ["Squat & Hinge", "Machines & Single-Leg"] },
  { group: "Shoulders & Arms", color: muscle.shoulders, workouts: ["Press & Raise", "Seated & Cables"] },
];

const BUILD_PICKS = ["Bench Press", "Incline Dumbbell Press", "Seated Dumbbell Shoulder Press", "Lateral Raise", "Triceps Pushdown"];

/**
 * Chapter 07, Make training yours: after the visitor has seen what Stack does, how easy it is to
 * begin. The four ways to start are the app's own (Routines → + and the empty Mine tab, Build 22);
 * each turns an intention into a workout. The only question asked here is how many days you train.
 */
export function Plan({ stackers = false }: { stackers?: boolean }) {
  const { days, setDays } = useDemoJourney();
  const [way, setWay] = useState<WayId>("plan");
  const plan = EXAMPLE_PLANS[days];
  const states = useMemo(() => statesOf(plan.exercises), [plan]);
  const choose = (next: WayId) => { setWay(next); track("routine_interaction", { action: "way", value: next }); };

  return (
    <section className="chapter plan2" id="plan" data-chapter="plan" aria-labelledby="plan-title">
      <ChapterHead number="07" label="MAKE TRAINING YOURS" id="plan-title" title="What are we training today?">
        Bring your own routine, try something new or let Stack build a plan around your goals and the time you have.
      </ChapterHead>

      <div className="ways2" role="tablist" aria-label="Ways to start">
        {WAYS.map((item) => (
          <button key={item.id} type="button" role="tab" id={`way-${item.id}`} aria-selected={way === item.id} aria-controls={`way-panel-${item.id}`}
            className={`ways2__tab${way === item.id ? " is-on" : ""}`} onClick={() => choose(item.id)}>
            <Icon name={item.icon} size={20} stroke={1.8} />
            <span><b>{item.title}</b><small>{item.line}</small></span>
          </button>
        ))}
      </div>

      <div className="ways2__panel" role="tabpanel" id="way-panel-plan" aria-labelledby="way-plan" hidden={way !== "plan"}>
        <div className="plan plan--v2">
          <Reveal className="plan__copy">
            <ol className="plan__steps">
              {QUESTIONS.map((item, index) => (
                <li key={item.q}>
                  <span className="mono">{index + 1}</span>
                  <span>
                    <small>{item.q}</small>
                    {item.a ? <b>{item.a}</b> : (
                      <span className="plan__days" role="group" aria-label="Training days a week">
                        {PLAN_DAYS.map((count) => (
                          <button key={count} type="button" className={days === count ? "is-on" : ""} aria-pressed={days === count}
                            onClick={() => { setDays(count); track("routine_interaction", { action: "plan_days", value: count }); }}>{count} days</button>
                        ))}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ol>
            <p className="plan__hint"><span className="story__hint-dot" />Pick how many days you train. The rest of the page uses your answer.</p>
          </Reveal>
          <Reveal className="plan-card" delay={100} aria-label="A plan Stack builds, as an example">
            <p className="plan-card__read mono">COMFORTABLE · BALANCED PHYSIQUE</p>
            <p className="plan-card__ready">Your training plan is ready.</p>
            <div className="plan-card__pick">
              <div className="plan-card__top">
                <div>
                  <p className="plan-card__tag mono">RECOMMENDED</p>
                  <p className="plan-card__name">{plan.name}</p>
                  <p className="plan-card__meta mono">{plan.days} days a week</p>
                </div>
                <BodyFigure states={states} interactive={false} className="plan-card__figure" label="Stack’s 3D figure with the muscles this plan trains lit" />
              </div>
              <div className="plan-card__days" aria-live="polite">
                {plan.workouts.map((day, index) => (
                  <span key={day}><i className="mono">{"ABCDEF"[index]}</i>{day}</span>
                ))}
              </div>
              <p className="plan-card__why">{plan.why}</p>
              <p className="plan-card__link">See the workouts<Icon name="chevronRight" size={15} /></p>
            </div>
            <p className="example-note">An example. Your plan also follows your other three answers.</p>
          </Reveal>
        </div>
      </div>

      <div className="ways2__panel" role="tabpanel" id="way-panel-paste" aria-labelledby="way-paste" hidden={way !== "paste"}>
        <p className="ways2__lede">Paste what you already train, from your notes or anywhere else. Stack sorts it into workouts you can review and edit.</p>
        <RoutineImportDemo />
      </div>

      <div className="ways2__panel" role="tabpanel" id="way-panel-pick" aria-labelledby="way-pick" hidden={way !== "pick"}>
        <p className="ways2__lede">Explore holds eight workouts, two for each part of the week. Open one and start, or save it to your routines.</p>
        <div className="curated">
          {CURATED.map((group) => (
            <article key={group.group} className="curated__group" style={{ "--c": group.color } as CSSProperties}>
              <p className="curated__name"><i />{group.group}</p>
              <ul>{group.workouts.map((name) => <li key={name}>{name}<Icon name="chevronRight" size={15} /></li>)}</ul>
            </article>
          ))}
        </div>
      </div>

      <div className="ways2__panel" role="tabpanel" id="way-panel-build" aria-labelledby="way-build" hidden={way !== "build"}>
        <p className="ways2__lede">Choose from 190 illustrated exercises, set the order, pair two as a superset. Keep variations of the same routine for the days that go differently.</p>
        <ol className="builder">
          {BUILD_PICKS.map((name, index) => (
            <li key={name}>
              <span className="mono">{index + 1}</span>
              <img src={artFor(name).image} alt="" width={56} height={56} loading="lazy" decoding="async" />
              <b>{name}</b>
            </li>
          ))}
        </ol>
      </div>

      <ul className="also">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <li><Icon name="download" size={17} stroke={1.8} /><span>Coming from Hevy? <a href="/guides/switch-from-hevy">Bring your workout history</a> from its export file.</span></li>
        <li><Icon name="link" size={17} stroke={1.8} /><span>Send a routine as a link. They save their own copy.</span></li>
        {stackers && <li><Icon name="userPlus" size={17} stroke={1.8} /><span>Stackers: save the workouts your friends send you.</span></li>}
      </ul>
    </section>
  );
}
