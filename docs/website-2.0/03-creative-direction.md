# Creative direction: The Architecture of Progress

Effort accumulates, and Stack gives it a physical form. The site's job is to let a visitor make one block and then
see what a year of them looks like. Everything else supports that.

**Narrative:** one workout, an entire journey. **Brand line:** Every workout stacks up.

## What the research changed

From `03a-creative-research.md`. Strong, Hevy, Ladder and WHOOP own speed, community size, coaching and body data.
None gives accumulated effort a visible form. So the page does not compete on speed or size; logging is the means
and the Stack is the result.

Applied here: the headline is the promise and the line above it names the category; the seven headlines tell the
story on their own; a small numbered label sits above each; the Stack is on the first screen and the real logger by
the third; real app screens only; three acquisition controls (nav, hero, closing) plus one at the very end; trial
stated in one sentence beside the price; no borrowed numbers, awards or reviews. Apple's rule that device images
are not tilted or animated is why the phones remain a generic frame, upright.

## Hero: three directions

| | A. Sculptural Stack, evolved | B. Stack with the iPhone | C. A workout becomes a block |
| --- | --- | --- | --- |
| Idea | Keep 1.0's hero, sharpen copy | The Stack as sculpture, the app standing at its foot | Hero plays a workout finishing and landing |
| Clarity | Category unclear without the app | Object and product in one look | Needs time to read; unclear if motion is off |
| Originality | High | High | Highest |
| Brand | Strong | Strong | Strong |
| Performance | One WebGL stage | One stage plus a DOM phone | Two stages, longer main-thread work |
| Conversion | Nothing to do but read | A real action: slide to start | Passive |
| Risk | Reads as art | Composition on small screens | Repeats chapter 03's ending; compulsory animation |

**Chosen: B**, with A as the phone layout. On desktop the app's Train screen stands in front of the Stack and its
Slide to start genuinely starts the demo workout and takes the visitor to the logger. On phones the Stack alone is
the picture and starts inside the first screen; a "Try a workout" link does the slider's job. C was not built: its
moment already exists as the last step of chapter 03, where the visitor has earned it.

## Information architecture

| # | Chapter | Headline | Built from | New in 2.0 |
| --- | --- | --- | --- | --- |
| 01 | The promise | Every workout stacks up. | Hero, HeroStack | Category label, app in the composition, working slider |
| 02 | Make it yours | Good training starts with a plan that fits you. | Plan card, paste demo | Four ways as tabs; choose your days; curated workouts; builder |
| 03 | Experience the lift | More lifting. Less looking at your phone. | Story (start, log, form, Lock Screen, block) | Carry-forward of a heavier set is named; smaller features in one disclosure |
| 04 | Every workout stacks up | Every week becomes a layer. | StackFinale | A full example year; "Watch a year build"; weekly recap; Home Screen widget |
| 05 | See yourself getting stronger | Progress has substance. | Progress, Body Map, Summary | One chapter; what the graph means; the summary is the visitor's workout |
| 06 | Better together | Your people. Your progress. | Circle, Moments | One chapter; the visitor's block is the subject; cheers when confirmed |
| 07 | Start your journey | It starts with one workout. | Closing | The visitor's block; founder note; pricing (gated); questions; trust |

Between 05 and 06 the science teaser is a deliberate rest.

**Navigation:** Product, Training, Pricing (only when pricing is shown), Get Stack. On phones: brand and the action.
**Footer:** What is Stack?, The science, Guides, Switching to Stack, Support, Privacy, Terms, Instagram.
"What's new" and "Stack for ChatGPT" are not linked because no such pages exist; no empty pages were made.

## The connected journey

| Visitor does | Carried to |
| --- | --- |
| Chooses 3, 4 or 6 days (02) | The example plan; the week's goal and planned days on Progress (05) |
| Slides to start in the hero (01) | The logger in chapter 03 |
| Logs sets (03, logger or Lock Screen) | The workout-complete screen; their block in the Stack and this week's total (04); the widget (04); the workout summary (05); their Stack in Circle and Moments (06); the single block that closes the page (07) |
| Does nothing | The same story with one curated workout: Chest and Triceps, Thursday 8 Oct, 4,280 kg, a Bench Press PR at 82.5 kg × 8 |

Nothing is stored or sent. State resets on reload.

## Motion hierarchy

1. **Signature:** the week pressing into a layer and the camera pulling back; the year replay (opt-in, six seconds).
2. **Product transitions:** slide to start, a set logging, a sheet opening, the block forming.
3. **Feedback:** wheel snap, button press, tab change.
4. **Still:** chapter heads, the founder note, pricing, questions. No scroll-linked type any more (the Thesis section was removed).

The pinned finale was shortened from 420 vh to 360 vh. No animation gates information.

## Decisions worth recording

- **Smart Stacking is not on the page.** It is not user-visible in any public build. The real behaviour it would
  build on (a logged set carries to the next) is shown and described plainly.
- **Stack for ChatGPT is not on the page.** Not submitted. Pasting a routine a chatbot wrote is real and is shown.
- **Circle stays** as on the live site (friends' Stacks, preset nudges). Cheers, replies, photo sharing and Stackers
  wait on production server flags and appear only on preview deployments.
- **"Coming soon" removed.** The page describes what ships.
- **"Your Stack"** is kept as the site's name for the object, as the content style sheet set; the app's tab is My Stack
  and the widget is labelled My Stack. Flagged for the founder in the checklist.
- **Example prices are config, not copy.** `lib/commerce.ts`; nothing prints in production until verified.
- **The plan card is labelled an example** because the real recommendation uses four answers, not one.
- **Gold** is used only for PRs.
