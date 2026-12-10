"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { BodyFigure } from "@/components/body/BodyFigure";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { LAST4_STATES, MUSCLE_LIFTS, WEEK_STATES, regionsOf } from "@/lib/body/demo";
import { REGION_INFO, regionColor, type BodyRegion, type BodySide } from "@/lib/body/regions";
import { artFor } from "@/lib/exercises";
import { color, muscle } from "@/lib/tokens";
import { useDemoJourney } from "@/components/stack/DemoJourney";
import { DONE_THIS_WEEK, weekGoalLine } from "@/lib/plan";
import { axisFor, isRecord, LIFT_SERIES, lastSet, trendLine } from "@/lib/progress";
import { track } from "@/lib/analytics";

const WEEK = [
  { letter: "M", name: "Monday", state: "trained" },
  { letter: "T", name: "Tuesday", state: "rest" },
  { letter: "W", name: "Wednesday", state: "trained" },
  { letter: "T", name: "Thursday", state: "trained", today: true },
  { letter: "F", name: "Friday", state: "rest" },
  { letter: "S", name: "Saturday", state: "rest" },
  { letter: "S", name: "Sunday", state: "rest" },
] as const;
/** Where the rest of the week's workouts would fall, in the order they fill: Saturday, Friday, Sunday. */
const NEXT_DAYS = ["Saturday", "Friday", "Sunday"];

const CHART = { w: 520, h: 200, left: 6, right: 40, top: 12, bottom: 26 };

const TIMEFRAMES = [
  { id: "week", label: "This week", states: WEEK_STATES, workouts: 3 },
  { id: "last4", label: "Last 4 weeks", states: LAST4_STATES, workouts: 13 },
] as const;

/** The Progress tab (app/(tabs)/profile.tsx, features/progress): Your strength on the 3D figure, a lift's graph, Highlights and Your lifts. */
export function Progress() {
  const [timeframe, setTimeframe] = useState<(typeof TIMEFRAMES)[number]["id"]>("week");
  const [side, setSide] = useState<BodySide>("front");
  const [selected, setSelected] = useState<BodyRegion | null>(null);
  const frame = TIMEFRAMES.find((item) => item.id === timeframe)!;
  const count = regionsOf(frame.states).length;
  const lifts = selected ? MUSCLE_LIFTS[selected] ?? [] : [];
  const trained = selected ? Boolean(frame.states[selected]) : false;
  // The week's goal is the number of days chosen in "Make it yours".
  const { days } = useDemoJourney();
  const planned = NEXT_DAYS.slice(0, Math.max(0, days - DONE_THIS_WEEK));
  const goal = weekGoalLine(days);
  // The grid comes alive once, together, when most of it is on screen: the figure turns in and lights
  // its muscles, the graph draws, the highlight's lines draw, the week's workouts tick in.
  const board = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const element = board.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setLive(true); observer.disconnect(); } }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const arrive = useMemo(() => (live ? { key: 1, regions: regionsOf(WEEK_STATES) } : null), [live]);
  // Your lifts opens a lift's graph, as the app's Your lifts does.
  const [liftIndex, setLiftIndex] = useState(0);
  const lift = LIFT_SERIES[liftIndex];
  const chart = useMemo(() => {
    const axis = axisFor(lift.points);
    const x = (index: number) => CHART.left + (index / (lift.points.length - 1)) * (CHART.w - CHART.left - CHART.right);
    const y = (value: number) => CHART.top + (1 - (value - axis.min) / (axis.max - axis.min)) * (CHART.h - CHART.top - CHART.bottom);
    return { axis, x, y, line: lift.points.map((value, index) => `${x(index)},${y(value)}`).join(" ") };
  }, [lift]);
  const last = lift.points.length - 1;

  return (
    <div className="progress">

      <div ref={board} className={`progress__board${live ? " is-live" : ""}`}>
        <Reveal className="strength-card">
          <div className="strength-card__head">
            <span className="bm-label mono">YOUR STRENGTH</span>
            <div className="bm-seg bm-seg--small" role="group" aria-label="Your strength timeframe">
              {TIMEFRAMES.map((item) => (
                <button key={item.id} type="button" className={timeframe === item.id ? "is-on" : ""} aria-pressed={timeframe === item.id} onClick={() => setTimeframe(item.id)}>{item.label}</button>
              ))}
            </div>
          </div>
          <div className="strength-card__figure">
            <BodyFigure states={frame.states} side={side} selected={selected} onSelect={setSelected} onSideChange={setSide} arrive={arrive}
              label="Stack’s 3D figure with every muscle trained in this timeframe lit. Drag to turn it, tap a muscle for its lifts." />
            <div className="bm-seg bm-seg--small strength-card__side" role="group" aria-label="Side of the body">
              <button type="button" className={side === "front" ? "is-on" : ""} aria-pressed={side === "front"} onClick={() => setSide("front")}>Front</button>
              <button type="button" className={side === "back" ? "is-on" : ""} aria-pressed={side === "back"} onClick={() => setSide("back")}>Back</button>
            </div>
            <p className="strength-card__drag"><Icon name="refresh" size={13} stroke={2} />Drag to turn</p>
          </div>
          <div className="strength-card__foot" aria-live="polite">
            {selected ? (
              <div className="strength-muscle" style={{ "--c": regionColor(selected) } as CSSProperties}>
                <p className="strength-muscle__head">
                  <span><i />{REGION_INFO[selected].name}</span>
                  <button type="button" onClick={() => setSelected(null)} aria-label="Show all muscles">Show all muscles</button>
                </p>
                {lifts.length > 0 && trained ? lifts.map((lift) => (
                  <div key={lift.name} className="strength-muscle__lift">
                    <img src={artFor(lift.name)?.image ?? "/exercises/bench-press.webp"} alt="" loading="lazy" decoding="async" />
                    <span><b>{lift.name}</b><small className="mono">{lift.set}</small></span>
                    <span className={`strength-muscle__trend${lift.trend === "Improving" ? " is-up" : ""}`}>
                      <Icon name={lift.trend === "Improving" ? "trendingUp" : "minus"} size={13} stroke={2.4} />{lift.trend}
                    </span>
                  </div>
                )) : <p className="strength-card__note">{timeframe === "week" ? "Not trained this week. Last 4 weeks shows your recent training." : "Nothing trained it in the last 4 weeks."}</p>}
              </div>
            ) : (
              <>
                <p className="strength-card__count">{count} muscles trained</p>
                <p className="strength-card__note">In {frame.workouts} workouts. Tap a muscle to see the lifts that train it.</p>
              </>
            )}
          </div>
        </Reveal>

        <div className="progress__column">
          <Reveal className="graph-card" delay={80} style={{ "--c": lift.color } as CSSProperties}
            aria-label={`${lift.name}, an example. Last time, ${lastSet(lift)}. Improving, ${trendLine(lift).toLowerCase()}.`}>
            <div className="graph-card__top">
              <div className="graph-card__head">
                <b>{lift.name}</b>
                <small><i />{lift.muscles}</small>
              </div>
              <img src={artFor(lift.name).image} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="graph-card__stats">
              <div>
                <p className="bm-label mono">LAST TIME</p>
                <p className="graph-card__value mono"><b>{lastSet(lift)}</b></p>
              </div>
              <p className="graph-card__trend"><span><Icon name="trendingUp" size={14} stroke={2.4} />Improving</span>{trendLine(lift)}</p>
            </div>
            <div className="graph-card__chart" key={lift.name}>
              <div className="graph-card__tabs" aria-hidden="true"><span className="is-on">Best set</span><span>Est. 1RM</span></div>
              <svg viewBox={`0 0 ${CHART.w} ${CHART.h}`} role="img" aria-label={`${lift.name} heaviest set of ${lift.reps}, from ${lift.points[0]} kg on ${lift.dates[0]} to ${lift.points[last]} kg on ${lift.dates[2]}`}>
                <defs>
                  <linearGradient id="lift-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor={lift.color} stopOpacity="0.22" /><stop offset="1" stopColor={lift.color} stopOpacity="0" />
                  </linearGradient>
                </defs>
                {chart.axis.ticks.map((tick) => (
                  <g key={tick}>
                    <line x1={CHART.left} x2={CHART.w - CHART.right} y1={chart.y(tick)} y2={chart.y(tick)} stroke="rgba(245,240,232,0.06)" />
                    <text x={CHART.w - 4} y={chart.y(tick) + 4} textAnchor="end" className="graph-card__tick">{tick}</text>
                  </g>
                ))}
                <polygon className="graph-card__area" points={`${chart.x(0)},${CHART.h - CHART.bottom} ${chart.line} ${chart.x(last)},${CHART.h - CHART.bottom}`} fill="url(#lift-fill)" />
                <polyline className="graph-card__line" pathLength={1} points={chart.line} fill="none" stroke={lift.color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                {lift.points.map((value, index) => {
                  const record = isRecord(lift.points, index);
                  return <circle key={index} className={`graph-card__dot${index === last ? " is-latest" : ""}`} style={{ "--i": index } as CSSProperties} cx={chart.x(index)} cy={chart.y(value)} r={record ? 5 : 3.2} fill={record ? "#1d1915" : lift.color} stroke={record ? "#FFE84A" : "none"} strokeWidth="2.2" />;
                })}
                {lift.dates.map((date, index) => (
                  <text key={date} x={index === 0 ? CHART.left : index === 1 ? (CHART.w - CHART.right + CHART.left) / 2 : CHART.w - CHART.right} y={CHART.h - 6}
                    textAnchor={index === 0 ? "start" : index === 1 ? "middle" : "end"} className="graph-card__tick">{date}</text>
                ))}
              </svg>
              <p className="graph-card__caption">Heaviest set at {lift.reps} reps. <span className="gold">Gold</span> marks a record.</p>
            </div>
          </Reveal>

          <Reveal className="highlight-card card-surface" delay={140} style={{ "--c": muscle.chest } as CSSProperties}>
            <div>
              <p className="highlight-card__eyebrow mono"><i />CHEST</p>
              <p className="highlight-card__title">Your chest lifts are improving together.</p>
              <p className="highlight-card__body">Bench Press and Incline Dumbbell Press are both trending up.</p>
              <p className="highlight-card__meta mono">2 lifts improving · Last 12 weeks</p>
            </div>
            <svg className="highlight-card__spark" viewBox="0 0 120 64" aria-hidden="true">
              <polyline className="highlight-card__line" pathLength={1} points="2,54 22,50 42,44 62,40 82,28 102,22 118,10" fill="none" stroke={color.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <polyline className="highlight-card__line highlight-card__line--second" pathLength={1} points="2,60 22,58 42,52 62,50 82,42 102,34 118,26" fill="none" stroke={color.accent} strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle className="highlight-card__end" cx="118" cy="10" r="4" fill={color.accent} />
            </svg>
          </Reveal>
        </div>

        <Reveal className="week-card card-surface" style={{ "--c": color.accent } as CSSProperties}
          aria-label={`This week. ${DONE_THIS_WEEK} of ${days} training days. ${goal}.`}>
          <div className="week-card__heading">
            <span className="week-card__copy"><span className="week-card__label">This week</span><span className="week-card__caption">{goal}</span></span>
            <span className="week-card__count">{DONE_THIS_WEEK}<small>/{days}</small></span>
          </div>
          <div className="week-card__days" aria-hidden="true">
            {WEEK.map((day) => {
              const state = planned.includes(day.name) ? "planned" : day.state;
              return (
                <span key={day.name} className="week-card__day" style={{ "--i": WEEK.indexOf(day) } as CSSProperties}>
                  <span className={`week-card__letter${"today" in day ? " is-today" : ""}`}>{day.letter}</span>
                  <span className={`week-card__mark is-${state}`}>
                    {state === "trained" ? <Icon name="check" size={13} stroke={3} color={color.ink} /> : state === "planned" ? "○" : "–"}
                  </span>
                </span>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="lifts-card" delay={80} aria-label="Your lifts">
          <p className="lifts-card__head"><span className="bm-label mono">YOUR LIFTS</span><span>See all<Icon name="chevronRight" size={14} color={color.ash} /></span></p>
          {LIFT_SERIES.map((item, index) => (
            <button key={item.name} type="button" className={`lifts-card__row${index === liftIndex ? " is-on" : ""}`} aria-pressed={index === liftIndex}
              onClick={() => { setLiftIndex(index); track("progress_interaction", { action: "lift", value: item.name }); }}>
              <img src={artFor(item.name).image} alt="" loading="lazy" decoding="async" />
              <span><b>{item.name}</b><small className="mono">{lastSet(item)}</small></span>
              <small>{item.when}</small>
              <Icon name="chevronRight" size={16} color={color.ash} />
            </button>
          ))}
        </Reveal>
      </div>
      <p className="example-note example-note--center">Example data, to show the screens. It isn’t a forecast of your results.</p>
    </div>
  );
}
