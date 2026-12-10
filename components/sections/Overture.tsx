"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { BodyFigure } from "@/components/body/BodyFigure";
import { MiniStack } from "@/components/stack/MiniStack";
import { LiftLine, SetCard } from "@/components/world/Fragments";
import { Download } from "@/components/ui/Download";
import { scrollToBeat, useScene } from "@/components/ui/useScene";
import { THURSDAY_ID, THURSDAY_STATES, WORLD_FRIENDS, yourWorld } from "@/lib/world";

const PARTS = [
  { word: "Lift effortlessly.", line: "Last time’s weights are already there. One tap logs a set, even from the Lock Screen." },
  { word: "See your progress.", line: "Every workout adds a block to your Stack and shows you the muscles you worked and how your lifts are moving." },
  { word: "Grow together.", line: "Invite your gym friends and keep up with each other’s training." },
] as const;

/**
 * Chapter 02, This is Stack: the first scroll. Three lines of type are the index and one stage
 * changes beneath them, carrying the hero's Stack through all three. Thursday's block (Chest and
 * Triceps, with a PR) is the thread: its set, its muscles, its lift and the friends around it.
 * Every line is readable without scrolling through the stage; each is also a link to its part.
 */
export function Overture() {
  const [awake, setAwake] = useState(false);
  const scene = useScene<HTMLElement>(PARTS.length, (beat) => { if (beat >= 1) setAwake(true); });
  const tower = useMemo(() => yourWorld().slice(-9), []);
  return (
    <section ref={scene} id="overture" className="overture" data-beat="0" data-chapter="overture" aria-labelledby="overture-title" style={{ "--beats": PARTS.length } as CSSProperties}>
      <h2 id="overture-title" className="sr-only">This is Stack</h2>
      <div className="overture__stage">
        <div className="overture__copy">
          <p className="chapter-head__label mono"><span>02</span>THIS IS STACK</p>
          <ol className="overture__index">
            {PARTS.map((part, index) => (
              <li key={part.word} className="overture__item">
                <button type="button" className="overture__word" onClick={() => scrollToBeat(scene.current, index, PARTS.length)}>{part.word}</button>
                <p className="overture__line">{part.line}</p>
              </li>
            ))}
          </ol>
          <div className="overture__cta"><Download location="overture" size="small" /></div>
        </div>
        <div className="overture__scene" aria-hidden="true">
          <div className="overture__tower">
            <MiniStack slabs={tower} width={260} height={420} unit={15} base="plinth" glow selected={THURSDAY_ID} />
            <span className="overture__tag mono">THURSDAY · CHEST AND TRICEPS</span>
          </div>
          <div className="overture__lift">
            <SetCard done className="overture__set" />
            <div className="overture__live">
              <span className="overture__live-dot" />
              <span><b>Bench Press</b><small>Set 3 of 3 · 82.5 kg × 8</small></span>
              <span className="overture__live-time mono">1:24</span>
            </div>
            <p className="overture__caption mono">LOCK SCREEN · REST TIMER</p>
          </div>
          <div className="overture__see">
            {awake && <BodyFigure states={THURSDAY_STATES} interactive={false} label="Muscles trained on Thursday" className="overture__body" />}
            <div className="overture__line-card"><p>Bench Press <b className="mono">82.5 kg × 8 · PR</b></p><LiftLine width={420} height={170} /></div>
          </div>
          <div className="overture__together">
            {WORLD_FRIENDS.map((friend, index) => (
              <figure key={friend.id} style={{ "--i": index } as CSSProperties}>
                <MiniStack slabs={[...friend.history.slice(-6), ...friend.slabs]} width={120} height={250} unit={15} base="shadow" />
                <figcaption>{friend.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      <p className="overture__note">An example Stack. Yours is built from your own workouts.</p>
    </section>
  );
}
