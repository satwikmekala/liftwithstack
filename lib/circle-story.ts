import { FRIENDS, yourHistory } from "./circle";
import { block, type BuildSlab } from "./stack/model";
import { muscle } from "./tokens";

/*
 * The Circle chapter's story: the visitor and three fictional friends over one week, 5–11 Oct.
 * Every workout here was deliberately shared (each workout has its own Share to Circle switch),
 * weights appear only for friends who share weights and reps, and conversations are one-to-one.
 * Copy follows the app (features/circle, Build 22); see docs/website-2.0/06-circle-inventory.md.
 */

export type PersonId = "you" | "dev" | "ani" | "vishwa";
export type Person = { id: PersonId; name: string; handle: string; tone: string; week: BuildSlab[]; history: BuildSlab[]; workouts: number };

const friend = (id: string) => FRIENDS.find((item) => item.id === id)!;

export const PEOPLE: Record<PersonId, Person> = {
  you: { id: "you", name: "You", handle: "", tone: "#FF7A3D", week: [block("you-pull", muscle.back, 1.15), block("you-legs", muscle.legs, 1), block("you-push", muscle.chest, 1.3, true)], history: yourHistory(), workouts: 3 },
  dev: { id: "dev", name: "Dev", handle: "dev.lifts", tone: "#4F8BFF", week: friend("ben").slabs, history: friend("ben").history, workouts: 2 },
  ani: { id: "ani", name: "Ani", handle: "ani.trains", tone: "#B5E53F", week: friend("maya").slabs, history: friend("maya").history, workouts: 4 },
  vishwa: { id: "vishwa", name: "Vishwa", handle: "vishwa.lifts", tone: "#28C8BD", week: friend("jess").slabs, history: friend("jess").history, workouts: 2 },
};

export type SharedWorkout = {
  id: string; who: PersonId; day: string; title: string; muscles: string; color: string; exercises: number;
  /** Only when they share weights and reps. */
  record?: { lift: string; set: string; more?: number };
  record_count?: number;
  cheeredBy?: PersonId[];
};

/** This Week, newest first, under day headings as the app groups them. */
export const WEEK_FEED: { day: string; workouts: SharedWorkout[] }[] = [
  { day: "Today", workouts: [
    { id: "ani-legs", who: "ani", day: "Today · Sat, 10 Oct", title: "Legs", muscles: "Legs · Core", color: muscle.legs, exercises: 6, record: { lift: "Barbell Squat", set: "85 kg × 5" }, record_count: 1 },
  ] },
  { day: "Thursday", workouts: [
    { id: "you-push", who: "you", day: "Thu, 8 Oct", title: "Chest and Triceps", muscles: "Chest · Shoulders · Arms", color: muscle.chest, exercises: 6, record: { lift: "Bench Press", set: "82.5 kg × 8" }, record_count: 1, cheeredBy: ["ani", "dev"] },
  ] },
  { day: "Wednesday", workouts: [
    { id: "vishwa-pull", who: "vishwa", day: "Wed, 7 Oct", title: "Pull", muscles: "Back · Arms", color: muscle.back, exercises: 5 },
  ] },
  { day: "Monday", workouts: [
    { id: "dev-push", who: "dev", day: "Mon, 5 Oct", title: "Push", muscles: "Chest · Shoulders · Arms", color: muscle.chest, exercises: 7, record: { lift: "Bench Press", set: "90 kg × 6" } },
  ] },
];

export const ANI_LEGS = WEEK_FEED[0].workouts[0];
export const YOUR_PUSH = WEEK_FEED[1].workouts[0];

/** A private conversation between you and Ani, about his Legs workout. Only the two of you see it. */
export const THREAD: { from: "you" | "ani"; text: string; kind?: "nudge" | "words"; about?: string; time: string; liked?: boolean }[] = [
  { from: "you", text: "That squat 🔥", kind: "nudge", about: "Legs · Today", time: "6:12 PM" },
  { from: "ani", text: "Finally bro, been stuck at 80 since August", time: "6:20 PM", liked: true },
  { from: "you", text: "What did you change?", time: "6:21 PM" },
  { from: "ani", text: "Started doing paused reps on Saturdays", time: "6:24 PM" },
];

/** For you: what friends said or did to you this week. Only you see it. */
export const FOR_YOU = [
  { who: "ani" as const, verb: "on your Chest and Triceps", text: "Bench PR! Told you 82.5 was coming", time: "Thu" },
  { who: "dev" as const, verb: "nudged you", text: "Gym when? 👀", time: "Tue" },
];
export const FOR_YOU_LINE = "Ani and Dev cheered on your Chest and Triceps";

/** A workout Vishwa sent through Stackers: the routine, not what he lifted. */
export const SHARED_ROUTINE = { from: "vishwa" as const, title: "Pull", meta: "BACK · 5 EXERCISES", when: "2d ago", exercises: ["Lat Pulldown", "Seated Cable Row", "Chest-Supported Row", "Face Pull", "Hammer Curl"] };

/** The Legs workout Ani sends you after you ask about his PR: the routine he trains, with the sets and reps it asks for. */
export const ANI_SHARED = {
  title: "Legs",
  exercises: [
    { name: "Barbell Squat", sets: "3 × 5", equipment: "Barbell" },
    { name: "Romanian Deadlift", sets: "3 × 8", equipment: "Barbell" },
    { name: "Leg Press", sets: "3 × 10–12", equipment: "Machine" },
    { name: "Walking Lunge", sets: "3 × 10–12", equipment: "Dumbbells" },
    { name: "Lying Leg Curl", sets: "3 × 10–12", equipment: "Machine" },
    { name: "Standing Calf Raise", sets: "3 × 12–15", equipment: "Machine" },
  ],
  get sets() { return this.exercises.reduce((sum, exercise) => sum + Number(exercise.sets.split(" × ")[0]), 0); },
} as const;

/** The Circle story's steps, in order. Each step the site may not show is left out. */
export const STORY_STEPS = ["feed", "cheer", "talk", "about", "typing", "sent", "reply", "workout", "save"] as const;
export type StoryStep = (typeof STORY_STEPS)[number];
export function storyPath({ cheers, prReplies, stackers }: { cheers: boolean; prReplies: boolean; stackers: boolean }): StoryStep[] {
  return STORY_STEPS.filter((step) => !(step === "cheer" && !cheers) && !(step === "about" && !prReplies) && !((step === "workout" || step === "save") && !stackers));
}
