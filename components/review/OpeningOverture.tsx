"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { BodyFigure } from "@/components/body/BodyFigure";
import { MiniStack } from "@/components/stack/MiniStack";
import { LiftLine, SetCard } from "@/components/world/Fragments";
import { scrollToBeat, useScene } from "@/components/ui/useScene";
import { THURSDAY_STATES, WORLD_FRIENDS, yourWorld } from "@/lib/world";

const PARTS = [
  { word: "Lift effortlessly.", line: "Last time’s weights are already there. Log a set in one tap, even from the Lock Screen." },
  { word: "See your progress.", line: "Every workout becomes a block. Every muscle and every lift, understood." },
  { word: "Grow together.", line: "Friends you choose. Stacks side by side. Encouragement that means something." },
] as const;

/**
 * Direction A, the product overture: three lines of type form the index, and one stage changes
 * under them. The Stack stays on stage throughout and moves between the three ideas.
 */
export function OpeningOverture() {
  const [awake, setAwake] = useState(false);
  const scene = useScene<HTMLElement>(PARTS.length, (beat) => { if (beat >= 1) setAwake(true); });
  const tower = useMemo(() => yourWorld(), []);
  return (
    <section ref={scene} className="overture" data-beat="0" aria-label="This is Stack" style={{ "--beats": PARTS.length } as CSSProperties}>
      <div className="overture__stage">
        <ol className="overture__index">
          {PARTS.map((part, index) => (
            <li key={part.word} className="overture__item">
              <button type="button" className="overture__word" onClick={() => scrollToBeat(scene.current, index, PARTS.length)}>{part.word}</button>
              <p className="overture__line">{part.line}</p>
            </li>
          ))}
        </ol>
        <div className="overture__scene" aria-hidden="true">
          <div className="overture__tower"><MiniStack slabs={tower} width={260} height={460} unit={12} base="plinth" glow /></div>
          <div className="overture__lift">
            <SetCard done className="overture__set" />
            <div className="overture__live">
              <span className="overture__live-dot" />
              <span><b>Bench Press</b><small>Set 3 of 3 · 82.5 kg × 8</small></span>
              <span className="overture__live-time mono">1:24</span>
            </div>
          </div>
          <div className="overture__see">
            {awake && <BodyFigure states={THURSDAY_STATES} interactive={false} label="Muscles trained on Thursday" className="overture__body" />}
            <div className="overture__line-card"><p>Bench Press <b className="mono">+12.5 kg</b></p><LiftLine width={420} height={170} /></div>
          </div>
          <div className="overture__together">
            {WORLD_FRIENDS.map((friend, index) => (
              <figure key={friend.id} style={{ "--i": index } as CSSProperties}>
                <MiniStack slabs={[...friend.history.slice(-7), ...friend.slabs]} width={130} height={260} unit={12} base="shadow" />
                <figcaption>{friend.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
