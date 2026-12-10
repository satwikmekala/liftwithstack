"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { BodyFigure } from "@/components/body/BodyFigure";
import { MiniStack } from "@/components/stack/MiniStack";
import { LiftLine, SetCard, WorkoutCard } from "@/components/world/Fragments";
import { useScene } from "@/components/ui/useScene";
import { regionsOf } from "@/lib/body/demo";
import { REGION_INFO } from "@/lib/body/regions";
import { THURSDAY, THURSDAY_ID, THURSDAY_STATES, WORLD_FRIENDS, yourWorld } from "@/lib/world";

const BEATS = [
  { kicker: "THIS IS STACK", title: "Every block is a workout.", body: "This one is Thursday." },
  { kicker: "ONE WORKOUT", title: "Chest and Triceps.", body: "Six exercises, 19 sets, 52 minutes." },
  { kicker: "LOGGED", title: "Every set in one tap.", body: "Last time’s weight is already there." },
  { kicker: "TRAINED", title: "Chest, shoulders, triceps.", body: "The muscles it worked, on your own body map." },
  { kicker: "STRONGER", title: "12.5 kg more than July.", body: "Same 8 reps on Bench Press." },
  { kicker: "TOGETHER", title: "Next to the people you train with.", body: "Friends see what you choose to share." },
] as const;

/**
 * Direction B, "one workout becomes a world": the hero's Stack, then the workout under its top
 * block, followed outward through logging, muscles, progress and friends. Scroll moves it;
 * nothing waits on an animation, and every beat's words are in the page.
 */
export function OpeningWorld() {
  const [awake, setAwake] = useState(false);
  const scene = useScene<HTMLElement>(BEATS.length, (beat) => { if (beat >= 2) setAwake(true); });
  const tower = useMemo(() => yourWorld(), []);
  const trained = regionsOf(THURSDAY_STATES).filter((region) => THURSDAY_STATES[region] === "primary");

  return (
    <section ref={scene} className="world" data-beat="0" aria-label="This is Stack" style={{ "--beats": BEATS.length } as CSSProperties}>
      <div className="world__stage">
        <ol className="world__captions">
          {BEATS.map((beat, index) => (
            <li key={beat.kicker} className="world__caption" style={{ "--i": index } as CSSProperties}>
              <p className="world__kicker mono"><span>{String(index + 1).padStart(2, "0")}</span>{beat.kicker}</p>
              <h3 className="world__title">{beat.title}</h3>
              <p className="world__body">{beat.body}</p>
            </li>
          ))}
        </ol>

        <div className="world__scene" aria-hidden="true">
          <div className="world__tower">
            <MiniStack slabs={tower} width={300} height={520} unit={13} base="plinth" glow selected={THURSDAY_ID} quietHistory className="world__mini" />
            <span className="world__tag mono">THU · CHEST AND TRICEPS</span>
          </div>
          <div className="world__piece world__piece--card"><WorkoutCard /></div>
          <div className="world__piece world__piece--set"><SetCard done /></div>
          <div className="world__piece world__piece--body">
            {awake && <BodyFigure states={THURSDAY_STATES} focus={null} interactive={false} label="Muscles trained by Chest and Triceps" className="world__body-figure" />}
            <ul className="world__muscles mono">{trained.map((region) => <li key={region}>{REGION_INFO[region].name}</li>)}</ul>
          </div>
          <div className="world__piece world__piece--line">
            <p className="world__line-head"><span>Bench Press</span><b className="mono">82.5 kg × 8</b><em className="mono">PR</em></p>
            <LiftLine />
          </div>
          <div className="world__friends">
            {WORLD_FRIENDS.map((friend, index) => (
              <figure key={friend.id} className="world__friend" style={{ "--i": index } as CSSProperties}>
                <MiniStack slabs={[...friend.history.slice(-8), ...friend.slabs]} width={150} height={300} unit={13} base="shadow" />
                <figcaption>{friend.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      <p className="world__note">An example Stack. Yours is built from your own workouts. {THURSDAY.records} PR shown in gold.</p>
    </section>
  );
}
