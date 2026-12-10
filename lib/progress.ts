import { muscle } from "./tokens";

/*
 * Example lift histories for the Progress grid: the heaviest set at one rep count, one point per
 * workout, ending on the same lifts Your lifts and the week card show (Deadlift Mon 5 Oct,
 * Barbell Squat Wed 7 Oct, Bench Press Thu 8 Oct). Example data, labelled as such on the page.
 */
export type LiftSeries = {
  name: string;
  /** What the graph tracks: the heaviest set at this many reps. */
  reps: number;
  color: string;
  muscles: string;
  points: readonly number[];
  /** First, middle and last workout dates, for the axis. */
  dates: readonly [string, string, string];
  when: string;
};

export const LIFT_SERIES: readonly LiftSeries[] = [
  { name: "Bench Press", reps: 8, color: muscle.chest, muscles: "Chest · also front delts, triceps", points: [70, 70, 72.5, 72.5, 75, 75, 77.5, 77.5, 80, 80, 82.5], dates: ["30 Jul", "3 Sep", "8 Oct"], when: "Today" },
  { name: "Barbell Squat", reps: 6, color: muscle.legs, muscles: "Quads, glutes · also lower back", points: [85, 85, 87.5, 90, 90, 92.5, 95, 95, 97.5, 100], dates: ["29 Jul", "2 Sep", "7 Oct"], when: "Yesterday" },
  { name: "Deadlift", reps: 5, color: muscle.back, muscles: "Hamstrings, glutes, back · also quads", points: [120, 120, 125, 125, 130, 130, 135, 135, 140], dates: ["27 Jul", "31 Aug", "5 Oct"], when: "3 days ago" },
];

const kg = (value: number) => (Number.isInteger(value) ? String(value) : value.toFixed(1));

/** A point is a record when it beats every earlier point, as the app marks a PR in gold. */
export const isRecord = (points: readonly number[], index: number) => index > 0 && points[index] > Math.max(...points.slice(0, index));

/** "Up 12.5 kg since 30 Jul (+17.9%)", from the series itself. */
export function trendLine(series: LiftSeries) {
  const first = series.points[0];
  const last = series.points[series.points.length - 1];
  const gain = last - first;
  return `Up ${kg(gain)} kg since ${series.dates[0]} (+${((gain / first) * 100).toFixed(1)}%)`;
}

export const lastSet = (series: LiftSeries) => `${kg(series.points[series.points.length - 1])} kg × ${series.reps}`;

/** Round axis bounds and four ticks around the series. */
export function axisFor(points: readonly number[]) {
  const step = 5;
  const min = Math.floor((Math.min(...points) - 2.5) / step) * step;
  const max = Math.ceil((Math.max(...points) + 2.5) / step) * step;
  const ticks: number[] = [];
  const every = max - min <= 25 ? step : step * 2;
  for (let tick = Math.ceil(min / every) * every; tick <= max; tick += every) if (tick > min) ticks.push(tick);
  return { min, max, ticks };
}
