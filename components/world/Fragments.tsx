import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { artFor } from "@/lib/exercises";
import { color, muscle } from "@/lib/tokens";
import { BENCH_HISTORY, THURSDAY } from "@/lib/world";

/*
 * Pieces of the app's real interface drawn without a phone around them, at whatever scale a
 * composition needs. Same tokens, type and copy as the screens (ActiveSetCard, the workout
 * summary card, the lift graph); only the device is left out.
 */

/** ActiveSetCard: Bench Press, set 2 of 3, last time's weight carried forward. */
export function SetCard({ done = false, className = "" }: { done?: boolean; className?: string }) {
  const art = artFor("Bench Press");
  return (
    <div className={`frag frag-set${done ? " is-done" : ""} ${className}`} aria-hidden="true">
      <div className="frag-set__head">
        {art && <img src={art.image} alt="" width={56} height={56} />}
        <div>
          <p className="frag-set__name">Bench Press</p>
          <p className="frag-set__count mono">SET 2 OF 3</p>
        </div>
      </div>
      <div className="frag-set__values">
        <span><b>82.5</b><small>kg</small></span>
        <i>×</i>
        <span><b>8</b><small>reps</small></span>
        <span className="frag-set__check" style={{ background: done ? muscle.chest : "transparent" }}>
          <Icon name="check" size={26} stroke={3} color={done ? color.ink : muscle.chest} />
        </span>
      </div>
      <p className="frag-set__last">Last time 80 kg × 8</p>
    </div>
  );
}

/** The workout summary's card for Thursday. */
export function WorkoutCard({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={`frag frag-workout ${className}`} style={{ "--c": muscle.chest } as CSSProperties} aria-hidden="true">
      <span className="frag-workout__pill mono"><Icon name="check" size={12} stroke={3} color={muscle.chest} />WORKOUT COMPLETE</span>
      <p className="frag-workout__title">{THURSDAY.title}</p>
      <p className="frag-workout__meta">{THURSDAY.day} · {THURSDAY.minutes} min</p>
      <div className="frag-workout__stats mono">
        <span><b>{THURSDAY.exercises.length}</b>EXERCISES</span>
        <span><b>{THURSDAY.sets}</b>SETS</span>
        <span><b>{THURSDAY.movedKg.toLocaleString("en-GB")}</b>KG MOVED</span>
      </div>
      <ul>
        {THURSDAY.exercises.slice(0, compact ? 3 : 6).map((exercise) => (
          <li key={exercise.name}>
            <i style={{ background: artFor(exercise.name)?.color ?? muscle.chest }} />
            <span>{exercise.name}</span>
            <small className="mono">{exercise.top}{"record" in exercise && exercise.record && <em>PR</em>}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Bench Press over three months, as the lift's graph in Progress draws it. */
export function LiftLine({ className = "", width = 520, height = 220 }: { className?: string; width?: number; height?: number }) {
  const pad = { l: 8, r: 52, t: 18, b: 30 };
  const min = 67.5, max = 85;
  const x = (index: number) => pad.l + (index / (BENCH_HISTORY.length - 1)) * (width - pad.l - pad.r);
  const y = (value: number) => pad.t + (1 - (value - min) / (max - min)) * (height - pad.t - pad.b);
  const points = BENCH_HISTORY.map((value, index) => `${x(index)},${y(value)}`).join(" ");
  const last = BENCH_HISTORY.length - 1;
  return (
    <svg className={`frag-line ${className}`} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {[70, 75, 80, 85].map((tick) => (
        <g key={tick}>
          <line x1={pad.l} x2={width - pad.r} y1={y(tick)} y2={y(tick)} stroke="#3A322A" strokeDasharray="2 5" />
          <text x={width - pad.r + 10} y={y(tick) + 4} className="frag-line__tick">{tick}</text>
        </g>
      ))}
      <polyline points={points} fill="none" stroke={muscle.chest} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" className="frag-line__path" pathLength={1} />
      {BENCH_HISTORY.map((value, index) => (
        <circle key={index} cx={x(index)} cy={y(value)} r={index === last ? 6 : 3.2} fill={index === last ? "#FFE84A" : muscle.chest} />
      ))}
      {["30 Jul", "3 Sep", "8 Oct"].map((label, index) => (
        <text key={label} x={x(index === 0 ? 0 : index === 1 ? 5 : last)} y={height - 8} textAnchor={index === 0 ? "start" : index === 2 ? "end" : "middle"} className="frag-line__date">{label}</text>
      ))}
    </svg>
  );
}
