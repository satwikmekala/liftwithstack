"use client";

import type { StageItem } from "@/lib/stack/stage";

import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { useDemoJourney } from "./DemoJourney";
import { formatWeight } from "@/lib/workout";
import { Icon } from "@/components/ui/Icon";
import { MiniStack } from "./MiniStack";
import { track } from "@/lib/analytics";
import { fusionFrame, FUSION_DURATION_MS } from "@/lib/stack/fusion";
import { finaleHistory } from "@/lib/stack/history";
import { BASE_HEIGHT, weeklyHeight } from "@/lib/stack/model";
import { dropOffset, focusFrame, follow, slabTop } from "@/lib/stack/motion";
import { prefersReducedMotion, useStage } from "./useStage";

/** Scroll progress at which each part of the sequence happens. */
/** One workout, one week (the press), one month, one year (the pull back and a slow turn), then this week lands. */
const WORKOUT = 0.12;
const PRESS = [0.14, 0.3] as const;
const MONTH = [0.34, 0.42] as const;
const YEAR = [0.5, 0.62] as const;
const TURN = [0.5, 0.74] as const;
const DROPS = [0.74, 0.8] as const;
/** Where each text beat starts: workout, week, month, year, then the interactive tower. */
const BEATS = [0, WORKOUT, 0.33, 0.53, DROPS[1] + 0.02] as const;
const DROP_MS_PER_PROGRESS = 9000;

/** "Watch a year build": every week of the example lands in turn, in about six seconds. */
const YEAR_MS = 6200;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const span = (value: number, [from, to]: readonly [number, number]) => clamp((value - from) / (to - from));
const smooth = (t: number) => t * t * (3 - 2 * t);
const number = (value: number) => value.toLocaleString("en-GB");

export function StackFinale() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { completed } = useDemoJourney();
  const history = useMemo(() => finaleHistory(completed), [completed]);
  const [showPersonal, setShowPersonal] = useState(true);
  const progress = useRef({ target: 0, shown: 0 });
  const camera = useRef({ targetY: 0, logZoom: 0, ready: false });
  const [phase, setPhase] = useState(0);
  const [selected, setSelected] = useState(history.weeks.length - 2);
  const [ruler, setRuler] = useState<{ top: number; bottom: number; left: number } | null>(null);
  // The year replay: when it started, and the week that has just landed (0 = not playing).
  const yearAt = useRef<number | null>(null);
  const [yearWeek, setYearWeek] = useState(0);
  const playing = yearWeek > 0;
  const selectedRef = useRef(selected);
  useEffect(() => { selectedRef.current = selected; }, [selected]);

  const totals = useMemo(() => {
    const sealed = history.weeks.filter((week) => week.sealed);
    return {
      layers: sealed.length,
      blocks: history.weeks.reduce((sum, week) => sum + week.blocks.length, 0),
      records: history.weeks.reduce((sum, week) => sum + week.records, 0),
      movedKg: history.weeks.reduce((sum, week) => sum + week.movedKg, 0),
    };
  }, [history]);

  // Week id → its range on the tower, for the ruler and for picking.
  const weekSpans = useMemo(() => {
    const { items } = history.final;
    const sealedCount = history.sealedSlabs.length + 1;
    return history.weeks.map((week, index) => {
      if (week.sealed) {
        const item = items[index];
        return { bottom: item.y, top: slabTop(item.y, item.slab) };
      }
      const first = items[sealedCount];
      const last = items[items.length - 1];
      return { bottom: first.y, top: slabTop(last.y, last.slab) };
    });
  }, [history]);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      progress.current.target = travel > 0 ? clamp(-rect.top / travel) : 1;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const stageRef = useStage(canvas, (stage, now, dt) => {
    const { width, height } = stage.size;
    const reduce = prefersReducedMotion();
    const p = progress.current;
    p.shown = reduce || dt === 0 ? p.target : follow(p.shown, p.target, dt, 0.055);
    const t = p.shown;

    // Last week: four blocks press into one layer.
    const elapsed = span(t, PRESS) * FUSION_DURATION_MS;
    const composite = weeklyHeight(history.lastWeekBlocks);
    const fusion = fusionFrame(elapsed, history.lastWeekBlocks, composite);
    const items: StageItem[] = history.final.items.slice(0, history.sealedSlabs.length).map((item) => item);
    const baseY = history.lastWeekY;
    if (fusion.fused) {
      items.push({ slab: history.lastWeekLayer, y: baseY, dy: fusion.lift });
    } else {
      history.loose.forEach((slab, index) => {
        const piece = fusion.pieces[index];
        items.push({ slab, y: baseY + piece.y, dy: fusion.lift, scaleY: piece.scaleY });
      });
    }
    // This week: three blocks drop on top.
    const thisWeekItems = history.final.items.slice(history.sealedSlabs.length + 1);
    thisWeekItems.forEach((item, index) => {
      const start = DROPS[0] + ((DROPS[1] - DROPS[0]) / thisWeekItems.length) * index;
      const local = (t - start) * DROP_MS_PER_PROGRESS;
      items.push({ ...item, dy: dropOffset(local, 2.4), visible: local > 0 });
    });
    // The replay shows the finished tower being built from nothing, one week after another.
    const yearItems = history.final.items;
    const weeksTotal = history.weeks.length;
    let replayWeek = 0;
    if (yearAt.current !== null) {
      const elapsed = now - yearAt.current;
      const perWeek = YEAR_MS / weeksTotal;
      const sealedCount = history.sealedSlabs.length + 1;
      items.length = 0;
      yearItems.forEach((item, index) => {
        // This week's separate blocks all belong to the last week.
        const weekIndex = Math.min(index, sealedCount);
        const local = elapsed - weekIndex * perWeek - (index - weekIndex) * 140;
        items.push({ ...item, dy: dropOffset(local, 1.8, 170), visible: local > 0 });
      });
      replayWeek = Math.min(weeksTotal, Math.max(1, Math.floor(elapsed / perWeek) + 1));
      if (elapsed > YEAR_MS + 900) { yearAt.current = null; replayWeek = 0; }
      setYearWeek((current) => (current === replayWeek ? current : replayWeek));
    }
    stage.sync(items);

    // Camera: close on last week, then pull back to the whole tower. On narrow screens the
    // copy sits above and the week panel below, so the tower is framed in the band between.
    const narrow = width < 700;
    const bandTop = narrow ? Math.min(250, height * 0.3) : 40;
    const bandBottom = narrow ? Math.min(completed ? 330 : 270, height * (completed ? 0.42 : 0.35)) : 40;
    const band = Math.max(160, height - bandTop - bandBottom);
    const lower = (bandTop - bandBottom) / 2;
    const layerTop = baseY + composite * BASE_HEIGHT;
    const near = focusFrame(layerTop, width, band, { bottom: baseY - 0.6, top: layerTop + 1.5 });
    // Keep the tower lighter on phones without scaling the canvas or its hit targets.
    const phoneScale = width <= 640 ? 0.82 : 1;
    const closeZoom = Math.min(near.zoom, Math.min(width, band) / (narrow ? 4.2 : 6.2)) * phoneScale;
    const close = { targetY: near.targetY + lower / (closeZoom * 0.906), zoom: closeZoom };
    const wideZoom = Math.min((width * 0.84) / 3.32, (band * 0.92) / (history.final.top * 0.906 + 1.41)) * phoneScale;
    const wide = { targetY: history.final.top / 2 + lower / (wideZoom * 0.906), zoom: wideZoom };
    // One workout: closer still. One month: the last five layers. One year: everything.
    const single = { targetY: close.targetY + 0.2, zoom: close.zoom * 1.55 };
    const monthBottom = history.final.items[Math.max(0, history.sealedSlabs.length - 4)].y;
    const monthNear = focusFrame(layerTop, width, band, { bottom: monthBottom - 0.4, top: layerTop + 1.2 });
    const monthZoom = Math.min(monthNear.zoom, Math.min(width, band) / (narrow ? 4.4 : 6.6)) * phoneScale;
    const month = { targetY: monthNear.targetY + lower / (monthZoom * 0.906), zoom: monthZoom };
    const keys = [single, close, month, wide];
    const legs = [smooth(span(t, [WORKOUT - 0.04, WORKOUT + 0.04])), smooth(span(t, MONTH)), smooth(span(t, YEAR))];
    let from = keys[0];
    let to = keys[1];
    let mix = legs[0];
    if (legs[2] > 0) { from = keys[2]; to = keys[3]; mix = legs[2]; }
    else if (legs[1] > 0) { from = keys[1]; to = keys[2]; mix = legs[1]; }
    const goalY = from.targetY + (to.targetY - from.targetY) * mix;
    const goalZoom = Math.log(from.zoom) + (Math.log(to.zoom) - Math.log(from.zoom)) * mix;
    // A controlled half-swing around the tower while the year comes into view, back to the app's view after.
    const turn = reduce ? 0 : Math.sin(Math.PI * span(t, TURN)) * 0.42;
    const c = camera.current;
    if (!c.ready || reduce) {
      c.targetY = goalY;
      c.logZoom = goalZoom;
      c.ready = true;
    } else {
      c.targetY = follow(c.targetY, goalY, dt, 0.045);
      c.logZoom = follow(c.logZoom, goalZoom, dt, 0.045);
    }
    stage.render({ targetY: c.targetY, zoom: Math.exp(c.logZoom), turn: yearAt.current === null ? turn : 0 }, history.final.top);

    const nextPhase = BEATS.reduce((found, start, index) => (t >= start ? index : found), 0);
    setPhase((current) => (current === nextPhase ? current : nextPhase));
    // Scrolling away from the finished tower ends the replay.
    if (nextPhase !== 4 && yearAt.current !== null) { yearAt.current = null; setYearWeek(0); }
    if (nextPhase === 4 && yearAt.current === null) {
      const personalItem = history.final.items[history.final.items.length - 1];
      const range = completed && showPersonal
        ? { bottom: personalItem.y, top: slabTop(personalItem.y, personalItem.slab) }
        : weekSpans[selectedRef.current];
      const top = stage.project(range.top);
      const bottom = stage.project(range.bottom);
      const offset = canvas.current?.offsetLeft ?? 0;
      const next = { top: top.y, bottom: bottom.y, left: offset + Math.min(top.x, bottom.x) };
      setRuler((current) => (current && Math.abs(current.top - next.top) < 0.5 && Math.abs(current.bottom - next.bottom) < 0.5
        && Math.abs(current.left - next.left) < 0.5 ? current : next));
    }
  }, () => setPhase(4));

  const playYear = () => {
    track("stack_interaction", { action: "year" });
    if (prefersReducedMotion()) return;
    setRuler(null);
    yearAt.current = performance.now();
    setYearWeek(1);
  };

  const pick = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (phase !== 4 || playing) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const id = stage.pick(event.clientX - rect.left, event.clientY - rect.top);
    if (!id) return;
    if (completed && id === completed.slab.id) { setShowPersonal(true); return; }
    const index = id.startsWith("this-week") ? history.weeks.length - 1
      : history.weeks.findIndex((week) => week.id === id);
    if (index >= 0) { setShowPersonal(false); setSelected(index); }
  };

  const week = history.weeks[selected];
  const lastWeek = history.weeks[history.weeks.length - 2];
  const weekTitle = `${week.blocks.length} ${week.blocks.length === 1 ? "block" : "blocks"}${week.records ? ` · ${week.records} ${week.records === 1 ? "PR" : "PRs"}` : ""}`;

  return (
    <section id="your-stack" ref={section} className="finale" data-chapter="stack" aria-labelledby="finale-title">
      <div className="finale__sticky">
        <div className="finale__glow" aria-hidden="true" />
        <canvas ref={canvas} className={`stack-canvas finale__canvas${phase === 4 ? " is-interactive" : ""}`}
          onPointerMove={(event) => event.pointerType === "mouse" && event.buttons === 0 && pick(event)} onPointerDown={pick}
          aria-hidden="true" />
        <p className="stack-fallback finale__fallback">Your Stack’s 3D view is unavailable here. Choose a week below to explore its workouts.</p>

        <div className="finale__copy">
          <p className="chapter-head__label mono"><span>04</span>LOOK WHAT SHOWING UP BECOMES</p>
          <div className="finale__titles">
            <div className={`finale__beat${phase === 0 ? " is-on" : ""}`} aria-hidden={phase !== 0}>
              <h2 id="finale-title" className="section-title finale__big">One workout.</h2>
              <p className="section-body">One block. Its colour is what you trained. A PR leaves a seam of gold.</p>
            </div>
            <div className={`finale__beat${phase === 1 ? " is-on" : ""}`} aria-hidden={phase !== 1}>
              <p className="section-title finale__big">One week.</p>
              <p className="section-body">When the week ends, its blocks press into one layer, and Stack sums it up.</p>
              <div className="finale__recap">
                <p className="mono">WEEKLY RECAP · {lastWeek.range.toUpperCase()}</p>
                <b>{lastWeek.blocks.length} workouts{lastWeek.records ? ` · ${lastWeek.records} PR` : ""}</b>
                <span>{number(lastWeek.movedKg)} kg moved</span>
                <span className="week-panel__strata" aria-hidden="true">{lastWeek.blocks.map((item, index) => <i key={index} style={{ background: item.color }} />)}</span>
              </div>
            </div>
            <div className={`finale__beat${phase === 2 ? " is-on" : ""}`} aria-hidden={phase !== 2}>
              <p className="section-title finale__big">One month.</p>
              <p className="section-body">Four layers, in the order you built them. You can read what you trained in the colours.</p>
            </div>
            <div className={`finale__beat${phase === 3 ? " is-on" : ""}`} aria-hidden={phase !== 3}>
              <p className="section-title finale__big">One year.</p>
              <p className="section-body">{totals.layers} layers. {number(totals.blocks)} workouts. All of them still in there.</p>
            </div>
            <div className={`finale__beat${phase === 4 && !playing ? " is-on" : ""}`} aria-hidden={phase !== 4 || playing}>
              <p className="section-title">How high will you stack this year?</p>
              <p className="finale__metrics mono">{totals.blocks} BLOCKS · {totals.layers} LAYERS · {totals.records} PRs</p>
              <p className="example-note">An example year. Yours is built from your own workouts.</p>
            </div>
            <div className={`finale__beat${playing ? " is-on" : ""}`} aria-hidden={!playing}>
              <p className="section-title finale__counter mono">WEEK {yearWeek}<small> / {history.weeks.length}</small></p>
              <p className="section-body">One year of showing up, a week at a time.</p>
            </div>
          </div>
        </div>

        {phase === 4 && !playing && ruler && (
          <div className="finale__ruler" aria-hidden="true" style={{ top: Math.min(ruler.top, ruler.bottom), height: Math.max(2, Math.abs(ruler.bottom - ruler.top)), left: ruler.left - 14 }}>
            <span>{completed && showPersonal ? "YOUR FIRST BLOCK" : week.sealed ? week.range.toUpperCase() : "THIS WEEK"}</span>
          </div>
        )}

        <div className={`finale__week${phase === 4 && !playing ? " is-on" : ""}`} inert={phase !== 4 || playing}>
          <button className="finale__year" type="button" onClick={playYear}><Icon name="play" size={11} stroke={0} />Watch a year build</button>
          <div className="week-panel" aria-live="polite">
            {completed && showPersonal ? <>
              <p className="week-panel__eyebrow mono">YOUR FIRST BLOCK · DEMO</p>
              <p className="week-panel__title">You made this.</p>
              <span className="week-panel__strata" aria-hidden="true"><i style={{ background: completed.slab.layers[0].color }} /></span>
              {completed.mode === "tracked" ? <>
                <p className="week-panel__caption">{completed.sets} {completed.sets === 1 ? "set" : "sets"} · {formatWeight(completed.movedKg)} kg moved</p>
                <ul className="first-block__lifts">{completed.lifts.map((lift, index) => <li key={index}><span>{lift.name}</span><span>{formatWeight(lift.weight)} kg × {lift.reps}</span></li>)}</ul>
              </> : <>
                <p className="week-panel__caption">Without logging · {completed.exercises.length} {completed.exercises.length === 1 ? "exercise" : "exercises"}</p>
                <ul className="first-block__lifts">{completed.exercises.map((name) => <li key={name}><span>{name}</span><span>Done</span></li>)}</ul>
              </>}
            </> : <>
            <p className="week-panel__eyebrow mono">{week.sealed ? week.range.toUpperCase() : "THIS WEEK"}</p>
            <p className="week-panel__title">{weekTitle}</p>
            <span className="week-panel__strata" aria-hidden="true">
              {week.blocks.map((item, index) => <i key={index} style={{ background: item.color }} />)}
            </span>
            <p className="week-panel__caption">{number(week.movedKg)} kg moved</p>
            </>}
          </div>
          {completed && <button className="first-block__toggle" type="button" onClick={() => setShowPersonal((value) => !value)}>{showPersonal ? "Explore every week" : "Find your first block"}</button>}
          <p className="finale__widget"><span className="finale__widget-icon" aria-hidden="true"><MiniStack slabs={history.final.items.slice(-3).map((item) => item.slab)} width={34} height={34} unit={9} base="none" /></span>This week’s blocks are on your Home Screen too.</p>
          <div className="week-nav">
            <button type="button" aria-label="Previous week" disabled={selected === 0} onClick={() => { setShowPersonal(false); setSelected((value) => Math.max(0, value - 1)); }}>
              <Icon name="chevronLeft" size={20} />
            </button>
            <span>Choose a week</span>
            <button type="button" aria-label="Next week" disabled={selected === history.weeks.length - 1}
              onClick={() => { setShowPersonal(false); setSelected((value) => Math.min(history.weeks.length - 1, value + 1)); }}>
              <Icon name="chevronRight" size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
