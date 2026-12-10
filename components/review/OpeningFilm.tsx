"use client";

import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { BodyFigure } from "@/components/body/BodyFigure";
import { MiniStack } from "@/components/stack/MiniStack";
import { SetCard } from "@/components/world/Fragments";
import { useScene } from "@/components/ui/useScene";
import { muscle } from "@/lib/tokens";
import { THURSDAY_STATES, WORLD_FRIENDS, yourWorld } from "@/lib/world";

/** One full-screen shot: its own scroll progress (--p) drives a slow parallax between type and picture. */
function Shot({ className, children, onEnter }: { className: string; children: ReactNode; onEnter?: () => void }) {
  const ref = useScene<HTMLElement>(2, (beat) => { if (beat >= 0) onEnter?.(); });
  return <section ref={ref} className={`shot ${className}`}>{children}</section>;
}

/**
 * Direction C, strength training in motion: four editorial shots that would cut together as a
 * short film. Big type, one picture each, no sticky stage; scrolling is the only camera.
 */
export function OpeningFilm() {
  const [awake, setAwake] = useState(false);
  const tower = useMemo(() => yourWorld(), []);
  return (
    <div className="film" aria-label="This is Stack">
      <Shot className="shot--lift">
        <p className="shot__huge mono" aria-hidden="true">82.5×8</p>
        <SetCard done className="shot__set" />
        <div className="shot__copy"><h3>Lift.</h3><p>Last time’s weight is already there. One tap logs the set.</p></div>
      </Shot>
      <Shot className="shot--stack">
        <div className="shot__tower" aria-hidden="true"><MiniStack slabs={tower} width={520} height={980} unit={26} base="plinth" glow /></div>
        <div className="shot__copy"><h3>Stack.</h3><p>Every workout becomes a block. Every week, a layer. Every layer, proof you showed up.</p></div>
      </Shot>
      <Shot className="shot--body" onEnter={() => setAwake(true)}>
        <div className="shot__figure" aria-hidden="true">{awake && <BodyFigure states={THURSDAY_STATES} interactive={false} label="Muscles trained" className="shot__body" />}</div>
        <p className="shot__muscles" aria-hidden="true">
          <span style={{ color: muscle.chest } as CSSProperties}>Chest.</span>
          <span style={{ color: muscle.shoulders }}>Shoulders.</span>
          <span style={{ color: muscle.arms }}>Triceps.</span>
        </p>
        <div className="shot__copy"><h3>Understand.</h3><p>See what each workout trained, and how every lift is moving.</p></div>
      </Shot>
      <Shot className="shot--together">
        <div className="shot__room" aria-hidden="true">
          <figure><MiniStack slabs={tower.slice(-8)} width={200} height={380} unit={16} base="shadow" /><figcaption>You</figcaption></figure>
          {WORLD_FRIENDS.map((friend) => (
            <figure key={friend.id}><MiniStack slabs={[...friend.history.slice(-6), ...friend.slabs]} width={200} height={380} unit={16} base="shadow" /><figcaption>{friend.name}</figcaption></figure>
          ))}
        </div>
        <div className="shot__copy"><h3>Together.</h3><p>Different workouts. Different goals. Still showing up for each other.</p></div>
      </Shot>
    </div>
  );
}
