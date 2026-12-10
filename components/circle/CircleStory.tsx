"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Phone, StatusBar } from "@/components/phone/Phone";
import { MiniStack } from "@/components/stack/MiniStack";
import { Icon } from "@/components/ui/Icon";
import { Avatar, WorkoutCard } from "@/components/circle/CircleUI";
import { ANI_LEGS, ANI_SHARED, STORY_STEPS, storyPath, WEEK_FEED, type StoryStep } from "@/lib/circle-story";
import { block } from "@/lib/stack/model";
import { muscle } from "@/lib/tokens";
import { track } from "@/lib/analytics";

/*
 * One phone, the visitor's own, and one story: Ani's Legs workout with a Barbell Squat PR lands in
 * This Week; you cheer it, reply about that PR in your private conversation, Ani answers and sends
 * you the workout, and you open it and save a copy. Screens follow the app (features/circle,
 * TalkScreen, the shared-workout preview); nothing is sent anywhere.
 *
 * It plays once by itself when it comes into view (paused off screen and with reduced motion);
 * the first tap or key press hands control to the visitor. Replay starts it again.
 */

const STEPS = STORY_STEPS;
type Step = StoryStep;
const HOLD: Record<Step, number> = { feed: 1500, cheer: 1300, talk: 1100, about: 1000, typing: 1500, sent: 900, reply: 2300, workout: 2200, save: 2400 };
const MESSAGE = "That’s heavy 🔥";

/** What a screen reader hears at each step. */
const SAY: Record<Step, string> = {
  feed: "This Week. Ani’s Legs workout, today, with a Barbell Squat PR, 85 kg for 5.",
  cheer: "You cheered Ani’s workout.",
  talk: "Your conversation with Ani opens. Only the two of you see it.",
  about: "About: his Barbell Squat PR.",
  typing: `You type: ${MESSAGE}`,
  sent: `Sent: ${MESSAGE}`,
  reply: "Ani replies: Thanks bro. Try my workout out. He shares his Legs workout with you.",
  workout: "Ani’s Legs workout: six exercises with the sets and reps it asks for.",
  save: "Saved to My Routines as “Legs”, your own copy.",
};

const at = (step: Step, from: Step) => STEPS.indexOf(step) >= STEPS.indexOf(from);


export function CircleStory({ cheers, stackers, prReplies }: { cheers: boolean; stackers: boolean; prReplies: boolean }) {
  const [step, setStep] = useState<Step>("feed");
  const [typed, setTyped] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const [tap, setTap] = useState<string | null>(null);
  // Save to my routines: the choice of how to save, then the saved state, as the app confirms it.
  const [saved, setSaved] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  // Steps this demo can show, given what the site may say: no cheers → skip the cheer; no Stackers → end at the replies.
  const path = useMemo(() => storyPath({ cheers, prReplies, stackers }), [cheers, prReplies, stackers]);
  const last: Step = path[path.length - 1];
  /** The step after this one that the site may show. */
  const next = useCallback((step: Step): Step => path.find((item) => STEPS.indexOf(item) > STEPS.indexOf(step)) ?? last, [path, last]);
  const skip = useCallback((target: Step): Step => (path.includes(target) ? target : next(target)), [path, next]);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.45 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Autoplay: only while on screen, never with reduced motion, and never after the visitor takes over.
  useEffect(() => {
    if (!auto || !visible || step === last) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = skip(next(step));
    const timer = window.setTimeout(() => {
      setTap(target === "cheer" ? "bolt" : target === "talk" ? "reply" : target === "about" ? "pr" : target === "sent" ? "send" : target === "workout" ? "shared" : target === "save" ? "save" : null);
      window.setTimeout(() => setStep(target), target === "typing" || target === "reply" ? 0 : 260);
    }, HOLD[step]);
    return () => window.clearTimeout(timer);
  }, [auto, visible, step, last, skip, next]);

  // The message types itself out, a character at a time, as a keyboard would.
  useEffect(() => {
    if (step !== "typing") return;
    const characters = [...MESSAGE];
    if (typed >= characters.length) return;
    const timer = window.setTimeout(() => setTyped((count) => count + 1), auto ? 70 : 0);
    return () => window.clearTimeout(timer);
  }, [step, typed, auto]);

  useEffect(() => { if (!tap) return; const timer = window.setTimeout(() => setTap(null), 420); return () => window.clearTimeout(timer); }, [tap]);
  // After the choice sheet, "Save as a routine of my own" is chosen.
  useEffect(() => {
    if (step !== "save") return;
    const timer = window.setTimeout(() => setSaved(true), 1100);
    return () => window.clearTimeout(timer);
  }, [step]);

  /** A visitor's tap: take over from autoplay and move to that step. */
  const act = (target: Step, action: string) => {
    setAuto(false);
    setTap(null);
    if (target === "sent") setTyped([...MESSAGE].length);
    if (target === "save") setSaved(false);
    setStep(skip(target));
    track("circle_interaction", { action });
  };
  const replay = () => { setStep("feed"); setTyped(0); setSaved(false); setAuto(true); track("circle_interaction", { action: "replay" }); };
  const forward = () => { if (step === "typing") { act("sent", "send"); return; } act(next(step), "next"); };

  const screen = at(step, "workout") ? "workout" : at(step, "talk") ? "talk" : "feed";
  const text = step === "typing" ? [...MESSAGE].slice(0, typed).join("") : "";

  return (
    <div ref={root} className={`story-phone is-${step}`} data-step={step}>
      <Phone label="Stack’s Circle on iPhone: This Week, a private conversation with Ani and his shared workout" className="story-phone__device">
        <div className={`cs cs--${screen}`}>
          <StatusBar time="6:12" />

          {/* This Week */}
          <section className="cs-screen cs-feed" aria-hidden={screen !== "feed"}>
            <header className="cs-head">
              <p className="cs-head__title">Circle</p>
              <p className="cs-head__week"><Icon name="chevronLeft" size={13} color="#6F6558" />5–11 Oct<Icon name="chevronRight" size={13} color="#6F6558" /></p>
              <div className="cs-seg"><span className="is-on">This Week</span><span>My Circle</span></div>
            </header>
            <div className="cs-feed__scroll">
              <p className="cs-day">Today</p>
              <div className={`cs-target${tap === "bolt" || tap === "reply" ? " is-tapping" : ""}`} data-tap={tap ?? undefined}>
                <WorkoutCard workout={ANI_LEGS} cheer={cheers} reply cheered={at(step, "cheer") && cheers} lit={step === "cheer"}
                  onCheer={() => act("cheer", "cheer")} onReply={() => act("talk", "reply")} />
              </div>
              <p className="cs-day">Thursday</p>
              <WorkoutCard workout={{ ...WEEK_FEED[1].workouts[0], cheeredBy: cheers ? ["dev"] : [] }} cheer={cheers} reply />
              <p className="cs-day">Wednesday</p>
              <WorkoutCard workout={WEEK_FEED[2].workouts[0]} cheer={cheers} reply />
            </div>
          </section>

          {/* The conversation with Ani */}
          <section className="cs-screen cs-talk" aria-hidden={screen !== "talk"}>
            <header className="cs-talk__head">
              <span className="cs-back"><Icon name="chevronLeft" size={20} color="#F5F0E8" /></span>
              <p><b>Ani</b><Icon name="lock" size={12} color="#A99F91" /></p>
              <small>Only the two of you</small>
            </header>
            <ol className="cs-thread">
              {cheers && <li className="cs-event">You cheered Ani’s Legs</li>}
              {at(step, "sent") && <li className="cs-msg cs-msg--you">
                {prReplies ? <span className="cs-prcard">
                  <span className="cs-prcard__disc"><Icon name="trophy" size={14} color="#FFDE4D" /></span>
                  <span><b>Barbell Squat PR</b><em className="mono">85 kg × 5</em><small>Ani’s Legs · Today</small></span>
                </span> : <span className="cs-tag"><Icon name="cornerDownRight" size={12} color="#A99F91" />Legs · Today</span>}
                <p>{MESSAGE}</p><time>{step === "sent" ? "Sending…" : "6:12 PM"}</time>
              </li>}
              {at(step, "reply") && <>
                <li className="cs-msg cs-msg--ani" style={{ "--d": "0.2s" } as CSSProperties}><p>Thanks bro</p></li>
                <li className="cs-msg cs-msg--ani" style={{ "--d": "0.7s" } as CSSProperties}><p>Try my workout out</p><time>6:14 PM</time></li>
                {stackers && <li className={`cs-shared${tap === "shared" ? " is-tapping" : ""}`} style={{ "--d": "1.3s" } as CSSProperties}>
                  <button type="button" onClick={() => act("workout", "open_workout")}>
                    <span className="cs-shared__label"><Avatar who="ani" size={18} />Ani shared a workout</span>
                    <span className="cs-shared__body">
                      <MiniStack slabs={[block("ani-shared", muscle.legs, 1.15)]} width={40} height={30} unit={12} base="none" />
                      <span><b>{ANI_SHARED.title}</b></span>
                      <Icon name="chevronRight" size={16} color="#A99F91" />
                    </span>
                  </button>
                </li>}
              </>}
            </ol>
            <div className="cs-composer">
              {!at(step, "sent") && <p className="cs-about">
                <span>About</span>
                <span className={`cs-chip${!prReplies || step === "talk" ? " is-on" : ""}`}><i style={{ background: muscle.legs }} />Legs</span>
                {prReplies && <button type="button" className={`cs-chip${at(step, "about") ? " is-on" : ""}${tap === "pr" ? " is-tapping" : ""}`} onClick={() => act("about", "about_pr")}>
                  <Icon name="trophy" size={12} color="#FFDE4D" />Barbell Squat PR
                </button>}
              </p>}
              <div className="cs-field">
                <span className={text ? "" : "is-placeholder"}>{text || "Reply to Ani…"}{step === "typing" && <i className="cs-caret" />}</span>
                {step === "typing" && typed > 0 && <button type="button" className={`cs-send${tap === "send" ? " is-tapping" : ""}`} aria-label="Send" onClick={() => act("sent", "send")}>
                  <Icon name="arrowUp" size={16} stroke={2.6} color="#13110E" />
                </button>}
              </div>
            </div>
          </section>

          {/* Ani's shared workout, as the preview presents it */}
          <section className="cs-screen cs-workout" aria-hidden={screen !== "workout"}>
            <span className="cs-back cs-back--float"><Icon name="chevronLeft" size={20} color="#F5F0E8" /></span>
            <p className="cs-workout__eyebrow mono"><span>LEGS</span>FROM YOUR CIRCLE</p>
            <p className="cs-workout__title">{ANI_SHARED.title}</p>
            <p className="cs-workout__by"><Avatar who="ani" size={20} />Shared by Ani</p>
            <p className="cs-workout__meta mono">{ANI_SHARED.exercises.length} EXERCISES · {ANI_SHARED.sets} SETS</p>
            <p className="cs-workout__section">The workout</p>
            <ol className="cs-workout__list">
              {ANI_SHARED.exercises.map((exercise, index) => (
                <li key={exercise.name}>
                  <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                  <span><b>{exercise.name}</b><small>{exercise.sets} reps · {exercise.equipment}</small></span>
                </li>
              ))}
            </ol>
            <p className="cs-workout__note">Sets and reps are what the routine asks for, not what anyone lifted.</p>
            <div className="cs-workout__actions">
              <span className="cs-try">Try workout</span>
              <button type="button" className={`cs-save${tap === "save" ? " is-tapping" : ""}`} onClick={() => act("save", "save")}>{step === "save" && saved ? "Saved · Save another copy" : "Save to my routines"}</button>
            </div>
            {step === "save" && !saved && <div className="cs-sheet">
              <p>Save to my routines</p>
              <span className="is-picked">Save as a routine of my own</span>
              <span>Add to a routine I have</span>
              <span className="cs-sheet__cancel">Cancel</span>
            </div>}
            {step === "save" && saved && <div className="cs-saved" role="status">
              <Icon name="check" size={16} stroke={3} color="#13110E" />
              <span><b>Saved to My Routines as “Legs”.</b><small>It’s your own copy. It won’t change if Ani changes his.</small></span>
            </div>}
          </section>
        </div>
      </Phone>

      <div className="story-phone__controls">
        <button type="button" className="story-phone__replay" onClick={replay}><Icon name="refresh" size={14} stroke={2.2} />Replay</button>
        {step !== last && <button type="button" className="story-phone__next" onClick={forward}>Next<Icon name="chevronRight" size={14} stroke={2.2} /></button>}
      </div>
      <p className="sr-only" aria-live="polite">{SAY[step]}</p>
    </div>
  );
}

export function StoryCopy({ children }: { children: ReactNode }) {
  return <div className="story-copy">{children}</div>;
}
