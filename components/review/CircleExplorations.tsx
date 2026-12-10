"use client";

import { useState, type CSSProperties } from "react";
import { ForYou, ShareSwitch, StackersRow, Thread, Tile, WorkoutCard } from "@/components/circle/CircleUI";
import { MiniStack } from "@/components/stack/MiniStack";
import { useScene } from "@/components/ui/useScene";
import { ANI_LEGS, PEOPLE, WEEK_FEED, YOUR_PUSH, type PersonId } from "@/lib/circle-story";

export function CircleIntro() {
  return (
    <header className="cx-intro">
      <p className="chapter-head__label mono"><span>06</span>PRIVATE CIRCLE</p>
      <h2 className="cx-intro__title">Good things grow together.</h2>
      <p className="cx-intro__line">Different workouts. Different goals. Still showing up for each other.</p>
    </header>
  );
}

export function PrivacyLine() {
  return <p className="cx-privacy">Only people you both accept see anything. You choose what they see, down to each workout. Conversations stay between the two of you.</p>;
}

/* ── A: a room of Stacks ───────────────────────────────────────────── */
const ROOM: PersonId[] = ["dev", "you", "ani", "vishwa"];

export function CircleRoom() {
  const [who, setWho] = useState<PersonId>("ani");
  const [cheered, setCheered] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <section className="cx cx-room">
      <CircleIntro />
      <div className="cx-room__stage">
        <div className="cx-room__floor" role="group" aria-label="Your circle’s Stacks">
          {ROOM.map((id, index) => {
            const person = PEOPLE[id];
            return (
              <button key={id} type="button" className={`cx-room__tower${who === id ? " is-on" : ""}`} style={{ "--i": index } as CSSProperties} onClick={() => setWho(id)} aria-pressed={who === id}>
                <MiniStack slabs={[...person.history.slice(-9), ...person.week]} width={id === "you" ? 210 : 170} height={id === "you" ? 440 : 380} unit={17} base="shadow" glow={who === id} />
                <span>{person.name}</span>
              </button>
            );
          })}
        </div>
        <div className="cx-room__panel" aria-live="polite">
          {who === "ani" && <><WorkoutCard workout={ANI_LEGS} cheer reply cheered={cheered} onCheer={() => setCheered((value) => !value)} lit={cheered} /><p className="cx-hint">{cheered ? "Ani sees “Cheered on by You”. Only she sees who cheered." : "Tap the bolt to cheer."}</p></>}
          {who === "you" && <><WorkoutCard workout={YOUR_PUSH} cheer reply /><ShareSwitch on /></>}
          {who === "dev" && <><WorkoutCard workout={WEEK_FEED[3].workouts[0]} cheer reply /><p className="cx-hint">Dev shares his Stack and workouts, but not weights and reps, so no PR line.</p></>}
          {who === "vishwa" && <StackersRow saved={saved} onSave={() => setSaved((value) => !value)} />}
        </div>
      </div>
      <PrivacyLine />
    </section>
  );
}

/* ── B: a week among friends ───────────────────────────────────────── */
const DAYS = [
  { label: "MON", note: "Dev trained Push.", feed: 3 },
  { label: "WED", note: "Vishwa trained Pull, and sent you the routine.", feed: 2 },
  { label: "THU", note: "You trained Chest and Triceps, and left Share to Circle on.", feed: 1 },
  { label: "SAT", note: "Ani squatted 85 kg for five. A PR.", feed: 0 },
  { label: "SAT", note: "You cheered. Ani wrote back, just to you.", feed: 0 },
] as const;

export function CircleWeek() {
  const scene = useScene<HTMLDivElement>(DAYS.length);
  return (
    <section className="cx cx-week">
      <CircleIntro />
      <div ref={scene} className="cx-week__scroll" data-beat="0" style={{ "--beats": DAYS.length } as CSSProperties}>
        <div className="cx-week__stage">
          <div className="cx-week__side">
            <p className="cx-week__range mono">‹ 5–11 OCT ›</p>
            <ol className="cx-week__days">{DAYS.map((day, index) => <li key={index} style={{ "--i": index } as CSSProperties}><b className="mono">{day.label}</b><span>{day.note}</span></li>)}</ol>
          </div>
          <div className="cx-week__feed">
            <div className="cx-week__item cx-week__item--for"><ForYou cheer /></div>
            <div className="cx-week__item cx-week__item--ani"><WorkoutCard workout={ANI_LEGS} cheer reply cheered className="cx-week__ani" /></div>
            <div className="cx-week__item cx-week__item--you"><WorkoutCard workout={YOUR_PUSH} cheer reply /></div>
            <div className="cx-week__item cx-week__item--vishwa"><WorkoutCard workout={WEEK_FEED[2].workouts[0]} cheer reply /><StackersRow /></div>
            <div className="cx-week__item cx-week__item--dev"><WorkoutCard workout={WEEK_FEED[3].workouts[0]} cheer reply /></div>
          </div>
        </div>
      </div>
      <PrivacyLine />
    </section>
  );
}

/* ── C: a conversation through training ────────────────────────────── */
const STEPS = [
  { title: "Ani finishes Legs.", body: "She leaves Share to Circle on. Her weights go with it, because she shares them." },
  { title: "It lands in your week.", body: "Her card, her block, her PR. Nobody else’s workouts, and nothing she kept private." },
  { title: "You cheer.", body: "One tap on the bolt. Ani sees who cheered, in words, never a count." },
  { title: "Then a few words.", body: "A reply about her Legs workout opens a conversation only the two of you can see." },
] as const;

export function CircleConversation() {
  const scene = useScene<HTMLDivElement>(STEPS.length);
  return (
    <section className="cx cx-talk">
      <CircleIntro />
      <div ref={scene} className="cx-talk__scroll" data-beat="0" style={{ "--beats": STEPS.length } as CSSProperties}>
        <div className="cx-talk__stage">
          <ol className="cx-talk__steps">{STEPS.map((step, index) => <li key={step.title} style={{ "--i": index } as CSSProperties}><b>{step.title}</b><span>{step.body}</span></li>)}</ol>
          <div className="cx-talk__devices">
            <figure className="cx-talk__device cx-talk__device--ani">
              <figcaption className="mono"><i style={{ background: PEOPLE.ani.tone }} />ANI’S PHONE</figcaption>
              <div className="cx-talk__screen">
                <div className="cx-talk__layer cx-talk__save"><p className="cx-talk__screen-title">Legs</p><p className="cx-talk__sub">6 exercises · 1 PR</p><ShareSwitch on /></div>
                <div className="cx-talk__layer cx-talk__own"><WorkoutCard workout={{ ...ANI_LEGS, who: "you", cheeredBy: [] }} cheer reply /><p className="cx-talk__cheered">Cheered on by Wik</p></div>
                <div className="cx-talk__layer cx-talk__ani-thread"><Thread upto={4} /></div>
              </div>
            </figure>
            <span className="cx-talk__link" aria-hidden="true" />
            <figure className="cx-talk__device cx-talk__device--you">
              <figcaption className="mono"><i style={{ background: PEOPLE.you.tone }} />YOUR PHONE</figcaption>
              <div className="cx-talk__screen">
                <div className="cx-talk__layer cx-talk__wait"><p className="cx-talk__sub">This Week · 5–11 Oct</p><WorkoutCard workout={YOUR_PUSH} cheer reply /></div>
                <div className="cx-talk__layer cx-talk__feed"><p className="cx-talk__sub">Today</p><WorkoutCard workout={ANI_LEGS} cheer reply cheered={false} /></div>
                <div className="cx-talk__layer cx-talk__cheer"><p className="cx-talk__sub">Today</p><WorkoutCard workout={ANI_LEGS} cheer reply cheered lit /></div>
                <div className="cx-talk__layer cx-talk__you-thread"><Thread upto={4} /></div>
              </div>
            </figure>
          </div>
        </div>
      </div>
      <PrivacyLine />
    </section>
  );
}
