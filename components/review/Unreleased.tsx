"use client";

import { useState, type CSSProperties } from "react";
import { MiniStack } from "@/components/stack/MiniStack";
import { Icon } from "@/components/ui/Icon";
import { Unreleased } from "@/components/review/ReviewFrame";
import { block } from "@/lib/stack/model";
import { muscle } from "@/lib/tokens";

/*
 * Two experiences designed ahead of release, for founder review only (FEATURES: "future").
 * Both follow docs/website-2.0/07-routines-intelligence-study.md exactly: the ChatGPT card is the
 * plugin's real show_routine output for review case P2, and Smart Stacking shows the shadow
 * engine's actual rules. Neither is a product claim, and the chat is a drawn mock-up.
 */

const DAYS = {
  "Full Body A": [["Goblet Squat", "3 × 8–12"], ["Dumbbell Bench Press", "3 × 8–12"], ["Single-Arm Dumbbell Row", "3 × 8–12"], ["Plank", "3 × 30–45 s"]],
  "Full Body B": [["Dumbbell Romanian Deadlift", "3 × 8–12"], ["Seated Dumbbell Shoulder Press", "3 × 8–12"], ["Bulgarian Split Squat", "3 × 8–12"], ["Dumbbell Curl", "3 × 8–12"]],
  "Full Body C": [["Incline Dumbbell Press", "3 × 8–12"], ["Goblet Squat", "3 × 8–12"], ["Single-Arm Dumbbell Row", "3 × 8–12"], ["Dumbbell Lateral Raise", "3 × 8–12"]],
} as const;
type Day = keyof typeof DAYS;

export function ChatGptDemo() {
  const [day, setDay] = useState<Day>("Full Body A");
  const [stage, setStage] = useState<"card" | "preview" | "added">("card");
  return (
    <section className="future">
      <header className="future__head">
        <p className="chapter-head__label mono"><span>07</span>MAKE TRAINING YOURS · DESIGN</p>
        <h1 className="future__title">Ask for a routine. Train it in Stack.</h1>
      </header>
      <Unreleased note="Stack in ChatGPT is built but not submitted, and Stack isn’t on the App Store yet. This is a drawn mock-up of a conversation, not ChatGPT, and nothing here connects to it.">
        <div className="future__split">
          <div className="gpt" aria-label="Mock-up of a conversation">
            <p className="gpt__label mono">MOCK-UP · CONVERSATION</p>
            <p className="gpt__you">I only have dumbbells and a bench at home. Make me a 3-day full-body routine in Stack.</p>
            <p className="gpt__reply">Here’s a 3-day full-body plan using just dumbbells and a bench: three sets of 8–12 for each lift, about 36 minutes a session. When you’re happy, tap Build my routine.</p>
            <div className="gpt__card">
              <p className="gpt__card-title">Home Full Body 3-Day</p>
              <p className="gpt__card-meta">3 workouts · 36–37 min</p>
              <div className="gpt__tabs" role="tablist">{(Object.keys(DAYS) as Day[]).map((name) => <button key={name} type="button" role="tab" aria-selected={day === name} onClick={() => setDay(name)}>{name}</button>)}</div>
              <ul>{DAYS[day].map(([name, sets]) => <li key={name}><span>{name}</span><b className="mono">{sets}</b></li>)}</ul>
              <button type="button" className="gpt__build" onClick={() => setStage("preview")}>Build my routine</button>
              <p className="gpt__opens">Opens in the Stack app</p>
            </div>
          </div>
          <div className="future__phone" aria-live="polite">
            {stage === "card" && <p className="future__waiting">Tap Build my routine to see it arrive in Stack.</p>}
            {stage !== "card" && <div className="shared-routine">
              <p className="mono shared-routine__eyebrow">SHARED ROUTINE</p>
              <p className="shared-routine__title">Home Full Body 3-Day</p>
              <p className="shared-routine__meta">3 workouts · Full Body A, B and C</p>
              <ul>{(Object.keys(DAYS) as Day[]).map((name) => <li key={name}><MiniStack slabs={[block(name, muscle.legs, 1)]} width={34} height={28} unit={10} base="none" />{name}<small>{DAYS[name].length} exercises</small></li>)}</ul>
              <button type="button" className={`c-save${stage === "added" ? " is-saved" : ""}`} onClick={() => setStage("added")}>{stage === "added" ? <><Icon name="check" size={14} stroke={3} />Added to My Routines</> : "Add to My Routines"}</button>
            </div>}
          </div>
        </div>
      </Unreleased>
    </section>
  );
}

/** The shadow engine's rules, as three cases it handles differently from today's carry-forward. */
const CASES = [
  {
    id: "spike", name: "One heavy set", lift: "SEATED CABLE ROW", history: ["40 × 10, 40 × 10, 40 × 10", "40 × 10, 40 × 10, 40 × 10", "40 × 10, 40 × 10, 45 × 3"],
    today: "40 × 10, 40 × 10, 45 × 3", engine: "40 × 10, 40 × 10, 40 × 10", why: "One heavier set at far fewer reps isn’t a pattern yet. Once 45 kg repeats, Stack starts from it.",
  },
  {
    id: "backoff", name: "Back-off sets", lift: "BENCH PRESS", history: ["65 × 5, 55 × 10, 55 × 10", "65 × 5, 55 × 10, 55 × 10", "Today: 70 × 5 on the first set"],
    today: "Sets 2 and 3 become 70 × 5", engine: "Sets 2 and 3 become 60 × 10", why: "You usually drop 10 kg after your top set. Stack keeps that shape, at a weight you’ve used before.",
  },
  {
    id: "creep", name: "Reps creeping up", lift: "LAT PULLDOWN", history: ["40 × 8, 40 × 8, 40 × 8", "…", "40 × 10, 40 × 10, 40 × 9"],
    today: "40 × 10, 40 × 9, 40 × 9", engine: "40 × 10, 40 × 10, 40 × 10", why: "Your sets have been catching up. Stack adds a rep to the one furthest behind. It never raises the weight for you.",
  },
] as const;

export function SmartStackingDemo() {
  const [pick, setPick] = useState<(typeof CASES)[number]["id"]>("spike");
  const item = CASES.find((entry) => entry.id === pick)!;
  return (
    <section className="future">
      <header className="future__head">
        <p className="chapter-head__label mono"><span>07</span>TRAINING INTELLIGENCE · DESIGN</p>
        <h1 className="future__title">Stack learns how you train.</h1>
      </header>
      <Unreleased note="Smart Stacking runs in shadow mode only; no one sees its suggestions in Build 22, where sets are filled in from last time. It never raises a weight on its own. Wording and rules follow the engine as built.">
        <div className="ss">
          <div className="ss__cases" role="tablist" aria-label="Examples">{CASES.map((entry) => <button key={entry.id} type="button" role="tab" aria-selected={pick === entry.id} onClick={() => setPick(entry.id)}>{entry.name}</button>)}</div>
          <div className="ss__board" style={{ "--c": muscle.chest } as CSSProperties}>
            <div className="ss__col"><p className="mono ss__label">YOUR LAST WORKOUTS · {item.lift}</p><ol>{item.history.map((line, index) => <li key={index}><span className="mono">{index + 1}</span>{line}</li>)}</ol></div>
            <div className="ss__col"><p className="mono ss__label">TODAY · FILLED IN FROM LAST TIME</p><p className="ss__value ss__value--today">{item.today}</p></div>
            <div className="ss__col ss__col--next"><p className="mono ss__label">SMART STACKING · IN DEVELOPMENT</p><p className="ss__value">{item.engine}</p><p className="ss__why">{item.why}</p></div>
          </div>
        </div>
      </Unreleased>
    </section>
  );
}
