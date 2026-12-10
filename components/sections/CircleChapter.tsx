"use client";

import { useState, type CSSProperties } from "react";
import { NudgeSheet, ShareSwitch, StackersRow, WorkoutCard } from "@/components/circle/CircleUI";
import { CircleStory } from "@/components/circle/CircleStory";
import { MiniStack } from "@/components/stack/MiniStack";
import type { CircleAvailability } from "@/lib/availability";
import { ANI_LEGS, PEOPLE, WEEK_FEED, YOUR_PUSH, type PersonId } from "@/lib/circle-story";
import { track } from "@/lib/analytics";

const ROOM: PersonId[] = ["dev", "you", "ani", "vishwa"];
const FEED_FOR: Partial<Record<PersonId, (typeof WEEK_FEED)[number]["workouts"][number]>> = {
  ani: ANI_LEGS, dev: WEEK_FEED[3].workouts[0], vishwa: WEEK_FEED[2].workouts[0], you: YOUR_PUSH,
};

/**
 * Chapter 06, Private Circle. Three fictional friends and the visitor over one week (5–11 Oct).
 * First the room: everyone's Stack, side by side, to explore. Then, where those features are
 * available, one story on your own phone: Ani's squat PR in This Week, a cheer, a reply about that
 * PR, and the leg workout he sends you to open and save.
 * Each part takes its availability from lib/availability.ts; nothing unconfirmed renders in production.
 */
export function CircleChapter({ features }: { features: CircleAvailability }) {
  const [who, setWho] = useState<PersonId>("ani");
  const [cheered, setCheered] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [share, setShare] = useState(true);
  const conversation = features.week && features.talk;
  const pick = (id: PersonId) => { setWho(id); setSent(null); track("circle_interaction", { action: "tower", value: id }); };

  const panel = () => {
    const workout = FEED_FOR[who];
    if (who === "you") {
      return <>
        {features.week && workout && share ? <WorkoutCard workout={workout} cheer={features.cheers} reply={features.talk} /> : <p className="cx-panel__line">This week: 3 workouts. {share ? "" : "Thursday stays private."}</p>}
        <ShareSwitch on={share} onToggle={() => setShare((value) => !value)} />
        <p className="cx-hint">Every workout gets its own Share to Circle switch when you save it.</p>
      </>;
    }
    if (features.week && workout) {
      return <>
        <WorkoutCard workout={workout} cheer={features.cheers} reply={features.talk} cheered={who === "ani" && cheered} lit={who === "ani" && cheered}
          onCheer={() => { setCheered((value) => !value); track("circle_interaction", { action: "cheer" }); }} />
        <p className="cx-hint">{who === "ani" ? (features.cheers ? (cheered ? "Ani sees “Cheered on by Wik” on his workout." : "He just hit a squat PR. Tap the bolt to cheer him on.") : "He just hit a squat PR.")
          : who === "dev" ? "Dev shares his workouts but keeps his weights to himself." : features.stackers ? "Vishwa trained Pull on Wednesday and sent you the workout." : "Vishwa trained Pull on Wednesday."}</p>
        {who === "vishwa" && features.stackers && <StackersRow saved={saved} onSave={() => setSaved((value) => !value)} />}
      </>;
    }
    return <>
      <p className="cx-panel__line"><b>{PEOPLE[who].name}</b> · {PEOPLE[who].workouts} workouts this week</p>
      <NudgeSheet to={who} sent={sent} onSend={(line) => { setSent(line); track("circle_interaction", { action: "nudge" }); }} />
    </>;
  };

  return (
    <section className="chapter cx cx-final" id="circle" data-chapter="together" aria-labelledby="circle-title">
      <header className="cx-intro">
        <p className="chapter-head__label mono"><span>06</span>PRIVATE CIRCLE</p>
        <h2 id="circle-title" className="cx-intro__title">Keep up with your gym friends.</h2>
        <p className="cx-intro__line">{features.week && features.cheers
          ? `See what your friends are training, cheer them on when they hit a PR${features.stackers ? " and share workouts with each other" : ""}.`
          : "See how your friends’ weeks are going and send a nudge when they need one."}</p>
      </header>

      <div className="cx-room__stage">
        <div className="cx-room__floor" role="group" aria-label="Your circle’s Stacks. Choose someone to see their week.">
          {ROOM.map((id, index) => {
            const person = PEOPLE[id];
            return (
              <button key={id} type="button" className={`cx-room__tower${who === id ? " is-on" : ""}`} style={{ "--i": index } as CSSProperties} onClick={() => pick(id)} aria-pressed={who === id}>
                <MiniStack slabs={[...person.history.slice(-5), ...person.week]} width={id === "you" ? 190 : 160} height={id === "you" ? 360 : 320} unit={17} base="shadow" glow={who === id} />
                <span>{person.name}</span>
              </button>
            );
          })}
        </div>
        <div className="cx-room__panel" aria-live="polite" key={who}>{panel()}</div>
      </div>

      {conversation && <div className="cstory">
        <div>
          <h3 className="cstory__title">A PR worth celebrating.</h3>
          <p className="cstory__body">Cheer Ani on, ask how he did it{features.stackers ? " and try his leg workout yourself" : ""}.</p>
        </div>
        <CircleStory cheers={features.cheers} stackers={features.stackers} prReplies={features.prReplies} />
      </div>}

      <p className="cx-privacy">Your Circle is invite-only, and you decide which workouts and details to share.{features.talk ? " Conversations stay between you and your friend." : ""}</p>
      <p className="example-note example-note--center">Dev, Ani and Vishwa are examples.</p>
    </section>
  );
}
