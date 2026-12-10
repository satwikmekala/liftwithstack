# 08 · Creative pass II

Founder review of the first 2.0 preview: sound foundation, not enough of a creative step from 1.0. This pass
is about design, not more sections. The first 2.0 is kept at tag `website-2.0-checkpoint-1` (f9f0f3a).

Screens: `screens-pass2/`. Start with `00-comparison-1.0-2.0-pass2.jpg` (rows: 1.0, first 2.0, this pass; columns:
fold, first scroll, Your Stack, progress, Circle).

## What the visitor review found (before changing anything)

Studied as a visitor at 1440 × 900 and 390 × 844, against 1.0 (`outputs/baseline`, `outputs/v2-checkpoint`):

- **The first ten seconds were right; the first scroll was wrong.** The hero carried 1.0's identity, but the next
  screen was the plan chooser: four tabs and a form. It asked for a decision before giving a reason.
- **One composition, repeated.** Heading left, phone right, on brown, about fifteen times. Even good sections
  read as the same section.
- **Phones everywhere.** A phone in the hero, in the logger, in Circle, beside the Body Map, in Moments.
- **Secondary features at flagship size.** The Home Screen widget had a section to itself.
- **Circle was 1.0's Circle.** Friends' Stacks and a nudge. Build 22's This Week, cheers, For you and
  conversations were nowhere.
- **Progress was a row of cards.** Body Map, graph, highlight and summary side by side, none given room.

## Hierarchy

1. Lifting and logging · 2. Your Stack · 3. Understanding progress · 4. Private Circle · 5. Getting started and
intelligence. Everything else supports these. The widget is now one line under the Stack. Moments, the Body Map's
in-workout section and the separate weekly-recap section are folded in or removed (still at the checkpoint tag).

## Opening: three explorations, one chosen

All three are working pages under `/review` (previews only), built from the real renderer, the 3D figure and the
app's interface pieces, with mobile layouts.

| | Idea | What it did well | Why not alone |
|---|---|---|---|
| **A, the product overture** | Three lines of type (Lift effortlessly. / See your progress. / Grow together.) are the index; one stage changes beneath them | Fastest to understand; reads in three scrolls; the type is the design | Needed a thread between the three |
| B, one workout becomes a world | The hero's top block opens into its workout, then logging, muscles, progress, friends | Strongest idea: everything is connected | Six beats pre-play every later chapter |
| C, strength training in motion | Four editorial "shots" with huge type | Most cinematic | Type and pictures collided; product clarity dropped |

**Chosen: A, carrying B's thread and C's scale.** Thursday's block (Chest and Triceps, with a PR) is the same
object in every part: its set on the Lock Screen, its muscles and Bench Press line, the friends around it.
B's sequence became chapter 05; C's large type is used for the Stack's one workout, week, month, year.
The hero keeps only the Stack, as 1.0 did; its phone is gone.

## Your Stack

Same renderer, geometry, colours and gold seams. New: four beats with their own camera framing (one block close
up; the week pressing into a layer with its weekly recap; the last month; the whole year) and a controlled
half-turn of the camera around the tower as the year comes into view, ending back on the app's own view before
the tower becomes interactive. The turn is the only perspective change; nothing about a block's meaning changed.

## Your training, illuminated

The workout finishes (the visitor's own if they logged the demo); the app's 3D figure appears at full height,
outside any phone, with exactly the muscles those exercises train lit; the scene turns to Bench Press over three
months and the set that beat it. Copy says it is an example and that lifts move at their own pace. Then the real
Progress tab to explore and the summary of the visitor's workout. The science sits right after this chapter,
where "why lifts move" is the natural next question.

## Private Circle

Built from Build 22 (`06-circle-inventory.md`), not the old site. Three explorations under `/review`:
A, a room of Stacks; B, a week among friends; C, one workout seen on two phones. The chapter combines A
(the room, to explore by tapping a tower) and C (Ani shares Legs → it lands in your week → you cheer → a
private reply), with Stackers and the per-workout Share to Circle switch. The three surfaces are kept apart:
This Week is the circle's feed of shared workouts, For you is private to you, a conversation is between two
people (lock, "Only the two of you"). Ani's phone mirrors the conversation correctly. The example is
deliberately shared; Dev shows what happens when someone doesn't share weights (no PR line).

## Routines and intelligence

Chapter 07, after the benefits: the app's four ways to start (Build my plan, Paste my routine, Explore workouts,
Create my routine), Hevy history from its export file, routine links, Stackers when confirmed. Stack in ChatGPT
and Smart Stacking are designed at `/review/chatgpt` and `/review/smart-stacking`, labelled unreleased. The
ChatGPT page is a drawn mock-up of the plugin's real output for review case P2; Smart Stacking shows three of
the shadow engine's real rules from `07-routines-intelligence-study.md` and says it never raises a weight.

## Availability, separated from design

`lib/availability.ts` now splits Circle: `circle` (private circles, friends' Stacks, nudges; public on fresh
evidence: Build 22's production profile and the production API answering) and `circleWeek`, `circleCheers`,
`circleTalk`, `momentsSharing`, `stackers` (confirm). The Circle chapter takes all of them as props, so
production shows the room and nudges only; previews show the full design. `/review/*` exists only on previews
and returns 404 in production (tested). Pricing is unchanged and still unresolved (₹99 vs ₹129).

## Visual language

Bigger type where the idea is one line; interfaces without phones at the scale they need; one sculptural object
per chapter; quiet sections (the bridge into the Progress tab) between moving ones; no new gradients beyond the
existing warm pools; motion only on scroll and only where it carries meaning.
