"use client";

import type { CSSProperties, ReactNode } from "react";
import { MiniStack } from "@/components/stack/MiniStack";
import { Icon } from "@/components/ui/Icon";
import { block } from "@/lib/stack/model";
import { FOR_YOU, FOR_YOU_LINE, PEOPLE, SHARED_ROUTINE, THREAD, type PersonId, type SharedWorkout } from "@/lib/circle-story";

/*
 * Circle's real surfaces (features/circle, Build 22), drawn for the web at the app's metrics:
 * the This Week card, For you, a one-to-one conversation, My Circle tiles and the Stackers row.
 * Each takes the parts that availability allows (cheers, replies) as props.
 */

export function Avatar({ who, size = 24 }: { who: PersonId; size?: number }) {
  const person = PEOPLE[who];
  return <span className="c-avatar" style={{ width: size, height: size, "--tone": person.tone, fontSize: size * 0.46 } as CSSProperties} aria-hidden="true">{who === "you" ? "W" : person.name[0]}</span>;
}

function Bolt({ on = false }: { on?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.2 2 4.8 13.4h6.1L10 22l8.4-11.4h-6.1L13.2 2Z" fill={on ? "#FF7A3D" : "none"} stroke={on ? "#FF7A3D" : "#A99F91"} strokeWidth={1.8} strokeLinejoin="round" />
    </svg>
  );
}

/** The compact This Week card. `cheer` and `reply` only render when those features are available. */
export function WorkoutCard({ workout, cheer, reply, cheered = false, onCheer, onReply, lit = false, className = "", viewer = "you", cheeredBy }: {
  workout: SharedWorkout; cheer: boolean; reply: boolean; cheered?: boolean; onCheer?: () => void; onReply?: () => void; lit?: boolean; className?: string;
  /** Whose phone this card is on: their own card reads "You" and has no bolt. */
  viewer?: PersonId;
  /** Names for "Cheered on by …" on the owner's card, as the owner sees them. */
  cheeredBy?: string[];
}) {
  const person = PEOPLE[workout.who];
  const own = workout.who === viewer;
  const cheerNames = cheeredBy ?? workout.cheeredBy?.map((id) => PEOPLE[id].name);
  return (
    <article className={`c-card${own ? " is-own" : ""}${lit ? " is-lit" : ""} ${className}`} aria-label={`${own ? "Your" : `${person.name}’s`} ${workout.title} workout`}>
      <header className="c-card__who">
        <Avatar who={workout.who} /><b>{own ? "You" : person.name}</b>
        <span>{workout.day}</span><Icon name="chevronRight" size={15} color="#6F6558" />
      </header>
      <div className="c-card__body">
        <div><p className="c-card__title">{workout.title}</p><p className="c-card__muscles">{workout.muscles}</p></div>
        <MiniStack slabs={[block(`${workout.id}-mark`, workout.color, 1.15, Boolean(workout.record_count))]} width={86} height={62} unit={20} base="none" />
      </div>
      <footer className="c-card__foot">
        <div>
          <p className="c-card__count">{workout.exercises} exercises{workout.record_count ? <span className="c-pr"><Icon name="trophy" size={12} color="#FFDE4D" />{workout.record_count} PR</span> : null}</p>
          {workout.record && workout.record_count ? <p className="c-card__record"><b>{workout.record.lift}</b> — {workout.record.set}</p> : null}
          {own && cheerNames && cheerNames.length > 0 && cheer && <p className="c-card__cheered">Cheered on by {cheerNames.join(" and ")}</p>}
        </div>
        {!own && <div className="c-card__actions">
          {reply && <button type="button" className="c-round" aria-label={`Reply to ${person.name}`} onClick={onReply}><Icon name="reply" size={18} color="#A99F91" /></button>}
          {cheer && <button type="button" className={`c-bolt${cheered ? " is-on" : ""}`} aria-pressed={cheered} aria-label={cheered ? "You cheered" : `Cheer on ${person.name}`} onClick={onCheer}><Bolt on={cheered} /></button>}
        </div>}
      </footer>
    </article>
  );
}

/** For you: only the words friends sent you and what they did towards you. */
export function ForYou({ fresh = true, cheer }: { fresh?: boolean; cheer: boolean }) {
  return (
    <section className={`c-foryou${fresh ? " is-new" : ""}`} aria-label="For you, only you see this">
      <header><span className="c-foryou__head">{fresh ? <><i />NEW</> : "FOR YOU"}</span><span className="c-foryou__private">Only you see these <Icon name="chevronRight" size={13} color="#6F6558" /></span></header>
      {FOR_YOU.map((row) => (
        <div key={row.who} className="c-talkrow">
          <Avatar who={row.who} size={30} />
          <div><p><b>{PEOPLE[row.who].name}</b> <span>{row.verb}</span></p><p className="c-talkrow__text">{row.text}</p></div>
          <time>{row.time}</time>
        </div>
      ))}
      {cheer && <p className="c-foryou__line"><i />{FOR_YOU_LINE}</p>}
    </section>
  );
}

/** A private conversation: one friend, a lock, messages about a workout. */
export function Thread({ upto = THREAD.length, liked = true, about = true, viewer = "you" }: { upto?: number; liked?: boolean; about?: boolean; viewer?: "you" | "ani" }) {
  // On Ani's phone the same messages sit on the other side, and the conversation is with "Wik".
  const other = viewer === "you" ? "Ani" : "Wik";
  return (
    <section className="c-thread" aria-label={`Private conversation with ${other}`}>
      <header className="c-thread__head"><b>{other}</b><Icon name="lock" size={12} color="#A99F91" /><span>Only the two of you</span></header>
      <ol>
        {THREAD.slice(0, upto).map((message, index) => (
          <li key={index} className={`c-msg c-msg--${message.from === viewer ? "you" : "ani"}${message.kind === "nudge" ? " is-curated" : ""}`}>
            {message.about && about && <span className="c-msg__about"><Icon name="cornerDownRight" size={12} color="#A99F91" />{message.about}</span>}
            <p>{message.text}{message.liked && liked && <span className="c-msg__like"><Bolt on /></span>}</p>
            <time>{message.time}</time>
          </li>
        ))}
      </ol>
      <div className="c-thread__composer" aria-hidden="true"><span className="c-chip"><i style={{ background: "#B5E53F" }} />Legs</span><span className="c-field">Reply to {other}…</span></div>
    </section>
  );
}

/** My Circle's tile for one person: name, count (never a rank) and this week's Stack. */
export function Tile({ who, selected = false, onSelect, children }: { who: PersonId; selected?: boolean; onSelect?: () => void; children?: ReactNode }) {
  const person = PEOPLE[who];
  return (
    <button type="button" className={`c-tile${selected ? " is-selected" : ""}`} onClick={onSelect} aria-pressed={selected}>
      <span className="c-tile__name"><Avatar who={who} size={22} />{person.name}</span>
      <span className="c-tile__count">{person.workouts} workouts</span>
      <MiniStack slabs={person.week} width={120} height={96} unit={14} base="shadow" />
      {children}
    </button>
  );
}

/** Routines → Stackers: a workout a friend sent you. Sets and reps are the routine's, not anyone's lifts. */
export function StackersRow({ saved = false, onSave }: { saved?: boolean; onSave?: () => void }) {
  return (
    <div className="c-stackers">
      <p className="c-stackers__eyebrow mono">FROM YOUR CIRCLE</p>
      <div className="c-stackers__row">
        <MiniStack slabs={[block("vishwa-routine", "#4F8BFF", 1.15)]} width={52} height={40} unit={14} base="none" />
        <div><b>{SHARED_ROUTINE.title}</b><small className="mono">{SHARED_ROUTINE.meta}</small><span><Avatar who="vishwa" size={16} />Vishwa · {SHARED_ROUTINE.when}</span></div>
        <button type="button" className={`c-save${saved ? " is-saved" : ""}`} onClick={onSave}>{saved ? <><Icon name="check" size={14} stroke={3} />Saved</> : "Save to my routines"}</button>
      </div>
      <p className="c-stackers__note">Sets and reps are what the routine asks for, not what anyone lifted.</p>
    </div>
  );
}

/** The save sheet's switch: every workout is shared only if you leave this on. */
export function ShareSwitch({ on, onToggle }: { on: boolean; onToggle?: () => void }) {
  return (
    <div className="c-share">
      <div><b>Share to Circle</b><small>{on ? "Visible to your friends." : "Only visible to you."}</small></div>
      <button type="button" role="switch" aria-checked={on} aria-label="Share to Circle" className={`c-switch${on ? " is-on" : ""}`} onClick={onToggle}><i /></button>
    </div>
  );
}

/** The nudge sheet (NudgeSheet.tsx): your own words, or one tap on a line that's true today. */
export function NudgeSheet({ to, sent, onSend }: { to: PersonId; sent: string | null; onSend: (line: string) => void }) {
  const name = PEOPLE[to].name;
  const lines = ["Good work today 🙌", "That’s a strong week 💪", "Proud of you 🫶"];
  if (sent) {
    return (
      <div className="c-nudge is-sent" role="status">
        <p className="c-nudge__sent">Sent to {name}</p>
        <p className="c-nudge__quote">“{sent}”</p>
      </div>
    );
  }
  return (
    <div className="c-nudge">
      <p className="c-nudge__title">Say something to {name}</p>
      <span className="c-nudge__field" aria-hidden="true">Write your own…<i><Icon name="arrowUp" size={14} stroke={2.6} color="#13110E" /></i></span>
      <p className="c-nudge__or">Or tap one to send it</p>
      <ul>{lines.map((line) => <li key={line}><button type="button" onClick={() => onSend(line)}>{line}</button></li>)}</ul>
    </div>
  );
}
