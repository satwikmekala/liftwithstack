# 07 — Routines, Smart Stacking, and Stack in ChatGPT: what the app really does

Research date: 10 Dec 2026. This is a read-only study. Nothing in the app was edited, built or run, except one headless render of the local ChatGPT prototype HTML to get reference screenshots.

**Sources**
- `satwikmekala/stackv3`:
  - `origin/main` = `2e4e93e3`.
  - Build 22 = `39eacc76`, which is an ancestor of main. `git diff --stat 39eacc76 origin/main` touches only `ops/backup/*`, so the **app code in Build 22 and on main is identical**.
  - Build 22 was built with the EAS **production** profile, per `~/stack-worktrees-2/beta-build-22-eas-start.txt`. That profile sets `EXPO_PUBLIC_STACKED_PLAN_V2` and `EXPO_PUBLIC_STACKERS`.
- Smart Stacking branches: `feature/smart-stacking`, `integration/stack-staging-smart-stacking` (10b7a39) and `feature/smart-stacking-equipment` (c6820e8). Their worktrees were deleted, so the code was read from git.
- ChatGPT branches:
  - `feature/chatgpt-integration` (40c7b86f) and `feature/chatgpt-submission` (bf472e13, the newest, local and unpushed). The submission branch was treated as the source of truth.
  - The live service at `https://mcp.liftwithstack.com`.
  - The prototype at `~/stackv3/Claude outputs/chatgpt-integration/prototype/`.

All copy below is quoted verbatim from code. File paths are relative to the app repo at `origin/main` unless a branch is named.

---

## Release status at a glance

| Feature | Status | Gate (flag → default) |
|---|---|---|
| Get Stack's Plan 2.0 (4 questions → recommendations → preview → save) | **In Build 22** and main | `EXPO_PUBLIC_STACKED_PLAN_V2` (`features/stacked-plan/config.ts`): `1` in the staging and production EAS profiles, unset (off, so the original 2-screen flow) in dev/preview. Open PR #85 would make unset mean on. |
| Original "Stack's plan" (2 screens) | In Build 22, but only shown when the flag above is off | — |
| Routines area: Mine / Explore / Stackers tabs, + menu, four start cards | **In Build 22** | The third tab needs `EXPO_PUBLIC_STACKERS=1` (on in staging and production) plus Circle on, and the server needs `SOCIAL_ENABLED` + `STACKERS_ENABLED` (live values not verified). Without Stackers the tabs read "My Routines" / "Explore". |
| Routine builder (incl. sets/reps targets, supersets) | **In Build 22** | none |
| Paste my routine (AI reads pasted text) | **In Build 22** | Needs the AI-consent "Allow". The server URL `EXPO_PUBLIC_ROUTINE_IMPORT_URL` is set in every profile. |
| Hevy history import (CSV) | **In Build 22** (PR #65, merged 9 Dec) | none |
| Shared routine links (app → app, web fallback) | **In Build 22** | Web button reads "Get Stack" only once the server env `STACK_APP_STORE_URL` is set; otherwise "Request beta access". |
| Opening a routine with sets/reps in the link (protocol V2) | **In Build 22** (the decoder, `/r/<long token>` route and import preview) | none |
| App-made share links carrying sets/reps | **Branch only.** App links still send structure only, with no targets. | — |
| Smart Stacking engine (E3) | **Code on main and in Build 22, but shadow-only and unreachable in any EAS build** | `SMART_STACKING_DEV_BUILD = __DEV__ \|\| (EXPO_PUBLIC_SMART_STACKING_DEV==='1' && STACK_ENV==='staging')`. No EAS profile sets it, and a P0 release check refuses one that does. Mode is Off until a developer taps "Shadow". |
| "Smart Stacking" words in UI | **Staging builds only** (first-run intro note) | `EXPO_PUBLIC_INTRO_SMART_STACKING_PREVIEW=1` (staging profile only). Production / Build 22 shows "FILLED IN FROM LAST TIME". |
| Stack in ChatGPT (MCP plugin) | **Service live** at mcp.liftwithstack.com (Railway, 9 Dec). **Not submitted** to OpenAI. Branch unpushed; draft PRs #72/#73. | Submission waits on Stack being on the App Store, OpenAI verification and the domain challenge. |

---

## Study 1 — Routines and getting started

### 1.1 Where people start (Build 22)

**First-run onboarding asks no plan questions.**
- The flow is Welcome → intro → name → account → Train (`features/onboarding/useCoreOnboarding.ts`).
- The Welcome screen shows "Slide to start" and "Already a Stacker? **Sign in**".

**Train tab**, when no routine is in use and it isn't first use (`app/(tabs)/index.tsx` ~660–681). Three rows:
- "Start empty workout" / "Build as you go"
- "**Get Stack's plan**" / "Preview your weekly workouts". This row is hidden on first use.
- "**My Routines**" / "Build your own, or paste one you follow". On first use the second line reads "Bring your own workout or find one to follow."

Plan 2.0 can also be reached from **Routines → + → "Build my plan"**.

### 1.2 Get Stack's Plan 2.0 — the flow

Copy is in `features/stacked-plan/copy.ts` and `features/stacked-plan/steps/*`.

**Every question screen** (`ui/StepFrame.tsx`) has:
- "Back" at the top left and "Close" (×) at the top right.
- A 4-segment orange progress bar with "1 OF 4" … "4 OF 4"; the optional step reads "OPTIONAL".
- A large display-font title, an optional grey subtitle, then the options.
- Above the button, a small mono "read" line summarising the answers so far, e.g. "Regular · Up to 4 days · Most machines · Balanced physique".
- One full-width primary button at the bottom.

**Q1 — "How familiar are you with the gym?"** Three stacked cards with an icon, a title and one line:
- "New to the gym" — "I'm just getting started."
- "Getting comfortable" — "I know a few exercises."
- "Train regularly" — "I've been training for a while."

Button: "Continue".

**Q2 — "How often can you hit the gym?"**
- Big number tiles **2 3 4 5 6**, each labelled "DAYS". The selected tile is orange.
- A line under the row changes with the choice:
  - 2: "Enough to get properly stronger."
  - 3: "A great rhythm for most people."
  - 4: "Room to train every muscle twice."
  - 5: "Plenty of time to work with."
  - 6: "Almost every day of the week."
- Hint: "Your goal for a normal week. Stack builds around it, and you can always train a day more or less."
- If the choice is above the level's ceiling, one more line appears:
  - New: "Most people new to the gym start with three or four days. Stack will suggest what fits."
  - Otherwise: "Most people at your stage do best with four or five days. Stack will suggest what fits."
- Session length is **not asked**; it is fixed at 60 min. Older screenshots show a "How much time…" question that has since been removed.

**Q3 — "What's in your gym?"**
- Subtitle: "Tap what you've seen there. Not sure? Stack can assume a typical gym."
- Two shortcut cards:
  - "My gym has most machines" — "Everything below, plus the usual extras."
  - "I'm not sure" — "Stack assumes a typical gym and tells you what it assumed."
- Four groups of illustrated tiles, each with "Select all" / "Clear":
  - **Free weights:** Dumbbells, Barbell & plates, Adjustable bench, Squat rack, Pull-up & dip
  - **Cables:** Cable station, Lat pulldown, Cable row
  - **Upper-body machines:** Chest press, Shoulder press, Pec deck, Assisted pull-up
  - **Lower-body machines:** Leg press, Leg extension, Leg curl, Smith machine, Hack squat, Calf raise
- The button reads "Choose your equipment" until something is picked, then "Continue".

**Q4 — "What would you like to focus on?"** A 2×2 grid of cards, each with a body figure:
- "Balanced physique" — "Everything, evenly", with a **RECOMMENDED** badge
- "More upper body" — "Extra chest, back, shoulders and arms"
- "More lower body" — "Extra glutes, quads and hamstrings"
- "Specific muscles" — "Pick up to two"

Hint: "Every plan trains your whole body. A focus adds extra work where you want it."

"Specific muscles" opens a picker:
- Title "Tap the muscles you want to grow most".
- A 3D body with "Swipe to turn" and a Front/Back toggle.
- Hint: "Pick one or two. Stack gives them extra sets and keeps everything else balanced."
- "Choose from a list", grouped UPPER BODY / CORE / LOWER BODY.

**Optional — "Anything else?"**
- Subtitle: "All optional. Skip it and Stack decides."
- Footer: "Nothing here is needed for a great plan."
- Button: **"Build my plan"**.
- Rows:
  - **Workout split**:
    - "Let Stack choose" / "The best fit for your answers" (the default)
    - "Bro split" / "Chest & triceps, back & biceps, legs"
    - "Push, pull, legs" / "Three kinds of day on repeat"
    - "Upper / lower" / "Alternate upper and lower days"
    - "Full body" / "Every muscle, every workout"
    - "Mix it up" / "Upper, lower and full-body days"
  - **Movements to go easy on**: Pressing overhead / Deep knee bends / Heavy bar on back / Hanging from a bar. Note: "Stack leaves these out and picks alternatives. It isn't medical advice; if something hurts, check with a professional."
  - **Favourite exercises** (empty: "Stack works them in where they fit")
  - **Exercises to skip** (empty: "None")

### 1.3 The result screen: "Your training plan is ready."

From `features/stacked-plan/review/RecommendationsScreen.tsx`, top to bottom:
1. Orange mono eyebrow, e.g. "REGULAR · BALANCED PHYSIQUE".
2. Title "**Your training plan is ready.**" If nothing fits, it reads "Let's adjust your answers".
3. Subtitle: "Built around 4 days a week, a well-equipped gym and a balanced physique."
4. **Hero card** with an orange outline:
   - "RECOMMENDED" label (plus "SAVED ✓" or "CUSTOMIZED" when that applies).
   - Plan name, then "4 days a week".
   - A small coloured front-body figure on the right.
   - Lettered day chips, e.g. "A Upper", "B Lower", …
   - One "why" sentence.
   - The link "See the workouts ›".
5. "**OTHER GOOD OPTIONS**": up to two more rows (at most 3 plans in all). Each row has the name, "N days a week", and a line such as "Uses 4 of your 5 days." or the plan's reason.
6. Bottom button: **"See my plan"**.

Example why-sentences: "Pushing, pulling and legs each get their own day." and "Mostly machines, cables and dumbbells, which are quick to learn."

**Plan names (complete list)** come from `engine/structures.ts:181-202`:

| Plan name | Days a week |
|---|---|
| Full Body | 2, 3, 4 |
| Upper / Lower | 2, 4, 5, 6 |
| Upper / Lower / Full Body | 3 |
| Push / Pull / Legs | 3 (comfortable+), 6 (regular) |
| Full Body + Upper | 3 |
| Full Body + Lower | 3 |
| Push / Pull / Legs + Upper | 4 |
| Upper focus | 4, 5 |
| Lower focus | 4, 5 |
| Upper / Lower + Push / Pull / Legs | 5 |
| Bro split | 3, 4, 5 (regular only) |
| Chest & Back / Shoulders & Arms / Legs | 6 |

Older screenshots show "One area a day"; that name has since been replaced by Bro split. The saved routine takes the plan name.

**Workout names** are: Full Body, Upper, Lower, Push, Pull, Legs, Chest, Back, Shoulders, Arms, Chest & Back, Shoulders & Arms, Chest & Triceps, Back & Biceps, Abs & Upper Body, Glutes & Hamstrings. A repeated day gets a letter ("Upper A", "Upper B").

### 1.4 Plan preview, then save

**Plan preview** (`review/PlanPreviewScreen.tsx`), top to bottom:
1. Back button labelled "Plans".
2. Eyebrow "STACK RECOMMENDS" (or "YOUR PLAN").
3. The plan name, tap to rename.
4. Facts line: "4 days a week · Balanced physique".
5. Chips "Week" / "A" / "B" … over a muscle-coloured 3D body map captioned "YOUR WEEK" or "WORKOUT A · UPPER".
6. One card per workout:
   - "WORKOUT A"
   - workout name, then the areas it trains, e.g. "Chest · Triceps · Core"
   - numbered exercises, each with an art thumbnail, its name and a target such as "3 × 8–12 reps" (timed: "3 × 30–45 s")
7. A "DIRECT SETS A WEEK" grid: Chest, Shoulders, Back, Biceps, Triceps, Core, Glutes, Quads, Hamstrings, Calves.
8. Collapsible "Why Stack built this".
9. Footer:
   - Secondary "**Customize**".
   - Primary "**Save and use**" when no routine is in use, otherwise "**Save my routine**". It reads "Save changes" after edits and "Saving…" while saving, then "✓ Saved".

**Saved screen** (`PlanSavedScreen.tsx`):
- A check mark, then "**{Name} is saved**".
- "It's your current routine." (or "It's in My Routines, ready when you are.") followed by "You can change any exercise or set whenever you like."
- Lettered rows, e.g. "N exercises · starts with Bench Press".
- First run: "Start your first workout" / "Not now". Otherwise: "Done".

**Original flow** (flag off; `app/program-setup/*`). Two screens marked "1 of 2" / "2 of 2":
- **Screen 1:** "How many workouts a week?" with choices 1–6 and a "WORKOUT ORDER" preview. Button "Preview workouts".
- **Screen 2:** "Stack's plan". At 3 days it offers "Full body" vs "Push / Pull / Legs". Button "Use Stack's plan".

### 1.5 The Routines area

The screen is `app/your-splits.tsx`.
- Header "**Routines**" with a round "+" (accessibility label "Add a routine").
- Segmented tabs: **"Mine" / "Explore" / "Stackers"** when Stackers is on, otherwise "My Routines" / "Explore" (`features/routines/RoutinesTabs.tsx`).
- **The + menu**, in order: "Build my plan" (sparkles), "Create my routine" (pencil), "Paste my routine" (clipboard). Hevy is **not** in this menu, though older screenshots show "Import from Hevy".

**Mine, empty** (`MyRoutinesTab.tsx`, `WaysToStart.tsx`):
- Heading "**Your training, your way.**"
- A 2×2 grid of cards:
  - "Build my plan" / "Made for you."
  - "Paste my routine" / "Bring your own."
  - "Create my routine" / "Start from scratch."
  - "Explore workouts" / "Ready to start."

**Mine, with routines:**
- **Big card** for the routine in use:
  - name and a "…" menu
  - "✓ In use" pill and "2 workouts"
  - "Variation A" selector with "+"
  - workout rows: colour dot, name, "6 exercises ›"
  - "Share routine"
- **Small cards** for the other routines: name, "N workouts", "Activate".
- **The "…" menu:** Edit routine / Duplicate routine / Delete routine.

**Explore:**
- "**Find your next workout.**" / "Start one on its own. No routine needed."
- Muscle chips (Chest, Back, Legs, Shoulders).
- Curated workout cards with a lit-muscle figure: Press & Fly, Machines & Cables, Pull & Row, Supported Pull, Squat & Hinge, Machines & Single-Leg, Press & Raise, Seated & Cables.

**Stackers:**
- "**From your circle.**" / "Workouts shared by other Stackers."
- Intro: "Workouts from friends." / "Friends in your Circle can send you a workout, and you can send yours."
- Buttons "Add friends" / "Share a workout".
- Empty state: "Nothing shared with you yet."

### 1.6 Routine builder

The builder is `app/custom-split/*`.

**Header title:**
- "New routine" from Create
- "Customize plan" from Plan 2.0
- "Edit routine" for a saved or shared routine
- "Edit Stack's plan" for the original plan

**Header action:** "Review routine". New routines are auto-named "Split 1", "Split 2", …

**Editor**, top to bottom:
1. Workout tabs "Workout A, B, …" with a "+".
2. "{Name} · Workout A of 1".
3. Big title.
4. "Settings" and a "…" menu: Use a Stack workout / Duplicate workout / Delete workout.
5. Body map.
6. "EXERCISES · N" with "Hold the grip to reorder."
7. On a new empty routine only: a "Paste my routine" card with "Paste it from Notes, WhatsApp or ChatGPT and Stack will convert it."
8. Dock button "**Add exercises**".

**Add exercises** sheet:
- Title "Add exercises" and the line "Choose lifts for {workout}".
- Muscle chips starting with "All muscles", then "SUGGESTED FOR YOUR GYM" (plan drafts only) and "Create exercise".
- Bottom: "Add 3 exercises" and "View selected (n)".

**Sets and reps** sheet:
- Title "Sets and reps".
- Steppers: Sets / Fewest reps / Most reps (holds: "Shortest hold" / "Longest hold").
- "Reps in a range: aim for the top, then add weight."
- "Stack fills in your weights from your last workout. These are your targets for each set."
- Display format "3 × 8–12 reps". The default is 3 × 8–12, or 3 × 30–45 s for holds.

**Supersets:** "Superset with…" / "Unlink superset with {name}". Linked rows are tagged "· SUPERSET A/B".

**Review:**
- Heading "Ready to save?" ("Ready to update?" when editing) with "Check the workout order, then save your routine."
- "Routine name" field (placeholder "Name your routine"), then "N workouts · N exercises".
- "Your draft stays on this device until you save or discard it."
- Buttons "**Save and use**" / "**Save for later**".

### 1.7 Routine import

**Paste** (`app/paste-routine.tsx`):
- Title "**Paste your routine**" / "Paste what you already train. Stack will sort it out."
- A large text field whose placeholder is an example:
  ```
  Push
  bench 3x8
  incline db 3x10
  lat raises 4x12

  Pull
  deadlift 3x5
  lat pulldown 3x10
  ```
- Buttons "Continue" / "Back".
- Free text only, up to 10,000 characters. AI on Stack's server reads it.
- First use shows a consent sheet "Read your routine with AI?" with "Allow" / "Not now". If declined: "Nothing was sent. You can build your routine by hand instead, or allow AI to read it."
- While working: "Reading your routine…" with the logo loader.
- Errors: "Paste your routine first." / "Couldn't read this routine. Try again." / "This is taking longer than expected. Try again."
- The result opens as an editor draft. Uncertain matches are listed under "N EXERCISES TO CHECK", each with "Did you mean {X}?" and the buttons "Use {X}" / "Something else" / "Remove".

**There is no "paste a link" screen.** Links are opened, not pasted.

### 1.8 Hevy history import

- **Hevy only, CSV file only.** The picker accepts `text/csv` and requires a `.csv` name.
- It imports **workout history** (sessions, weights, reps). Saved routines are not imported. There is no Strong or other-app import.
- **Where:** Settings → **Manage data** → "Import" → "**Import workout history**" (detail "Hevy"). Footer: "Adds your previous workouts and the weights and reps you logged, from a Hevy export file. Saved routines aren't included."

**Screen:**
- "**Import your workout history**" / "Bring your previous workouts over from Hevy, with the weights and reps you logged. Saved routines aren't included."
- Eight numbered steps:
  1. "Open Hevy and go to Profile."
  2. "Open Settings."
  3. "Select Export & Import Data."
  4. "Select Export Data."
  5. "Select Export Workouts."
  6. "Save the CSV file to Files."
  7. "Return to Stack."
  8. "Tap Choose Hevy CSV file and pick the file you saved."
- Button "**Choose Hevy CSV file**".

**After choosing a file:**
- Preview "Ready to import" with "N workouts" and "N exercises". Buttons "Import workouts" / "Choose another file".
- Lands on My Stack with "IMPORTED FROM HEVY" / "**Your history is here.**" / "Your N workouts from Hevy are now in Stack, including what you lifted last time."

### 1.9 Shared routine links

**Sharing from the app:**
- Short links: `https://liftwithstack.com/r/<22-char id>`.
- "Share routine" opens the iOS share sheet with the message `"{Routine name}\n\nShared from Stack\n\n{url}"`.
- App-made links carry **structure only** (workout names and exercises), not sets/reps.

**Opening a link in the app:** "Loading routine…", then the editor opens as "Edit routine". Review → "**Save routine**". A recipient who hasn't finished setup goes through first run, and the link is remembered.

**Long-token links** (`/r/<base64url JSON>`, used by ChatGPT) open `app/import-split.tsx`:
- Eyebrow "SHARED ROUTINE", the name, "N workouts · N exercises".
- "Add your own copy, then edit it to suit you. You'll use your own weights, history and settings."
- Workout cards with sets × reps.
- "**Add to My Routines**" ("Saves a copy to My Routines.") and "Cancel".
- Then "**Added to My Routines**" (or "**Already in My Routines**" plus "Add another copy") with "Use this routine" / "View routine" / "Save for later".

**Web page when the app isn't installed** (`server/src/routineShareWeb.mjs`):
- Label "Shared from Stack", then H1 routine name and "N workouts · N exercises".
- Each workout lists its exercises joined by " · ".
- Buttons "**Open in Stack**" plus "**Get Stack**", or today "**Request beta access**" (Instagram).
- Footnote: "…It's in beta for now. Once you have it, come back and open this link again."
- Footer "Your training, built over time."

---

## Study 2 — Smart Stacking

**Bottom line:** no user can see Smart Stacking's predictions in any build.
- The engine (E3, `smart-stacking-engine/3.0.0`) is on main and in Build 22. It came in through PR #78, the consolidated 1.0 beta line.
- It runs only in shadow mode, on developer or locally built Staging apps with a dev flag, and is **Off until tapped**.
- It writes its guesses to a separate cache file and never changes what the logger shows.
- The code comment in `features/onboarding/intro/script.ts:30-32` says it directly: "Smart Stacking is shadow-only in every EAS build, so no release copy says Stack learns or adapts."

### 2.1 What users actually get today: "Filled in from last time"

- `readLastExerciseHistorySync` reads the **single most recent** finished, tracked workout containing the exercise.
- `createSessionExercise` copies its sets **by position**:
  - each matching set → origin `history`;
  - an extra set copies the last one;
  - otherwise template values (8 reps, or the seed).
- Weights are what was lifted. Unreached or skipped sets use their stored target. No progression is baked in.
- **Carry-forward** (`projectSetToggle`): after a set is logged, the next untouched set takes the logged weight and reps, unless "Auto-fill next set" is off.
  - Known side effects: a raised ramp opener flattens the rest (30/35/40 → 35/35), and a one-off heavy set becomes next time's default.
- There is no visible "try +2.5 kg" nudge. The function exists but nothing calls it.

**Production intro copy** (Build 22): the note under the prepared set reads "FILLED IN FROM LAST TIME" with "Know what to lift next." Staging shows "SMART STACKING" over the same line.

### 2.2 What the engine reads (inputs)

**History query:** read-only SQL (`readSmartStackingHistoryRowsSync`).
- Completed, non-retroactive, `recording_mode='tracked'` workouts containing the exercise.
- The first instance of the exercise per workout.
- Up to **150** workouts (`runtime.ts:24`).

**Per workout:**
- start time, origin (adhoc / custom routine / Stack plan / legacy)
- entry unit (kg/lb), load type (weight or bodyweight), metric (reps or duration)
- routine id, imported flag

**Per set:**
- index, kind (regular or bonus/drop/PR)
- weight, reps, duration
- completed/skipped
- `value_origin` (template / history / propagated / user): whether the person accepted or overrode the prefill
- targets

**Today's context:**
- exercise and equipment class (Barbell/Dumbbell/Cable/Machine/Bodyweight/Other)
- unit, routine and its prescription
- number of planned sets (the engine never decides this)
- the "Auto-fill next set" setting

**Reading rules:**
- **Same unit and same routine first.** Converted weights are rounded down, never up.
- **Bonus sets and warm-ups never seed a working set.**
- **Rhythm** (same weekday, or every k = 2–6 workouts) is considered only with ≥ 8 relevant workouts. It must reproduce ≥ 60% of weights and beat "same as last time" by 0.25.
- **Off day** (lighter, with fewer reps or skipped sets) is waited out once, if the level dropped from was used in ≥ 2 workouts.
- **Deload** is waited out only after ≥ 2 observed returns from deloads at a ≥ 60% return rate.
- **Long break** = ≥ 28 days; after one, the last session stands.

### 2.3 What it outputs

**`predictExercise`** gives the opening prefill for every planned set:
- weight, reps or duration
- confidence 0–1: 0.1 template, 0.2 converted unit, 0.4 one workout, 0.35 + 0.15 × (agreeing workouts of the last 3) up to 0.8, × 0.75 after a long break
- reason codes (`last_session_position`, `established_not_latest`, `rep_trend`, …)

**`replan`** runs after a set is logged. It rewrites later untouched sets: back-offs follow the top set, ramps keep their shape, and a matched earlier session is reused. It does nothing when Auto-fill is off.

**No weight progression.**
- `ProgressionAdvice` is "Reserved for a later phase: no engine implements it".
- The only forward step is **+1 rep on the set furthest behind**, after ≥ 4 consecutive same-weight sessions where exactly that set gained a rep. It never goes above the most reps ever done, and never applies to Stack-plan workouts.

**Guards:**
- **PR guard:** a single heavier set at ≥ 3 fewer reps isn't adopted until it repeats.
- **Hard ceiling:** a replan never goes above any weight the person has lifted.
- **Equipment:** it lands only on weights the person has used. On a Machine or Cable, a never-used weight inside the used range is treated as unknown equipment.

**Phase 06 equipment module** (`engine/equipment.ts`, "next weight up" / "same machine?") exists on main but is **not wired into the app**. The proposed question "Next weight up on this machine?" has no UI.

### 2.4 What is visible, and to whom

**Developer screen** `stack://dev-smart-stacking`. No link to it exists anywhere in the app, and it redirects home outside a dev build.
- Title "Smart Stacking shadow evaluation".
- Note: "Developer build only. Predictions are computed beside the logger and stored on this iPhone. Nothing you see while logging changes, and nothing is uploaded."
- Buttons: Shadow / Off / Refresh / Export / Delete records.
- Status lines: "Engine: smart-stacking-engine/3.0.0", "Compared: logger, E3, E2, E3-no-relation, E3-no-offday", "History read: last 150 workouts of an exercise", "Stored in: app caches (not in any device backup)".

**Storage:** `smart-stacking-shadow.db` in Caches. Never in workouts.db, never synced, never uploaded.

**Modes:** `'off' | 'shadow'` only. Release check `debug.smart-stacking.active` (P0) forbids any active mode.

### 2.5 Example scenarios (from the engine's own tests and constants)

These are what the engine *would* prefill. In every build today the user sees the "Today's logger" column.

| # | History | Today's logger (shipped) | E3 engine (shadow) | Rule |
|---|---|---|---|---|
| A | Bench Press 60 kg × 8, 8, 8 in each of the last 3 workouts | 60×8, 60×8, 60×8 | 60×8 ×3 at confidence 0.8; no +1 rep yet | Steady case: the engine equals today's behaviour. +1 rep needs ≥ 4 qualifying sessions (`repTrendMin: 4`, `engine.ts:93`). |
| B | Seated Cable Row 40×10 ×3 twice, then 40×10, 40×10, **45×3** | Next time opens 40×10, 40×10, **45×3** | Opens **40×10, 40×10, 40×10**. After 45 repeats (45×3, then 45×4), it opens 40, 40, 45×4. | PR guard `prRepDrop: 3` (`smartStackingEngine.test.cjs:55-60`) |
| C | Top set + back-offs 60×5 / 50×10 / 50×10 twice, then 65×5 / 55×10 / 55×10 twice. Today set 1 shows 65×5 and they lift **70×5**. | Sets 2–3 become 70×5 (copied) | Sets 2–3 become **60×10** (top − 10 kg, a weight they've used) | Set relation in ≥ 60% of ≥ 3 recent workouts (`smartStackingRefinement.test.cjs:51-57`) |
| D | 70×10/10/8 twice, then an off day 60×9/8/7 | Opens at 60 | Opens back at **70×10** | Off-day guard (70 established in ≥ 2 sessions) |
| E | Reps creeping 8/8/8 → 9/8/8 → … → 10/10/9 at 40 kg | 40×10, 40×9, 40×9 | **40×10, 40×10, 40×10** | +1 rep to the set furthest behind (`smartStackingEngine.test.cjs:136-140`) |
| F | Ramp 30/35/40 twice; today the opener is raised to 35 | Rest become 35, 35 | Rest stay **35→40** shape (35×10, 40×10) | Shape-keeping replan (`smartStackingEngine.test.cjs:81-87`) |

**Headline lab numbers** are on synthetic populations only; no real-user data has been evaluated. Measured as corrections per exercise, today's logger vs E3:
- World A: 2.42 → 1.86
- World B: 3.34 → 2.46

**Pinned weakness:** on low-rep PRs followed by a new level, E3 does worse than today's logger.

**Truthful website wording:**
- Allowed today: "Filled in from last time."
- Smart Stacking may only be shown as "coming later" or "in development". Do not claim Stack learns, adapts or progresses your weights.

---

## Study 3 — Stack in ChatGPT

### 3.1 What it is

An OpenAI plugin (MCP App) called **"Stack"**.
- Short description: "Build workout routines".
- Category "Other". Developer Satwik Mekala. Brand colour `#FF7A3D`.
- **Listing description:** "Plan a strength-training routine in ChatGPT with exercises from Stack's library, review and change it on Stack's card, and open it in the Stack iPhone app with Build my routine. No sign-in; nothing is stored."
- **Example prompts:**
  - "Build me a 4-day routine to build muscle, about 45 minutes a workout"
  - "Make a 3-day full-body routine with only dumbbells and a bench"
  - "What can I do instead of barbell rows with only dumbbells?"

**Server:** stateless Streamable HTTP at `https://mcp.liftwithstack.com/mcp`, version 1.0.0.
- **Auth: none.** It stores nothing: no account, database or model calls.
- **Two read-only tools.** Both have `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true` and `openWorldHint: false`:
  - **`search_exercises`** ("Search Stack exercises"). Searches Stack's library, with one batched `queries` call per plan. It can filter by muscle group and equipment, find replacements (`similarTo`), and returns ids.
  - **`show_routine`** ("Show routine in Stack"). Renders the card. It takes a `name` and `days[]` (≤ 7 workouts of ≤ 12 exercises), each exercise with `exercise` id, `sets` (1–10), `reps` ("8-12") or `seconds`, `restSeconds` and `supersetWithNext`.
    - Defaults: 3 × 8–12 reps, 90 s rest.
    - Anything Stack can't keep (RPE, tempo, weights, notes, per-set reps) is reported as not saved.
- **Server instructions** (extract): "Ask only what you need (goal, days a week, minutes per session, equipment, experience)… Nothing is saved until the person taps Build my routine and adds it in the Stack app."

### 3.2 The card ChatGPT shows

Source: `integrations/chatgpt/widget/`. Top to bottom:
1. **Header:** routine name (18 px semibold), then "3 workouts · 36–37 min".
2. **Pill tabs:** one per workout with a muscle-colour dot, then **Week**. The selected tab is black and inverted.
3. **Workout panel:** "4 exercises · 36 min", then rows. Each row has:
   - a 44 px dark art tile;
   - the exercise name, with an amber **A/B** tag for supersets (pairs are joined by an amber line);
   - an equipment and muscles line, e.g. "Dumbbell · Quads, Glutes";
   - mono "3 × 8–12" or "3 × 30–45 s" on the right.
   - **Rest is not shown on the card**, even though the listing says it is.
4. **Tapping a row** opens an inline editor:
   - Sets − / +
   - Reps chips 5 · 6–8 · 8–12 · 10–15 · 15–20 (or Seconds 20–30 · 30–45 · 45–60)
   - "Replace with" (up to 4 alternatives)
   - "Remove from {day}"
   - ChatGPT is told, e.g., "On Stack's card the person set X in Day to 4 sets."
5. **Unknown exercise:** "Not in Stack's library" / "Which exercise is this?" with the closest matches. Build stays off until one is chosen: "Choose 1 exercise to build this routine."
6. **Week tab:** each workout's count and minutes, plus "Sets per week" bars for Chest, Back, Shoulders, Arms, Legs, Core.
7. **Footer:**
   - Full-width orange (`#FF7A3D`) **"Build my routine"** ("Updating…" while an edit is pending).
   - Caption "Opens in the Stack app".

**Style:** ChatGPT's own fonts and surfaces. Stack orange appears only on the button. Muscle colours: chest `#d9480f`, back `#2f6feb`, shoulders `#7e4fd6`, arms `#0e8f86`, legs `#5b8a0b`, core `#d6336c`.

**Errors:**
- "Stack couldn't show this routine."
- "Couldn't update the routine. Try again."
- "Couldn't open Stack. Try again."

### 3.3 What tapping "Build my routine" does

1. The card opens `https://liftwithstack.com/r/<base64url JSON>`. The routine travels **inside the link**, using protocol V2 with sets/reps/rest/supersets, e.g. `{"type":"stack.split","v":2,"name":…,"workouts":[{"name":…,"exercises":[…],"targets":[[3,8,12,75],…]}]}`. Nothing is stored on a server.
2. **iPhone with Stack:** a Universal Link opens the import preview.
   - It shows "SHARED ROUTINE", the name, "3 workouts · 12 exercises", the workouts with "3 × 8–12", then "Add to My Routines".
   - Then "Added to My Routines" with "Use this routine" / "View routine" / "Save for later".
   - Opening the same link again shows "Already in My Routines".
   - This native support is **already in Build 22**.
3. **No app:** the web page lists the routine with "Open in Stack" and today "Request beta access".

### 3.4 Example conversation

This is based on review case P2. The exercise names and ids are real catalogue entries, and the card values come from the real normaliser.

> **User:** I only have dumbbells and a bench at home. Make me a 3-day full-body routine in Stack.
>
> *ChatGPT calls* `search_exercises` with `{"equipment":["dumbbells","bench"],"queries":["goblet squat","dumbbell bench press","one arm dumbbell row","dumbbell romanian deadlift","dumbbell shoulder press","bulgarian split squat","incline dumbbell press","dumbbell curl","lateral raise","plank"]}`
>
> *then* `show_routine` with `{"name":"Home Full Body 3-Day","equipment":["dumbbells","bench"],"days":[{"name":"Full Body A","exercises":[{"exercise":"goblet-squat","sets":3,"reps":"8-12","restSeconds":75},{"exercise":"dumbbell-bench-press","sets":3,"reps":"8-12","restSeconds":75},{"exercise":"single-arm-dumbbell-row","sets":3,"reps":"8-12","restSeconds":75},{"exercise":"plank","sets":3,"seconds":"30-45","restSeconds":75}]}, {"name":"Full Body B",…}, {"name":"Full Body C",…}]}`
>
> **ChatGPT:** Here's a 3-day full-body plan using just dumbbells and a bench: three sets of 8–12 for each lift with 75 seconds' rest, about 36 minutes a session. Tap any exercise to change sets or swap it, or tell me what to change. When you're happy, tap Build my routine.

The ChatGPT reply wording is illustrative. The tool tells ChatGPT not to paste links: "Don't paste links; the card has the button."

**The card:**
```
Home Full Body 3-Day
3 workouts · 36–37 min
(● Full Body A) (● Full Body B) (● Full Body C) (Week)
4 exercises · 36 min
[art] Goblet Squat              Dumbbell · Quads, Glutes   3 × 8–12
[art] Dumbbell Bench Press      Dumbbell · Chest           3 × 8–12
[art] Single-Arm Dumbbell Row   Dumbbell · Lats            3 × 8–12
[art] Plank                     Bodyweight · Abs           3 × 30–45 s
[        Build my routine        ]
        Opens in the Stack app
```

- **Full Body B:** Dumbbell Romanian Deadlift, Seated Dumbbell Shoulder Press, Bulgarian Split Squat, Dumbbell Curl (~37 min).
- **Full Body C:** Incline Dumbbell Press, Goblet Squat, Single-Arm Dumbbell Row, Dumbbell Lateral Raise (~37 min).
- **Week tab, sets per week:** Chest 6, Back 6, Shoulders 9, Arms 11, Legs 19, Core 5.

**Tap Build my routine** → Stack opens "SHARED ROUTINE · Home Full Body 3-Day · 3 workouts · 12 exercises" → **Add to My Routines** → "Added to My Routines" → "Use this routine".

### 3.5 Submission status (10 Dec)

**Done:**
- Service deployed on Railway at mcp.liftwithstack.com. `/health` returns `{"ok":true,"version":"1.0.0"}`.
- All 8 review cases pass at tool level against the live URL. Five should trigger the plugin: P1 4-day/45 min, P2 dumbbells 3-day, P3 replacement for barbell rows, P4 RPE/superset, P5 unknown "Zercher carry". Three should not: N1 food, N2 workout history, N3 knee pain.
- Legal pages (privacy/terms/support) mentioning Stack in ChatGPT are live on liftwithstack.com.
- Package `stack-plugin-1.0.0.zip` is built.

**Not done:**
- Nothing is submitted to OpenAI.
- `feature/chatgpt-submission` is unpushed; PRs #72/#73 are open drafts, although their app-side code is already on main.

**Blockers:**
1. Stack isn't on the App Store yet.
2. The review cases must be run inside ChatGPT (web and iOS), and a demo recorded.
3. OpenAI individual verification.
4. The domain challenge token `STACK_OPENAI_APPS_CHALLENGE` must be set.
5. Open naming decision: "Stack" vs "Stack Workout Routines".

**Website wording:** present it as "coming soon / in review prep", not "available in ChatGPT".

---

## Reference images

Saved in `work/refs/routines/` (git-ignored). Each filename ends with its source.

| File | Shows | Source and caveats |
|---|---|---|
| `01-routines-mine-empty-four-ways-to-start__beta22-qa-2026-12-09.png` | Routines → empty Mine with "Your training, your way." and the 4 cards | Build 22 line QA (`Claude outputs/beta-22/after`). This build had the 2-tab "My Routines / Explore" variant. |
| `02-routines-stackers-tab-empty__beta22-qa-2026-12-09.png` | Mine/Explore/Stackers, "Workouts from friends." | Build 22 line QA |
| `03-routines-explore-tab-curated-workouts__0e16dea-2026-11-24.png` | Explore: "Find your next workout.", Press & Fly, Machines & Cables | Stackers preview 0e16dea |
| `04-plan-q1-experience__plan2-dev-2026-11-10.png` | Q1 "How familiar are you with the gym?" | Plan 2.0 dev, 10 Nov (≈64686c7e era) |
| `05-plan-q3-equipment-not-sure__plan2-dev-2026-11-10.png` | Q3 "What's in your gym?" with "I'm not sure" chosen | same. The read line still shows minutes (since removed). |
| `06-plan-q4-focus__plan2-dev-2026-11-10.png` | Q4 focus grid | same. The RECOMMENDED badge on Balanced was added later. |
| `07-plan-optional-anything-else__plan2-dev-2026-11-10.png` | "Anything else?" → Build my plan | same |
| `08-plan-result-your-training-plan-is-ready__plan2-dev-2026-11-10.png` | Result screen with hero card + other options | same. The plan name "One area a day" is now "Bro split". |
| `09-plan-preview-week-body-map__plan2-dev-2026-11-10.png` | Preview: Week chips + muscle-coloured body map, Customize / Save my routine | same |
| `10-plan-preview-workout-exercises-sets-reps__plan2-dev-2026-11-10.png` | Workout A card: numbered exercises with "3 × 8–12 reps" | same |
| `11-paste-my-routine__docs-qa-5435bc1f.png` | Paste screen with typed routine | repo `docs/qa/paste-routine-keyboard` (Oct). The copy matches today's; the title is scrolled off. |
| `12-settings-manage-data-import-hevy__beta-consolidation-2026-12-03.png` | Settings → Manage data → Import workout history · Hevy | Beta consolidation, 3 Dec (iPhone SE) |
| `13-hevy-import-guide-ipad__beta-consolidation-4b00-2026-12-04.png` | "Import your workout history" 8-step guide + Choose Hevy CSV file | 4 Dec, wide/iPad layout |
| `14-chatgpt-card-first-turn-upper-lower__chatgpt-prototype-2026-12-08.png` | ChatGPT conversation + Stack card (Upper Lower 4-Day) | Prototype using the real card and engine; ChatGPT's interface is drawn |
| `15-chatgpt-card-home-full-body-3-day__chatgpt-prototype-2026-12-08.png` | Card after "dumbbells and a bench" + "three-day" edits | same |
| `16-chatgpt-card-build-my-routine-button__chatgpt-prototype-2026-12-08.png` | Card tabs + rows + orange Build my routine | Prototype design-option panel (compact; no header or caption) |
| `17-smart-stacking-dev-screen-shadow-INTERNAL-ONLY__ec04252-2026-11-26.png` | Developer shadow-evaluation screen | **Internal only. Never show as a product feature.** |

Gaps: there are no current screenshots of the import-split preview ("SHARED ROUTINE / Add to My Routines"), the Plan "is saved" screen at current copy, the Hevy "Your history is here." landing, or the Q2 days screen without the time question. A Build 22 capture run would fill them.

## Not verified

- Live server values of `SOCIAL_ENABLED`, `STACKERS_ENABLED` and `STACK_APP_STORE_URL`.
- That every `/r/*` path on the site forwards to the share server.
- Any of this copy on a device. All of it was read from code.
- The Smart Stacking E1 test cases (B, E, F) were not re-run against E3. E3 keeps the same rules for them.
