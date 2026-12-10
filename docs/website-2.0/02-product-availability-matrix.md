# 02 · Product availability matrix

Audit date: 10 December 2026. Read-only audit of `satwikmekala/stackv3`; nothing was built, installed or run.
Rule for the website: advertise a feature only if this file says **yes**. "Only when confirmed" means the founder
must confirm a production server setting or a release decision first.

Evidence tags: **V** = verified in code at the stated ref (path given). **I** = inferred (from docs, timing or absence).

---

## 1. Source refs

| Ref | Commit | Date (IST) | What it is | Tag |
|---|---|---|---|---|
| **Build 22** (TestFlight, version 1.0.0, EAS build `17b96143`, profile `production`) | `39eacc76` | 9 Dec 2026, 18:13 | Merge of PR #81 "Beta fixes from the build 21 pass". EAS build started 18:14 IST (`beta-build-22-eas-start.txt` = 12:44:33Z), one minute after that merge; the `audit-b22` worktree is pinned to it. The EAS log does not print the commit. | I (strong) |
| **origin/main** | `2e4e93e3` | 9 Dec 2026, 22:28 | Build 22 plus PRs #83 and #84. `git diff 39eacc76 origin/main` touches only `ops/backup/*` (6 files). **App code is identical to Build 22.** | V |
| **1.0 release line** (PR #80, draft, "do not merge") | `baad5997` inspected (branch `claude/project-thread-u0elt6`; PR head had moved to `ccdda10a` by 10 Dec 00:55Z) | 10 Dec 2026 | Build 22 + billing/trial/paywall/membership, monthly recap, Circle "About a PR", photo reply, message reports, caption filter, Quick History changes. 249 files changed vs main. Not merged, no build cut from it. | V |

Other open work, none of it in any build: PR #82 notifications/Circle push (draft), PR #66 App Store fallback for shared links (draft), PR #72/#73 routine sharing V2 + Stack × ChatGPT (draft), `feature/wearable-integration`, `feat/mobility-plyometrics`, `feature/my-stack-widget` (the widget itself is already in Build 22, see below).

Build 22 production client flags (`eas.json` → `build.production.env`, V): `STACK_ENV=production`, `BUILD_SANDBOX=1`, `STACKED_PLAN_V2=1`, `STACKERS=1`, `CLOUD_ACCOUNTS=1`, `CLOUD_SYNC=1`, `CIRCLE=1`, `MOMENTS_CLOUD=1`. Not set in production: `SMART_STACKING_DEV`, `INTRO_SMART_STACKING_PREVIEW`, `DUO_CANVAS`, and (on the 1.0 line) `TRIAL`, `ACCESS_ENFORCEMENT`, `SUBSCRIPTIONS`, `PAYWALL`, `REVENUECAT_IOS_KEY`.

**Server flags** (`cloud/src/config.mjs:29,78-92`, V): `SOCIAL_ENABLED`, `MEDIA_ENABLED`, `CIRCLE_WEEK_ENABLED`, `CIRCLE_PAGE_ENABLED`, `CIRCLE_TALK_ENABLED`, `MOMENT_CAPTIONS_ENABLED`, `AVATARS_ENABLED`, `STACKERS_ENABLED`, and on the 1.0 line `BILLING_ENABLED`, `TRIALS_ENABLED`. Each is off unless set to `1`/`true`. **No file in the repo records the production values**, so every server-gated row below is "only when confirmed". When a flag is off the app hides the feature.

---

## 2. Matrix

Because origin/main's app code equals Build 22, the two columns only differ where noted. The fourth column records the 1.0 line.

| Feature | Build 22 (`39eacc76`) | origin/main (`2e4e93e3`) | 1.0 line (PR #80, draft) | Website may claim? | Evidence |
|---|---|---|---|---|---|
| Stack's plan (generated plan) | Shipped | Same | Same (unset flag also means on) | **Yes** | V. `EXPO_PUBLIC_STACKED_PLAN_V2=1`. Four questions: experience, days per week (2–6), equipment, focus; optional extras (split preference, restrictions, exercises to prefer/exclude). Rule-based on device, no AI (`features/stacked-plan/answers.ts:14,39-49`, `engine/*`). UI: "Get Stack’s plan", "Build my plan", "Stack’s plan". |
| Create your own routines (builder) | Shipped | Same | Same | **Yes** | V. "Create my routine" (`app/your-splits.tsx:76-82`), custom exercises (`app/custom-split/new-exercise.tsx`). |
| Routine Variations | Shipped | Same | Same | **Yes** | V. Up to 26 per routine; "Keep these changes?" (`store/routineVariations.ts:50`). |
| Curated / built-in workouts | Shipped | Same | Same | **Yes** | V. 8 curated workouts, 2 each in Chest & Triceps, Back & Biceps, Legs, Shoulders & Arms (`features/explore/catalog.ts:76-256`). |
| Explore | Shipped | Same | Same | **Yes** (as "8 curated workouts") | V. Tab "Explore" beside "My Routines"; heading "Find your next workout." (`features/explore/ExploreTab.tsx:71`). No community content in it. |
| Routine import: pasted text | Shipped | Same | Same | **Yes** | V. Text only, up to 10,000 characters (`routineImportProtocol.ts:22`). "Paste my routine" / "Paste your routine". AI (OpenRouter → `google/gemini-3.1-flash-lite`), needs AI consent and network. |
| Routine import: photo / screenshot / file / URL | Not found | Not found | Not found | **No** | V. Image picker is used only by Moments and the profile picture. |
| Hevy import: workout history (CSV) | Shipped | Same | Same | **Yes** | V. File picker "Choose Hevy CSV file"; history only (`hevyCsv/parser.ts:174` returns `routines: []`). Limits 10 MB / 5,000 workouts / 50,000 sets. Entry: "Bring your workouts over", Settings → "Import workout history · Hevy". |
| Hevy import: routines / Hevy Pro API key | Not found (retired) | Same | Same | **No** | V. Commit `e336a71e` "Hevy import: retire the API-key import". Only leftover error strings remain. |
| Stackers | Implemented, client on (`EXPO_PUBLIC_STACKERS=1`), server-gated | Same | Same; App Review notes assume it on | **Only when confirmed** | V client; server `STACKERS_ENABLED` not verifiable. **It is not public discovery**: it is workouts people in a Circle share with each other, third Routines tab "Stackers" (`features/stackers/config.ts:3`). Template only, no weights/notes. |
| Shared routine links | Shipped (V1 link: exercises) | Same | Same | **Yes** for "share a routine as a link"; **no** for "sets, reps, rest and supersets in the link" | V. `https://liftwithstack.com/r/<id>`; Universal Links `/r/*`, `/i/*`. V2 (sets/reps/rest/supersets) is PR #72, draft. Web landing shows "Get Stack" only when `STACK_APP_STORE_URL` is set on the server (not verifiable). |
| Stack for ChatGPT | In QA / unmerged branch | Same | Same | **No** | I (docs in `chatgpt-submission`): MCP app with 2 read-only tools, deployed at `mcp.liftwithstack.com`, **not submitted** to OpenAI as of 9 Dec (blockers: no App Store listing, cases not run in ChatGPT, account and domain verification). PRs #72/#73 draft. |
| Slide to start | Shipped | Same | Same | **Yes** | V. `components/home/SlideToStart.tsx:24`; release label "Time to stack up"; on Welcome "Let's go". |
| Start empty workout | Shipped | Same | Same | **Yes** | V. "Start empty workout" / "Build as you go" (`app/(tabs)/index.tsx:658-660`). |
| Exercise illustrations | Shipped | Same | Same | **Yes** | V. 190 bundled illustrated entries (`constants/exerciseInfo.ts`); 197 built-in exercises (`store/workoutDatabase.ts`). |
| Check form videos | Shipped | Same | Same | **Yes** ("demonstration videos for many exercises") | V. Button "Check form"; 181 entries / 174 unique YouTube videos, played in a WebView, needs network (`constants/exerciseVideos.ts`, `components/ExerciseFormVideo.tsx:21-25`). Not camera form checking. Do not say the videos are Stack's own. |
| Previous-workout values in the logger | Shipped | Same | Same | **Yes** | V. Weight and reps copied by set position from the last finished workout with that exercise (`store/workoutProgression.ts:152-182`). One-time hint: "Filled in from last time. History shows how every set went." |
| Auto-fill next set | Shipped (on by default, Settings toggle) | Same | Same | **Yes** (describe literally) | V. See section 3. |
| Weight + rep wheels | Shipped | Same | Same | **Yes** | V. Native iOS wheels: weight to 0.1, max 999; reps to 99 (`modules/stack-workout-controls/ios/StackWorkoutControlsModule.swift:258-292`). +/− step configurable (kg 0.5–5, lb 1–10). |
| Weight units | Shipped | Same | Same | **Yes** | V. kg and lb; global default plus a per-exercise toggle while logging (`components/ActiveSetCard.tsx:465`). |
| Rep-range targets | Shipped (routine/curated workouts only) | Same | Same | Yes, modestly | V. Range like "8–12" beside Reps (`store/sessionTargets.ts:38-48`). |
| Supersets | Shipped | Same | Same | **Yes** (pairs) | V. Two exercises alternating sets, in the builder and mid-workout (`store/exerciseGroups.ts:9-11`, `components/SupersetSheet.tsx:74-75`). No giant sets/circuits. |
| Exercise history (mid-workout) | Shipped | Same | Same (+ notes pencil in PR #86, draft) | **Yes** | V. "History" sheet, last 5 workouts, records in gold, per-exercise Notes, "Edit" for past workouts (`components/ExerciseHistory.tsx`). |
| Personal records + gold accents | Shipped | Same | Same | **Yes** | V. PR = best set by weight then reps; "Single PR"; Progress also shows Heaviest set, Rep record, Best estimate (Epley e1RM), Most reps, Longest hold. Gold `#FFDE4D` (`constants/theme.ts`, `semanticColors.record`). |
| Rest timer (countdown) | **Not found** | Same | Same | **No** | V. `components/RestTimer.tsx` is not imported anywhere. The only rest display is a "RESTING m:ss" count-up after an exercise's sets are done (`components/RestElapsed.tsx`). No configurable rest, no rest notification. |
| Lock Screen Live Activity / Dynamic Island | Shipped (on by default) | Same | Same | **Yes** | V. Shows exercise, "SET n/total", weight and reps with −/+ and Done, which logs the set (`components/live-activity/WorkoutLiveActivityLayout.tsx`, `store/appPreferences.ts:7`). Not shown for untracked workouts. |
| **Smart Stacking** | Implemented behind a flag (off in production; dev-only shadow mode) | Same | Same | **No** | V. See section 3. |
| The Stack (3D blocks, drop, week fusion) | Shipped | Same | Same | **Yes** | V. `features/build/*`. Block colour = the workout's muscle group(s), mixed regions when two or more groups (`model.ts`). Block thickness = one of four heights by how many exercises improved on last time (0, 1, 2, 3+) (`evidence.ts:206`, `HEIGHTS = [1, 1.15, 1.3, 1.45]`). A PR adds a gold seam. When the week ends its blocks combine into a layer. App copy: "More improved exercises make a thicker block. An earned personal record (PR) adds a line of gold." |
| Weekly progress / weekly goal | Shipped | Same | Same | **Yes** | V. "Weekly goal" counts training days (`features/settings/useSettings.ts`); "This week" on Progress. |
| Weekly recap (week close) | Shipped | Same | Same | **Yes** | V. Week-close sequence on My Stack: "One week. One layer.", blocks, weight moved, PRs (`features/build/fusionCopy.ts:7-60`). |
| Monthly recap | Not found | Not found | Implemented (no flag) | **Only when confirmed** (ships only if PR #80 ships) | V on 1.0 line: month cards in Workout Calendar → `/month-recap`, shareable (`features/month-recap/model.ts`). |
| Home Screen widget | Shipped | Same | Same | **Yes** (small size only) | V. `expo-widgets`, `systemSmall` only, "Watch your Stack grow with every workout this week." (`app.json:79-89`); target `ios/ExpoWidgetsTarget`. Shows this week's blocks. |
| Training history / calendar | Shipped | Same | Same | **Yes** | V. `app/workout-calendar.tsx`, `app/history-day.tsx`, `app/edit-workout.tsx`. |
| Body Map (3D) | Shipped | Same | Same | **Yes** | V. `app/body-map.tsx`; reachable mid-workout (`app/workout.tsx:606-612`). |
| "Your Strength" coverage | Shipped | Same | Same | **Yes** | V. Eyebrow "YOUR STRENGTH"; "This week" / "Last 4 weeks"; full colour = main muscle, lighter = assisted (`features/progress/copy.ts:16-37`). |
| Lift progress charts (Progress V2) | Shipped | Same | Same (PR #76 refinements are draft, not in) | **Yes** | V. "Your lifts"; per-lift trend (Improving / Holding steady / Declining), estimated one-rep max, heaviest set at N reps, weight moved per workout. |
| Highlights | Shipped; AI wording on unless disabled, needs AI consent | Same | Same | **Yes** ("Highlights"); mention AI only with the consent caveat | V. `features/progress/highlights/config.ts:6-10`. Non-AI version always shown; "Highlights, written with AI" after consent (DeepSeek via OpenRouter). |
| Workout summary | Shipped | Same | Same | **Yes** | V. `app/workout-summary.tsx`: "Workout summary", "MOVED", "EXERCISES COMPLETED", "N PRs this workout", "How it felt". |
| Share cards | Shipped | Same | Same (+ month recap cards) | **Yes** | V. Styles Simple, Dots, Edge, Spotlight, Body Map; Solid / Transparent (`components/share-cards/*`). |
| Unlog a set, Change exercise, add mid-workout | Shipped | Same | Same | Yes | V. `app/workout.tsx:1639`, `components/SwapExerciseSheet.tsx`. |
| Untracked workout (no logging) | Shipped | Same | Same | Yes, modestly | V. "Start empty workout without logging sets". |
| Circle (private, invite-based) | Client on (`EXPO_PUBLIC_CIRCLE=1`), server-gated | Same | Same | **Only when confirmed** (`SOCIAL_ENABLED` in production). The build-19 runbook only works with it on (I). | V. Friend-to-friend, no public profile. Join by invite link `liftwithstack.com/i/<code>` (7 days, 25 uses), QR "Stack code", or exact handle. **Limit 150 people** ("A circle can hold 150 people.", `features/circle/circleController.ts:892`; SQL `stack_social.sql:388,614`). One Circle per person (I: it is a set of one-to-one friendships). Requires sign-in. |
| Friends' Stacks | Same gate as Circle | Same | Same | Only when confirmed | V. Default shared: "Your Stack" + "This week". Optional: "Full Stack", "Automatically share workouts", "Weights and reps" (all default off). Per-workout "Share to Circle" / "Make Workout Private". "Pause sharing". Notes never shared (`features/circle/visibility.ts:15-17`). |
| This Week (Circle) | Server-gated `CIRCLE_WEEK_ENABLED` | Same | Same | Only when confirmed | V. `cloud/src/app.mjs:843`. |
| Cheers | Same gate as Circle | Same | Same | Only when confirmed | V. Bolt icon; "Cheer on {name}", "Cheered on by …" (`features/circle/bolts.ts:35`). Names, never counts. |
| Nudges (preset) | Same gate as Circle | Same | Same | Only when confirmed | V. Groups "Appreciate" and "Encourage", 5 pinned favourites, deleted after 2 days (`features/circle/nudges.ts`). |
| Nudges in your own words | Same gate as Circle (no separate flag) | Same | Same | Only when confirmed | V. 80 characters, 10 a day per person, text-filtered (`20261202090000_stack_circle_custom_nudges.sql`). |
| Circle messages / replies ("Conversation", "For you") | Implemented, server-gated `CIRCLE_TALK_ENABLED` | Same | Same + "About a PR", reply on a photo, "Report message", caption filter | **Only when confirmed**; safest to wait for the 1.0 line (message reporting exists only there) | V. 280 characters, kept 30 days (`20261202120000_stack_circle_talk.sql`). Website README says these are off. |
| Shared workouts in Circle | Same gate as Circle | Same | Same | Only when confirmed | V. Per-workout choice; weights and reps only if that setting is on. |
| Shared routines / gym playlist on "Your page" | Implemented, server-gated `CIRCLE_PAGE_ENABLED`; shown as "Coming later" when off | Same | Same | **No** until confirmed | V. `features/circle/visibility.ts` (`notSharedYet`). |
| Moments (workout photos, on device) | Shipped | Same | Same | **Yes** (photos stay on the iPhone by default) | V. Up to 12 photos per workout; lock per photo. |
| Moments backup + sharing to Circle | Client on (`MOMENTS_CLOUD=1`), server-gated `MEDIA_ENABLED` | Same | Same | Only when confirmed | V. Friends only; only unlocked photos, from workouts you shared, **during your current week**; private bucket. Copy: "Unlocked photos from this week are shared with your circle. Lock one to keep it private." |
| Moment captions | Server-gated `MOMENT_CAPTIONS_ENABLED` | Same | Same + text filter | Only when confirmed | V. `cloud/src/app.mjs:928`. |
| Profile pictures | Server-gated `AVATARS_ENABLED` | Same | Same | Only when confirmed | V. `features/circle/avatars.ts`; initial shown otherwise. |
| Report / block in Circle | Shipped (people, pages, workouts, photos, Stackers) | Same | + messages and nudges | Yes, once Circle is confirmed | V. `features/circle/privacyModel.ts:86-90`. |
| Circle push notifications | Not found | Not found | Not found (PR #82 draft) | **No** | V. |
| Mobility & Plyometrics | Not found | Not found | Not found | **No** | V. No matches in app code; lives on `feat/mobility-plyometrics` only. |
| Apple Watch | Not found | Not found | Not found | **No** | V. `feature/wearable-integration` only. |
| Garmin | Not found | Not found | Not found | **No** | V. Same branch (lab). |
| Apple Health | Not found | Not found | Not found | **No** | V. |
| iPhone Duo layout | Future / prototype (dev canvas forced off in production) | Same | Same | **No** | V. `features/adaptive/dev/DuoCanvas.tsx:18`. |
| Sign-in | Shipped: Apple and Google; no email | Same | Same | **Yes** | V. `features/account/cloudApi.ts:4`. No account needed to log. |
| Cloud Sync | Shipped, opt-in | Same | Same (+ durability fixes) | **Yes** | V. "nothing uploads until you do" (`features/sync/copy.ts:38`). |
| Data export | Shipped | Same | Same | **Yes** | V. Settings → Manage data: "Export workout history" (CSV), "Export backup" / "Restore backup" (JSON), "Delete all data". |
| Delete account | Shipped | Same | Same (+ subscription note) | **Yes** | V. Account → "Delete account"; usually within an hour, always within 7 days. |
| AI consent | Shipped | Same | Same | **Yes** | V. One consent covers Paste my routine and Highlights (`features/aiConsent/copy.ts`); server requires it by default. Withdraw at Settings → Manage data → AI features. |
| Offline logging | Shipped | Same | Same | **Yes** | V. Local SQLite; "Signed out. Your workouts stay on this iPhone." Paste import, Check form videos, Circle and sync need network. |
| 14-day trial + subscription | **Not found** | **Not found** | Implemented behind flags, off in the production profile | **Only when confirmed** | V. See section 4. |

---

## 3. Smart Stacking and what the logger really does

**Smart Stacking is not user-visible in Build 22, origin/main or the 1.0 line.** V.
- The engine only runs when `__DEV__` or (`EXPO_PUBLIC_SMART_STACKING_DEV=1` and `STACK_ENV=staging`) (`features/smart-stacking/runtime.ts:17,55,74`). Even then it computes in shadow mode and shows nothing (`shadow.ts`, `report.ts:254`). `app/dev-smart-stacking.tsx:34` redirects in production.
- `getSetProgressionSuggestion` (`store/workoutProgression.ts:247`) is not imported by any UI file. No weight or rep increase is ever suggested.
- The production intro does not use the name: it says "FILLED IN FROM LAST TIME" / "Know what to lift next." (`features/onboarding/intro/script.ts:33-36`).
- Stale in-app copy to ignore: Settings → Help says "Tap a “Try” suggestion to choose an increase." (`features/settings/useSettings.ts:258`). No such control exists.

**What actually happens (safe to describe on the website):**
1. When an exercise opens, each set starts with the weight and reps of the same set in your last finished workout with that exercise. Extra sets copy last time's final set. With no history: the routine's values, or blank.
2. "Auto-fill next set" (on by default): logging a set copies its weight and reps to the **next** set, if that set is still untouched or carried over. So if you log set 1 heavier than it was filled in, set 2 takes the new weight, and so on as each set is logged (`store/workoutSetActions.ts:89-134`). Timed sets copy the duration. Turning the setting off leaves later sets as they were.
3. A "+N%" label compares the current set with the previous logged set. Rep-range targets (for example "8–12") appear for routine and curated workouts only.

Nothing here chooses an increase for the user. Do not write "Stack tells you what to lift" or "adapts your next sets".

---

## 4. Commercial model as implemented

| Fact | Value | Tag |
|---|---|---|
| In Build 22 / origin/main | **No billing code at all** (no `features/access`, `subscriptions`, `paywall`, `membership`; no `react-native-purchases`). The beta is free. | V |
| On the 1.0 line, production profile | All five client flags unset in `build.production.env`; `scripts/release/config-checks.mjs:54,170` refuses them outside the internal `billing-qa` profile. **Billing is not enabled in any production build config today.** | V |
| Launch intent | App Review notes for 1.0 describe the trial and subscription as live (`docs/release/APP_REVIEW_1_0.md:30-34`), so 1.0 is intended to ship with billing on; the flag change has not been made. | I |
| Model | One complete product. No tiers, no "Pro" features (`docs/subscriptions.md:19-29`). | V (docs) |
| Trial | 14 days (`features/access/trial.ts:20`, `TRIAL_DAYS = 14`). App-managed, not an App Store free trial or introductory offer. Nothing is charged when it ends. | V |
| Trial start | The first qualifying workout: finished live in Stack and saved, with a logged set or an exercise marked done. Not install, onboarding, sign-in, import or a workout added after the fact (`trial.ts:6-11`). | V |
| After the trial | Exactly one thing closes: starting a new workout (`workout.start`, `workout.logPast`). History, Progress, My Stack, routines, Explore, Circle, export, delete, restore stay open (`features/access/policy.ts:12-17,53-66`). Hevy import still works for workouts dated before access ended. | V |
| Copy | "Your first 14 days are on us." / "Starting with your first completed workout. No automatic charges. After that, new workouts require a subscription." / "Trial ended" / "Your history, Progress and routines stay open. Logging new workouts needs a subscription." (`features/trial-communication/copy.ts:71-135`) | V |
| Paywall copy | "Let's keep building your Stack." / "Subscribe to keep logging new workouts." / "Your existing history stays yours." / "Renews automatically. Cancel anytime in App Store settings." / "Restore purchases" (`features/paywall/copy.ts`) | V |
| Plans | Monthly and annual, annual shown first and pre-selected (`features/paywall/pricing.ts:23-31`). **No lifetime option** in the production design (a lifetime product exists only in the QA Test Store). | V |
| Product IDs | Not in the repo. RevenueCat entitlement `stack` (`features/subscriptions/setup.ts:40`), offering `default`, packages `$rc_monthly`, `$rc_annual` (`docs/subscriptions.md:563-565`). | V / I |
| Prices | **Storefront-driven, not in app code.** Docs state intended India prices ₹129 a month and ₹999 a year (`docs/subscriptions.md:25`). QA Test Store uses US$9.99 / US$79.99. Do not publish a price until App Store Connect is final. | V (docs) |
| Subscribe early | Allowed any time from Settings → Subscription (decided 9 Dec, `docs/release/APP_REVIEW_TRIAL.md:33-37`). Buying and restoring work without a Stack account. | V (docs) |
| Manage | "Manage subscription" opens Apple's sheet. No RevenueCat Customer Center. Membership card in Settings → Subscription. | V |
| Not decided / not built | Founding or beta benefits, referrals, discounts, a permanent free logging tier. | V (docs) |

---

## 5. Design tokens to mirror

Source: `constants/theme.ts`, `constants/muscleColors.ts` at `39eacc76` (V). Use `redesignColors` / `redesignFonts`; the older `colors` object (cobalt `#4C6FFF`) is unused.

| Token | Hex | Use |
|---|---|---|
| `ink` | `#13110E` | Page background |
| `surface` | `#1D1915` | Cards |
| `raised` | `#2A231C` | Nested / pressed |
| `hi` | `#3D3228` | Highest surface, switch off-track |
| `border` | `#3A322A` | Rules |
| `bone` | `#F5F0E8` | Primary text |
| `ash` | `#A99F91` | Secondary text |
| `ashMuted` | `#958B7D` | Eyebrows, units, footnotes (AA on ink) |
| `ashDim` | `#6F6558` | Disabled, drawings only (below AA) |
| `accent` (Stack orange) | `#FF7A3D` | The accent |
| `record` (PR gold) | `#FFDE4D` | PRs, the gold seam; fill `rgba(255, 222, 77, 0.12)` |
| `supersetColor` | `#F2B544` | Superset line and label only |
| Completed set | mark `#74A3FF`, background `#4F8BFF26` | A logged set |
| `danger` / `dangerFill` | `#FF6961` / `#E5484D` | Destructive |
| `success` | `#82DB92` | Added / active |
| `segmentedBackdrop` | `#2B1D06` | Behind segmented controls |

Muscle-group colours (`splitColors`; palette names from `MUSCLE_COLOR_PALETTE`). Users can reassign a palette colour to a group.

| Group | Name | Hex |
|---|---|---|
| Chest | Orange | `#FF7A3D` |
| Back | Blue | `#4F8BFF` |
| Shoulders | Purple | `#A76FF2` |
| Arms | Teal | `#28C8BD` |
| Legs | Lime | `#B5E53F` |
| Core | Pink | `#FF5682` (logger accent for core is `#55C96B`) |

Fonts (`redesignFonts`): display **Bricolage Grotesque** 700; UI **Hanken Grotesk** 400 / 500 / 600 / 700 and 400 italic; numbers and eyebrows **JetBrains Mono** 400 / 700.
Type sizes (pt): 10, 11, 12, 13, 14, 15, 16, 17, 20, 24, 28, 34. Radii: bar 2, tag 6, tile 14, control 18, card 22, sheet 28, pill 999. Primary button min height 56.

---

## 6. In-app terminology

All V at `39eacc76` unless marked.

- **Tabs:** Train · Progress · My Stack · Circle (`app/(tabs)/_layout.tsx`). The Circle tab is hidden when `EXPO_PUBLIC_CIRCLE` is off.
- **The object is "My Stack" in the app** (208 uses) and on the widget; "Your Stack" appears only where Stack speaks to you about sharing (26 uses, for example the sharing row "Your Stack").
- **Train:** "Slide to start" (release: "Time to stack up"), "Get Stack’s plan", "My Routines", "Preview your weekly workouts", "Start empty workout", "Build as you go".
- **Routines:** tabs "My Routines" · "Explore" (· "Stackers" when on); "Build my plan", "Create my routine", "Paste my routine"; "Find your next workout."; "Variation A…".
- **Logger:** "Log", "Skip", "Unlog", "Change", "History", "Check form", "Superset", "Add set", "Add exercise", "RESTING", "PR", "SINGLE PR", "Auto-fill next set", "Weight unit", "Weight adjustments".
- **My Stack:** kicker "MY STACK"; "N blocks this week", "N layers built", "This week is open", "Last week became a layer."; intro: "Every workout stacks up.", "Progress shows.", "Every week becomes a layer.", "Built one set at a time."; week close "One week. One layer."
- **Progress:** "YOUR STRENGTH" ("This week" / "Last 4 weeks", "Show all muscles", "How the body map works"), "HIGHLIGHTS", "YOUR LIFTS" / "Your lifts", "Personal records", "LAST TIME", "Estimated one-rep max", trend words "Improving", "Holding steady", "Declining", "Weekly goal".
- **Summary:** "Workout summary", "MOVED", "EXERCISES COMPLETED", "How it felt", "Share", "Share with my Circle", "Share link", "View progress", "Done".
- **Circle:** "My circle", "This Week", "For you", "Activity", "Conversation", "Add friends", "Invite", "Your Stack code", "Scan a Stack code", "Sharing settings", "Pause sharing", "My nudges" ("Appreciate", "Encourage"), "Your page", "Cheer on {name}", "Join {name}'s circle?", "Share to Circle", "Make Workout Private".
- **Settings:** "Manage data", "Export workout history", "Export backup", "Restore backup", "Delete all data", "AI features", "Import workout history · Hevy", "Delete account".
- **1.0 line only:** "Subscription", "Choose a plan", "Restore purchases", "Manage subscription", "14 days, on us.", "Trial ended".

---

## 7. Website claims that are outdated or inaccurate

Paths are relative to `liftwithstack-website-2.0/`.

| Where | Claim | Problem |
|---|---|---|
| `lib/facts.ts:130` | "Stack imports workout history from Hevy, and routines as well with Hevy Pro." | Wrong. API-key import was retired (`e336a71e`). CSV history only. |
| `lib/facts.ts:154` | "routines as well as history from Hevy Pro" | Same. |
| `lib/guides.ts:92` | "…and your routines too with Hevy Pro." | Same. |
| `lib/guides.ts:97-100` | "Two ways to import" (Hevy Pro API key; Hevy Free CSV) | Only the CSV path exists. |
| `lib/guides.ts:101-106` | "Importing with Hevy Pro" steps and the key note | Remove the whole section. |
| `lib/guides.ts:107` | "…and with Hevy Pro your routines." | Wrong. |
| `lib/guides.ts:117` | FAQ: "routines as well as history from Hevy Pro using your Hevy API key" | Wrong. |
| `lib/guides.ts:89` (title) | "import your workouts and routines" | Routines do not import. |
| `README.md:85-86` | "Hevy Free imports history; Hevy Pro imports history and routines." | Wrong. |
| `lib/facts.ts:10-11` | `FACTS_UPDATED = "2026-11-12"` | Stale by four weeks. |
| `lib/facts.ts:22,23,34,46,58,61,109-112,149` and `guides.ts:38,77,109` | "Your Stack" as the name of the object | The app calls it **My Stack** (tab, widget, 208 strings). `README.md:83` records this as a deliberate site choice; reconsider for 2.0 so the site matches the app. |
| `lib/guides.ts:73` | "Nudges have no replies." | Not true once Circle messages are on: nudges sit in the conversation and can be answered (`CIRCLE_TALK_ENABLED`). Also omits cheers and own-words nudges. Confirm the flag, then rewrite. |
| `lib/facts.ts:124`, `lib/guides.ts:79` | "Sharing workout photos with a circle is still rolling out." | The production build has `MOMENTS_CLOUD=1` and `CIRCLE=1`; whether it is live depends on `MEDIA_ENABLED`. Confirm and either drop the note or keep it. |
| `README.md:45` | "Private Circle and photo sharing are behind build flags… check they ship to beta testers" | Both client flags are on in the production profile of Build 22. The open question is now the server flags. |
| `README.md:44` | Circle routines and playlist "Coming later" | Still correct while `CIRCLE_PAGE_ENABLED` is off; confirm. |
| `lib/facts.ts:184,186`; `README.md:169` | Support and Terms pages describe "the free trial and subscription" | No billing exists in Build 22 or main, and it is off in production on the 1.0 line. Acceptable for legal pages only if 1.0 ships with billing; marketing pages must not mention a trial until confirmed. |
| `lib/facts.ts:8,218` | "Price is deliberately absent" / "Pricing has not been announced." | Still correct. Keep until prices are final in App Store Connect. |
| `lib/facts.ts:49,159`; `guides.ts:51,55,65,82,119`; `lib/site.ts:8` | "TestFlight beta. Not on the App Store" / `APP_STORE_URL = null` | Still correct today. All must change together at launch. |
| `lib/facts.ts:64,96,173`; `guides.ts:31,112` | Lock Screen / Dynamic Island logging | Correct (V). |
| `lib/facts.ts:61` | "Beat last time and it lands thicker; hit a PR and it carries a line of gold." | Correct (V). More exact: thickness follows how many exercises improved. |
| `lib/facts.ts:65,86`; `guides.ts:56` | "four questions" | Correct (V); there are optional extra questions. |
| `lib/facts.ts:153,172` | Check form "plays a short demonstration video for many exercises" | Correct in substance (181 of 197). The videos are YouTube embeds and need a connection; "short" is not verifiable. |
| `lib/facts.ts:151` | "best set or estimated one-rep max" | Correct (V). |
| `lib/guides.ts:74,83` | "By default, this week’s Stack." | Correct (V, `DEFAULT_SHARE`). |
| Missing from the site | Home Screen widget, supersets, share cards, weekly recap, Routine Variations, curated workouts, kg/lb per exercise, CSV/JSON export, 150-person circle limit | All shipped in Build 22 and safe to add. |

---

## 8. Open questions for the founder

1. **Which commit is the public 1.0?** Build 22 / main as it stands, or the PR #80 line (billing, monthly recap, message reports)? The matrix column to use depends on this.
2. **Production server flags.** What are the current production values of `SOCIAL_ENABLED`, `MEDIA_ENABLED`, `CIRCLE_WEEK_ENABLED`, `CIRCLE_PAGE_ENABLED`, `CIRCLE_TALK_ENABLED`, `MOMENT_CAPTIONS_ENABLED`, `AVATARS_ENABLED`, `STACKERS_ENABLED`, and what will they be at launch? Every Circle claim depends on the answer.
3. **Billing at launch.** Will 1.0 ship with the 14-day trial and subscription on? If so, confirm final prices and storefronts (docs say ₹129 / ₹999 for India), and whether the site may state a price.
4. **Beta testers.** Any founding or beta benefit? Docs say undecided.
5. **Smart Stacking.** Confirm it stays off the site entirely for 1.0. Should the stale "Try suggestion" help line in Settings be removed?
6. **"My Stack" or "Your Stack"** on the website?
7. **Stackers wording.** It is sharing workouts within your Circle, not discovering strangers' routines. Confirm the site should describe it that way, or leave it out.
8. **Check form.** The videos are third-party YouTube embeds. Is "demonstration videos" the wording you want, and should the site say they need a connection?
9. **Stack for ChatGPT.** Not submitted as of 9 Dec. Leave it off the site until OpenAI approves it?
10. **Rest timer.** There is no countdown rest timer. Confirm nothing on the new site should imply one.
11. **App Store URL.** `APP_STORE_URL` (site) and `STACK_APP_STORE_URL` (share landing) are both unset; who flips them and when?
12. **Hevy guide.** Rewrite `/guides/switch-from-hevy` for CSV history only, or keep the page offline until rewritten?
