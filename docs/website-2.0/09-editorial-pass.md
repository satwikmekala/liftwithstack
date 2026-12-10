# 09 · Editorial and share-card pass

Final polish, not a redesign. Every line on the home page was read in the rendered page, at the size and moment it
appears. Captures are in `screens-pass3/`.

## How copy was sorted

| Decision | What it covered |
| --- | --- |
| **Preserved** | Every workout stacks up · Plan your training. Log your lifts. See yourself getting stronger. · Lift effortlessly. / See your progress. / Grow together. · More lifting. Less looking at your phone. · Don’t overthink it. · Forgot what you lifted last time? · Not sure about the form? · Don’t even unlock your phone. · One workout. One block. · One workout / One week / One month / One year · How high will you stack this year? · It starts with one workout. · Good training deserves a better experience. · the FAQ · every app interface label |
| **Light refinement** | Overture lines 2 and 3, the logger intro, Start and Workout complete bodies, the four Stack beat bodies, two trust lines, the Stackers line, the plan hint |
| **Rewritten** | Progress chapter, Circle chapter, routines head and tabs, science teaser, founder note, workout summary → share section |
| **Removed** | “Same 8 reps. 12.5 kg more.” in Progress (the chart says it), “And a little [muscles]”, the IN THE PROGRESS TAB label, “No followers, no public feed, no leaderboard” (said positively instead) |

## Significant changes and why

| Before | After | Why |
| --- | --- | --- |
| YOUR TRAINING, ILLUMINATED · Workout complete. · This is what it trained. · This is how it’s moving. · Same 8 reps. 12.5 kg more. | YOUR PROGRESS · See how far you’ve come. · What did you train today? · How’s your bench press coming along? · Remember when 70 kg was your best? | The old lines narrated the animation. The new ones are questions a lifter actually asks. |
| Three months later | Ten weeks later | The example history runs 30 Jul (70 kg × 8) to 8 Oct (82.5 kg × 8): 70 days. |
| Tap a muscle. Open a lift. Read your week. | There’s a lot to discover in your progress. | An instruction list became an invitation; the interface shows the taps. |
| WORKOUT SUMMARY · Every workout gets a proper recap. | SHARE YOUR STACK · For the workouts you’re proud of. | Sharing is the distinctive part. The summary still appears in the logger’s finish and the progress scene. |
| Good things grow together. · Different workouts. Different goals. Still showing up for each other. | Keep up with your gym friends. | Plain and specific. The supporting line changes with availability (below). |
| Ani finishes Legs. / It lands in your week. / You cheer. / Then a few words. | Ani just hit a new squat PR. / You see it in This Week. / Send him a cheer. / Ask him how he did it. | A friend’s achievement, not data moving between screens. |
| Ani: she/her | he/him everywhere | Founder correction. A test now fails if she/her appears on the page. |
| Finally. Been stuck at 80 since August. / Paused reps? / Every Saturday. Legs tomorrow? | Finally bro, been stuck at 80 since August / What did you change? / Started doing paused reps on Saturdays | Two gym friends talking. |
| Only people you both accept see anything… No followers, no public feed, no leaderboard. | Your Circle is invite-only, and you decide which workouts and details to share. Conversations stay between you and your friend. | Positive and short. The conversation sentence shows only where conversations are available. |
| From “I should train” to your first set. | What are we training today? | Speaks to someone starting today and someone with a routine. |
| Stack sorts it out. · Ready to start. | Bring over the routine you’ve already been following. · Find something new to train today. | Says what each tab is for. |
| Your workout is ready before you are. | Today’s workout is already waiting when you open the app. | Literal and true. |
| All of them still in there. | [156] workouts over a year, and you can open any week to see what you did. | Says what you can do with it. |
| A person answers. | Real support. Write to us from Support and we’ll get back to you. | Warmer and still true. |
| LOOK WHAT SHOWING UP BECOMES · START YOUR JOURNEY | YOUR STACK · GET STARTED | Labels should name the thing. |
| Science teaser between Progress and Circle | After routines, before the closing; CTA “Explore the science” | Progress now flows straight into Circle. |

## Availability-aware copy

Circle’s supporting line follows `lib/availability.ts`:

- Preview, with This Week and cheers: “See what your friends are training, cheer them on when they hit a PR and share workouts with each other.” The Stackers clause only appears with Stackers.
- Production, today: “See how your friends’ weeks are going and send a nudge when they need one.”

Pricing, the trial and the cost FAQ remain preview-only, and the ₹99 vs ₹129 question is unchanged.

## Share showcase

Three Instagram Stories supplied by the founder (Chest and Triceps, Shoulders and Arms, Legs) are shown exactly as
posted, resized only (WebP, 540 and 900 px wide). On desktop they overlap and fan out as the section scrolls in;
pointer or keyboard focus brings one forward. On phones they're a swipeable row. The one line of method is true to
Build 22: copy a card in the share sheet, then paste it onto a photo in an Instagram Story. Stack does not place cards
on photos itself, and the page says these are our own photos.

Open for the founder:

- Which release has the muscle-breakdown cards these Stories use. Build 22's share sheet includes them; confirm before
  launch.
- A week Stack or all-time sculpture Story would round out the set. Only three Stories were supplied, so none were invented.

## Founder note

The proposed first-person text is in place and needs your approval. It adds no personal history.

## Checks

Tests 25/25. Lint 0 errors. Types clean. `next build` passes. axe 0 violations on the home page (desktop and mobile).
Keyboard, touch, reduced motion, short viewports and WebGL off all pass, 16/16. The headlines read as a story on their own:
Every workout stacks up → Lift effortlessly → More lifting, less looking at your phone → One workout … one year → See how far
you've come → For the workouts you're proud of → Keep up with your gym friends → What are we training today? → Remember
when 10 kg felt heavy? → It starts with one workout.
