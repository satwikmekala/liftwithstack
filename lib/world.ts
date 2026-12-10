import { FRIENDS, yourHistory } from "./circle";
import { statesOf } from "./body/demo";
import { block } from "./stack/model";
import { muscle } from "./tokens";
import { EXAMPLE_WORKOUT } from "./workout";

/**
 * The one example the opening tells: Thursday's Chest and Triceps workout, the block it made on
 * top of an example Stack, the muscles it trained, Bench Press over three months, and three
 * friends. Every number here matches the rest of the page (EXAMPLE_WORKOUT, Progress, Circle).
 */
export const THURSDAY = {
  ...EXAMPLE_WORKOUT,
  exercises: [
    { name: "Bench Press", sets: "3 × 8", top: "82.5 kg × 8", record: true },
    { name: "Incline Dumbbell Press", sets: "3 × 10", top: "26 kg × 10" },
    { name: "Seated Dumbbell Shoulder Press", sets: "3 × 10", top: "22 kg × 10" },
    { name: "Lateral Raise", sets: "4 × 12", top: "10 kg × 12" },
    { name: "Triceps Pushdown", sets: "3 × 12", top: "30 kg × 12" },
    { name: "Overhead Triceps Extension", sets: "3 × 12", top: "20 kg × 12" },
  ],
} as const;

export const THURSDAY_STATES = statesOf(THURSDAY.exercises.map((exercise) => exercise.name));

/** Your example Stack: nine finished weeks, then this week's Pull, Legs and Thursday's Push with its PR. */
export const THURSDAY_ID = "thursday";
export const yourWorld = () => [
  ...yourHistory(),
  block("world-pull", muscle.back, 1.15),
  block("world-legs", muscle.legs, 1),
  block(THURSDAY_ID, muscle.chest, 1.3, true),
];

/** Bench Press, heaviest set at 8 reps, one point per workout from 30 July to 8 October (as Progress shows). */
export const BENCH_HISTORY = [70, 70, 72.5, 72.5, 75, 75, 77.5, 77.5, 80, 80, 82.5] as const;

/** Dev, Ani and Vishwa, as the Circle chapter introduces them. */
export const WORLD_FRIENDS = FRIENDS.slice(0, 3);
