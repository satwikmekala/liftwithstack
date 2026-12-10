# 11 · Interaction pass: Circle story, Progress grid, trial

A surgical pass on the two chapters that explained too much. Everything else is untouched.
Captures: `screens-pass4/`. Research: `10-circle-talk-and-trial-study.md` (app `origin/main` cd670d24, the 1.0 line).

## Private Circle: one phone, one story

**Before:** two phones (Ani's and yours), four large scroll-driven headlines, and the same conversation shown twice
with mirrored bubbles. About four screens of pinned scrolling.

**After:** the room of Stacks stays. Below it, one short head ("A PR worth celebrating." / "Cheer Ani on, ask how he
did it and try his leg workout yourself.") beside one phone, the visitor's own, telling one story in the app's own
screens:

1. **This Week:** Ani's Legs card, today, with the gold "1 PR" chip and "Barbell Squat — 85 kg × 5". The feed scrolls
   in and the PR line glows once.
2. **Cheer:** the bolt fills and pops, and light sweeps across the card (the app's CardLight).
3. **Reply:** the conversation pushes in: "Ani 🔒 · Only the two of you", "You cheered Ani's Legs".
4. **About:** "Legs" is selected, then the **Barbell Squat PR** chip.
5. **Type and send:** "That's heavy 🔥" types out. Send appears once there is text. The bubble sits under a PR card
   ("Barbell Squat PR · 85 kg × 5 · Ani's Legs · Today"), first marked "Sending…", then 6:12 PM.
6. **Ani:** "Thanks bro", then "Try my workout out", then the inline card "Ani shared a workout · Legs". This is the
   recipient side of Share workout → Send to a Stacker.
7. **The workout:** a full-screen push. It shows LEGS · FROM YOUR CIRCLE, "Shared by Ani", "6 EXERCISES · 18 SETS",
   each exercise with its prescribed sets and reps, and "Sets and reps are what the routine asks for, not what anyone
   lifted." Then Try workout / Save to my routines.
8. **Save:** the app's choice sheet, then "Saved to My Routines as “Legs”." and the button becomes "Saved · Save
   another copy".

**How it plays.** It runs once by itself when at least 45% of it is on screen (about 13 seconds), and pauses off
screen. With reduced motion it never autoplays. The first tap on any real control (bolt, reply, PR chip, send, the
shared card, save) hands control to the visitor. **Replay** and **Next** are always there, for keyboard users too.
A polite live region describes each step for screen readers. Nothing leaves the page.

**What was not invented.** Ani's share happens in his app, through the real Share workout sheet. The story shows its
arrival, with no attachment picker in the chat. There is no keyboard drawn and no system UI beyond the status bar.

## Availability

| Part of the story | Gate (`lib/availability.ts`) | Status |
| --- | --- | --- |
| The whole story (feed + conversation) | `circleWeek` and `circleTalk` | confirm (preview only) |
| Cheer step | `circleCheers` | confirm |
| **PR chip and PR card** | **`circlePrReplies` (new)** | confirm. On the 1.0 line (main), not in Build 22. Without it, the reply is about the workout ("↳ Legs · Today"), as in Build 22 |
| Shared workout, open and save | `stackers` | confirm. Without it, the story ends at Ani's replies |

`storyPath()` decides the steps and is unit-tested. Production shows the room of Stacks and nudges only, as before.

## Progress: the grid is the chapter

**Before:** a four-screen pinned scene (full-height figure, four headlines, a Bench Press chart), then the grid.

**After:** the head "There's a lot to discover in your progress." with "Explore the muscles you've trained, follow
your lifts and see how your training has changed over time." Then the Progress grid, which comes alive once, together,
when 30% of it is on screen:

- **Your strength:** the figure turns in (the app's arrival spin) and the week's trained muscles pulse once. It never
  turns while being dragged. Front/Back, This week/Last 4 weeks and tapping a muscle all work as before.
- **Lift graph:** the line draws, points pop in one by one, and the latest point, a record, glows gold.
- **Highlight:** the one card the app shows ("Your chest lifts are improving together.") draws its two lines. There is
  no carousel; the app's one-card budget is kept.
- **This week:** Monday, Wednesday and Thursday tick in, matching the three example workouts.
- **Your lifts:** each row is now a button that opens that lift's graph, as Your lifts does in the app. Bench Press
  (82.5 kg × 8, up 12.5 kg since 30 Jul, +17.9%), Barbell Squat (100 kg × 6, +15 kg since 29 Jul, +17.6%) and Deadlift
  (140 kg × 5, +20 kg since 27 Jul, +16.7%). The trend lines and records are computed from each series and tested.
  Tapping a muscle does not change other cards, because the app doesn't either.

The whole sequence takes about 1.8 s and nothing waits on it.

## Pricing (preview only, still unconfirmed)

"14 days to train with Stack." Everything in Stack, free for 14 days, starting when you finish your first workout, not
at download. A row of 14 small days shows it, with the first marked by a block: "Day 1 · your first workout".

The after-trial line is now checked against the 1.0 billing code. Stack runs the trial itself, not the App Store, so
nothing is charged when it ends. After it, only starting new workouts needs a subscription; history, progress, Stack,
routines and Circle stay open.

Prices are still not settled. ₹99 is configured nowhere. ₹129 / ₹999 appear only in docs. The app reads real prices
from the store. Also, the production build profile sets none of the trial or billing flags today.

## Length and checks

| | Desktop | Mobile |
| --- | --- | --- |
| Pinned scroll removed | ≈ 4 screens (progress) + ≈ 3.8 screens (conversation) | same |
| Home page height now | 24,859 px | 23,221 px |
| Progress chapter now | 2,747 px | 3,549 px |
| Circle chapter now | 2,168 px | 2,207 px |

The previous `npm test` total was 25. It is now 27/27, with new tests for the lift series and the Circle story path.

- Lint 0 errors; types clean; `next build` passes.
- axe: 0 violations, desktop and mobile, preview stage.
- Keyboard, touch, reduced motion, short viewports and WebGL off: 16/16.
- The scripted Circle story (autoplay order, cheer, takeover, PR chip, typing, send, replies, shared workout with 6
  exercises and 18 sets, save) passes 22/22, desktop and mobile.

Recordings (not committed): `outputs/walkthrough-pass4/progress-circle-desktop.mp4` (31 s) and `-mobile.mp4` (40 s).

**Not done:** new simulator captures of the PR chip, PR card and in-chat shared-workout card. Free disk was below the
safe limit for a simulator build, so the story follows the code and the existing stills. iPhone Safari, Safari/WebKit
and VoiceOver are still unverified.
