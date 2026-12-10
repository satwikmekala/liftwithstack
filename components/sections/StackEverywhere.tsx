"use client";

import { useMemo } from "react";
import { MiniStack, stackAspect, TRUE_UNIT } from "@/components/stack/MiniStack";
import { useDemoJourney } from "@/components/stack/DemoJourney";
import { SubHead } from "@/components/ui/Chapter";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { thisWeekSlabs } from "@/lib/circle";
import { finaleHistory } from "@/lib/stack/history";

const number = (value: number) => value.toLocaleString("en-GB");

/**
 * The quiet passage after the tower: the week closing into a layer (the app's weekly recap,
 * features/build/fusionCopy.ts) and this week's blocks on the Home Screen (the small My Stack
 * widget, features/my-stack-widget). The widget shows the visitor's own block once they've made one.
 */
export function StackEverywhere({ monthlyRecap = false }: { monthlyRecap?: boolean }) {
  const { completed } = useDemoJourney();
  const week = useMemo(() => thisWeekSlabs(completed), [completed]);
  const last = useMemo(() => {
    const history = finaleHistory();
    return { layer: history.lastWeekLayer, week: history.weeks[history.weeks.length - 2] };
  }, []);

  return (
    <section className="everywhere" aria-labelledby="everywhere-title">
      <Reveal className="everywhere__copy">
        <SubHead label="WEEK BY WEEK" id="everywhere-title" title="A week closes. A layer stays.">
          When the week ends, its blocks press into one layer and Stack tells you what went into it.
        </SubHead>
        <ul className="circle__points">
          <li><Icon name="calendarDays" size={18} stroke={1.8} /><span><b>Weekly recap.</b> One week, one layer: the workouts, the weight you moved and any PRs.</span></li>
          <li><Icon name="expand" size={17} stroke={1.8} /><span><b>On your Home Screen.</b> A widget with this week’s blocks, so you watch your Stack grow with every workout.</span></li>
          <li><Icon name="history" size={18} stroke={1.8} /><span><b>Nothing lost.</b> Open any week to see the workouts inside it.</span></li>
          {monthlyRecap && <li><Icon name="share" size={18} stroke={1.8} /><span><b>Monthly recap.</b> The month as one card, ready to share.</span></li>}
        </ul>
      </Reveal>

      <div className="everywhere__stage">
        <Reveal className="recap-week card-surface" aria-label="Weekly recap in Stack, an example">
          <p className="bm-label mono">{last.week.range.toUpperCase()}</p>
          <p className="recap-week__title">One week. One layer.</p>
          <MiniStack slabs={[last.layer]} width={210} height={Math.round(210 * stackAspect([last.layer], TRUE_UNIT))} unit={TRUE_UNIT} base="shadow" />
          <dl className="recap-week__stats">
            <div><dt>WORKOUTS</dt><dd>{last.week.blocks.length}</dd></div>
            <div><dt>MOVED</dt><dd>{number(last.week.movedKg)} kg</dd></div>
            <div><dt>PRs</dt><dd className="gold">{last.week.records}</dd></div>
          </dl>
        </Reveal>

        <Reveal className="homescreen" delay={120} aria-label="The My Stack widget on an iPhone Home Screen, an illustration">
          <div className="homescreen__grid" aria-hidden="true">
            <div className="homescreen__widget">
              <MiniStack slabs={week} width={150} height={Math.round(150 * stackAspect(week, TRUE_UNIT))} unit={TRUE_UNIT} base="shadow" />
            </div>
            {Array.from({ length: 10 }, (_, index) => <span key={index} className="homescreen__app" />)}
          </div>
          <p className="homescreen__label">My Stack</p>
        </Reveal>
      </div>
    </section>
  );
}
