/**
 * "Make it yours": the one preference the page asks for. Stack's plan asks four questions in the
 * app (features/stacked-plan); here the visitor answers one, how many days they train, and the
 * page carries it forward: the example plan, the week's goal on Progress and the closing line.
 * The structures are the app's own (engine/structures.ts); which one Stack recommends for a real
 * person also depends on their other three answers, so these are labelled as examples.
 */
export type PlanDays = 3 | 4 | 6;
export const DEFAULT_DAYS: PlanDays = 4;
export const PLAN_DAYS: PlanDays[] = [3, 4, 6];

export type ExamplePlan = { days: PlanDays; name: string; workouts: string[]; why: string; exercises: string[] };

export const EXAMPLE_PLANS: Record<PlanDays, ExamplePlan> = {
  3: {
    days: 3, name: "Full Body", workouts: ["Full Body A", "Full Body B", "Full Body C"],
    why: "Three full-body days, so every major muscle is trained three times a week.",
    exercises: ["Barbell Squat", "Bench Press", "Lat Pulldown", "Seated Dumbbell Shoulder Press", "Romanian Deadlift", "Hanging Leg Raise"],
  },
  4: {
    days: 4, name: "Upper / Lower", workouts: ["Upper A", "Lower A", "Upper B", "Lower B"],
    why: "Upper and lower days alternate, so every major muscle is trained twice a week.",
    exercises: ["Bench Press", "Seated Dumbbell Shoulder Press", "Lat Pulldown", "Seated Cable Row", "Dumbbell Curl", "Triceps Pushdown", "Barbell Squat", "Romanian Deadlift", "Hanging Leg Raise"],
  },
  6: {
    days: 6, name: "Push / Pull / Legs", workouts: ["Push A", "Pull A", "Legs A", "Push B", "Pull B", "Legs B"],
    why: "Push, pull and legs, twice round, so every major muscle is trained twice a week.",
    exercises: ["Bench Press", "Seated Dumbbell Shoulder Press", "Lateral Raise", "Triceps Pushdown", "Deadlift", "Lat Pulldown", "Seated Cable Row", "Dumbbell Curl", "Barbell Squat", "Romanian Deadlift", "Hanging Leg Raise"],
  },
};

/** The example week has three workouts done by today (Pull, Legs, Push). */
export const DONE_THIS_WEEK = 3;

/** "1 to go", "3 to go", or "Week complete" once the goal is met. */
export function weekGoalLine(days: PlanDays, done = DONE_THIS_WEEK) {
  const left = days - done;
  return left <= 0 ? "Week complete" : `${left} to go`;
}
