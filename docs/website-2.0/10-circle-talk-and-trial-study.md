# 10 · Circle talk scenario + trial study

Researched 10 Dec 2026, read-only. Extends `06-circle-inventory.md` (do not repeat what is there). All strings and measures copied from source at **`origin/main` = `cd670d24` "Stack 1.0 release (PR #80)"**, which is now the latest release line.

## 0. Release lines (update to 06 §0)

| Ref | What it is |
|---|---|
| `39eacc76` | Build 22 (merge of #81 into main) |
| **`cd670d24` = origin/main** | **1.0 release line merged into main** (PR #80 merged 9 Dec). Contains PR #85 head `29ef0bfb` (About a PR, PR card, reply to a photo in place), message reporting `5f87e41e`, #87 `cf8800de`, trial clock fix `1b009fb2`. 06's "main = 2e4e93e3" is stale. |
| PR #85 | Still shows OPEN/draft on GitHub, but its head is an ancestor of main: the code ships with the 1.0 line. |
| `claude/project-thread-gww4so` | Billing audit docs only (`audit/billing-model/`), no app change |
| PR #82 | Circle push notifications, draft, not in main |

No app build number has been cut from `cd670d24` that I could find; Build 22 is the last known binary. Since Build 22, Circle changed in 11 files (TalkScreen +190/−?, PhotoReply new, MiniStack, sharedWorkout, socialApi, talk.ts).

**Server caveat for About a PR:** it needs migration `20261203180000` and the **1.0 API deploy** (commit `754abb05`: "keep the eleven-argument send so the deployed API keeps working until the 1.0 API deploys"). Whether production runs the 1.0 API was not verified here.

## 1. Availability

| Feature | Build 22 | main `cd670d24` (1.0) | Client flag (default) | Server flag (default) |
|---|---|---|---|---|
| Cheers (bolt) on workout cards, CardLight | yes | yes | `EXPO_PUBLIC_CIRCLE=1` + accounts (off by default; production profile sets it) | `SOCIAL_ENABLED` (off) |
| Conversations (Talk), reply mark, For you | yes | yes | Circle flag; app hides talk unless the API answers (`useTalkOn`: `talkAvailable`) | `SOCIAL_ENABLED` + `CIRCLE_TALK_ENABLED` (off) |
| About a PR (PR chips, PR card) | no | yes | none extra | talk flags + migration `20261203180000` + 1.0 API |
| Report a message | no | yes | none | talk flags |
| Workout sharing to a friend (Stackers, "Send to a Stacker") | yes | yes | `EXPO_PUBLIC_STACKERS=1` on top of Circle (off by default; production sets it) | `SOCIAL_ENABLED` + `STACKERS_ENABLED` (off) |
| Shared workout shown inside the conversation | yes | yes | Stackers + talk | both |

`eas.json` production and staging on main: `EXPO_PUBLIC_STACKERS=1, EXPO_PUBLIC_CLOUD_ACCOUNTS=1, EXPO_PUBLIC_CIRCLE=1, EXPO_PUBLIC_MOMENTS_CLOUD=1`. 06 records a 10 Dec probe where all social routes answered 401 (on) in production.

## 2. The scenario, screen by screen

Tokens used below (theme.ts / circleTheme.ts): ink `#13110E`, surface `#1D1915`, raised `#2A231C`, hi `#3D3228`, bone `#F5F0E8`, ash `#A99F91`, ashMuted `#958B7D`, ashDim `#6F6558`, border `#3A322A`, accent `#FF7A3D`, gold `#FFDE4D`, recordFill `rgba(255,222,77,0.12)`, card `rgba(42,35,28,0.42)` + hairline `rgba(245,240,232,0.06)`, float `rgba(42,35,28,0.72)`, success `#82DB92`. Fonts: display Bricolage Grotesque 700; UI Hanken Grotesk 400/500/600/700; mono JetBrains Mono 400/700. Circle spacing 2/4/8/12/16/24/32, gutter 24, card radius 22. Icons are lucide.

### Step 1 · This Week with Ani's Legs card (ThisWeek.tsx)
- Day heading above cards: "Today" (13/18 semibold ash, padding top 16, bottom 8).
- Card: padding 16, gap 8, radius 22 (continuous), fill `card`, hairline `cardEdge`; pressed fill `float`. List side padding 16, cards 12 apart.
- Row 1: avatar 24 + "Ani" (14/18 semibold bone) · right "Today · Wed, 9 Dec" (13/18 ash; format `Today · ${weekday short}, ${d} ${mon}` en-GB) + `ChevronRight` 17 ashDim.
- Row 2: "Legs" (display 26/30, tracking −0.6, max 2 lines) + muscles line only when several groups (14/19 medium ash). The workout's block on the right, 96 wide (aspect 0.62), legs colour `#B5E53F`, gold seam when it has a PR.
- Footer left: "6 exercises" (14/19 medium ash) + PR chip: `Trophy` 12 (stroke 2.4, gold) + "1 PR" (13 semibold gold), height ≥24, radius 12, padding x 10, fill recordFill.
- PR line, no heading: **"Barbell Squat"** (15/20 semibold bone) + **" — 85 kg × 5"** (regular weight, tabular numerals; NBSPs keep "85 kg × 5" together). With more records: "+1 more PR" (13/18 medium ash).
- Footer right, level with the last line: reply mark (`Undo2` 20 bone in a 34 circle, label "Reply to Ani", hint "Only the two of you see it") then the bolt (36 disc, 22 glyph, 44 touch).

### Step 2 · Cheer (BoltButton.tsx, CardLight.tsx, Bolt.tsx)
Visual + haptic, no counter, no caption text anywhere on the card:
- **Bolt:** starts as an outline (stroke bone 1.6 on a 36 disc, fill `float`, hairline `rgba(245,240,232,0.16)`). Tap: orange **fills from the bottom up**, 420 ms ease-out cubic. At 340 ms an orange glow disc blooms (opacity to 0.55, scale to 1.55) over 110 ms, then fades over 380 ms ease-out quad. The bolt **pops** to scale 1.14 (110 ms) and springs back (damping 13, stiffness 260); shadow orange, radius 10, opacity 0.15 rising to 0.65. Ends with outline orange, disc border `rgba(255,122,61,0.5)`, fill stays.
- **Haptic:** success notification on cheer; selection tick on un-cheer.
- **Un-cheer:** fill drains over 180 ms ease-in cubic; no light.
- **CardLight (card on cheer only):** card edge lights a 1.5 pt orange border (opacity up 130 ms ease-out cubic, down 380 ms ease-in-out quad); a sheen (60% of card width, gradient `rgba(255,122,61,0)` → `0.16` → `0`) sweeps left to right over 460 ms ease-in-out cubic, clipped to the radius; the card's block glows warm with the same value. Nothing moves or resizes. Reduce Motion: plain fill, no light.
- **Labels (VoiceOver only):** "Cheer on Ani" → "Cheer on Ani. You cheered", hint "Removes your cheer"; card action "Cheer on Ani" / "Remove your cheer". Ani sees, in words only: "Cheered on by …" on his card, "{you} cheered your Legs" in your chat, and a For you line.
- First-run teaching line under the first friend card: "Tap ⚡ to cheer, ↩ to reply."

### Step 3 · Reply → conversation (TalkScreen.tsx, app/circle/_layout.tsx)
- **Transition:** a standard iOS **push** in the Circle stack (`router.push('/circle/talk', {id, owner, workout, write: '1'})`), selection haptic. The bar is transparent (`softHeader`: iOS 26 soft scroll edge, thin dark material before), so messages scroll under it. Back = round chevron. Opened from the For you sheet, the bar also has "Done".
- **Header:** "Ani" (17 semibold bone) + `Lock` 12 ashMuted (stroke 2.2), gap 6. VoiceOver: "Ani. Private: only the two of you see this".
- **Keyboard comes up by itself** (write=1) once the layout is measured.
- **Composer, no bar, top to bottom** (side padding 12, gap 8):
  1. **About strip** (horizontal scroll): label "About" (13/18 ashMuted), then chips (min height 32, padding x 12, pill, gap 6, fill surface; selected fill `hi` #3D3228 and text bone, unselected text ash, 13/18 medium):
     - "Legs" with its small block mark (16) → **selected at open**, because the reply mark was tapped on that workout;
     - right after it, **one chip per PR in that workout** (max 3): `Trophy` 14 gold (stroke 2.4) + **"Barbell Squat PR"** (format `${exercise} PR`). No numbers on chips. PR chips only appear while Ani shares weights and reps.
     - then up to 3 other recent workouts from the conversation (max 4 workouts total).
     - **Choosing the PR:** tap "Barbell Squat PR" → it becomes the selected chip (fill `hi`), "Legs" goes back to unselected. Tap the selected chip again → nothing selected ("a few words in general"). VoiceOver: "About Ani’s Barbell Squat PR", hint "Tap to clear".
  2. **Compliment chips**, shown while the subject is Ani's workout or PR (and no nudge waiting): "Good work today 🙌", "That’s a strong week 💪", "Proud of you 🫶", "Love the consistency 🤝", "Solid session 🔥", "Stacking it up 🧱" (min height 36, padding x 14, pill, surface, bone 13/18). One tap sends at once.
  3. **Field:** pill 50 high, radius 25, fill surface, hairline border; placeholder **"Reply to Ani…"** (ashMuted); text 17 bone; caret accent; dark keyboard; Return = Done (puts the keyboard away, keeps the text). Max 280 characters.
  4. **Send:** 38 circle, accent fill, `ArrowUp` 21 ink (stroke 2.6), inside the field on the right; **invisible (opacity 0) until there is text**. Label "Send to Ani".

### Step 4 · "That's heavy 🔥" sent
- Send: selection haptic, field clears, the list scrolls to the end (animated, 60 ms delay).
- **How the PR context shows:** a **PR card above your bubble**, right-aligned with it (not a "↳" tag; the 1.0 line replaced the old "↳ Legs · Today" text tag): radius 16, fill `card`, hairline, padding 10 · 14; 40 gold-wash disc (recordFill) with `Trophy` 20 gold; then **"Barbell Squat PR"** (15/20 semibold bone), **"85 kg × 5"** (15/20 semibold gold, tabular), **"Ani’s Legs · Today"** (13/18 ash). Tapping it opens Ani's workout (push "Ani’s training"). If the workout stops being shared: "A workout no longer shared", no numbers.
- For a plain workout subject (not a PR) the tag is a chip above the bubble: block mark 16 + "Legs" (13 medium bone) + "Today" (13 ashMuted), min height 32, pill, surface.
- **Bubble (yours):** right side, max width 86%, radius 18, padding 14 × 9, fill **bone**, text **ink** 16/22. Theirs: left, fill raised `#2A231C`, text bone. Compliment/preset lines: fill accent 10%, 1 pt border accent 55%.
- **States** under the bubble (12/16 ashMuted): "Sending…" with bubble at 60% opacity → time like "2:14 PM" (`toLocaleTimeString` hour numeric, minute 2-digit; other days "Yesterday", weekday, or "9 Dec"). Failure: bubble 75% opacity, "Not sent. Tap to try again" in accent; a tap retries the same message. No delivered or read receipts.
- Day heading centred above the first message of a day ("Today", 13 semibold ash).

### Step 5 · Ani replies and shares his Legs workout
- **"Thanks bro", "Try my workout out"**: left bubbles, raised fill, each with its time. The second has no tag repeated (a tag shows only where the subject changes; Ani's free text has no subject unless he picks one). Arriving messages are marked read while the conversation is open. You can double-tap to like (orange flash 45 ms in / 150 ms out; a full bolt 24 pops onto the top corner with a spring) and swipe right to reply ("Replying to Ani" with an orange 3 pt rule).
- **Real share mechanism (sender, Ani):** Routines → Stackers "Share a workout" (or a workout in My Routines) → **modal sheet "Share workout"**: summary card (colour dot, "Legs", "{routine} · 6 exercises", Change) → section **"Share with my Circle"** (switch "Everyone in my Circle", "N people now, and anyone you add later") → section **"Send to a Stacker"** (friend rows: avatar 34, name, @handle, round check 24) → "Share link" → dock button **"Share"** (accent, 56 high, radius 18). Done state: orange 48 check disc, "Shared.", "Legs is shared with {you}. They get the exercises, in order, with the sets and reps your routine asks for. Nothing you lifted is shared." + "You can stop sharing it any time in Routines, under Stackers." + **"Message {you}"** (primary, opens the conversation with the keyboard up) + "Done". Success haptic. What is shared is the routine's prescription, never what Ani lifted.
- **How it arrives in your conversation:** an inline card at its time, left-aligned, max width 86%: radius 16, fill `card`, hairline, padding 8 · 14 (left 14): **"Ani shared a workout"** (13/18 ash) over **"Legs"** (15/20 semibold bone), `ChevronRight` 17 ash at the right. VoiceOver "Ani shared a workout: Legs", hint "Opens the workout". No body map or count on the card.
- **Also appears:** For you line (avatar 20 + "Ani shared a workout with you"; "…the workout you asked for" if requested) with an orange new dot, opening the conversation; and **Routines → Stackers**: card with avatar 30 + "Ani" + **"Sent to you · just now"** (relative time: "5 min ago", "2h ago", "2d ago"), colour edge, "Legs", lead muscles, footer "LEGS · 6 EXERCISES" + **View ↗** (`ArrowUpRight` 15).

### Step 6 · Opening the shared workout (app/shared-workout.tsx, SharedPreview.tsx)
- **Transition:** full-screen **push** in the root stack, `slide_from_right` (not a sheet). Transparent soft header, round back chevron; "⋯" (`Ellipsis` 20) at right with "Report workout". The body figure starts drawing 320 ms after arrival.
- **Heading** (padding 20, gap 8): category tag (fill = workout colour, radius 6, height 20, "LEGS" JetBrains Mono bold 10, tracking 1.4, ink) + eyebrow **"FROM YOUR CIRCLE"** (mono 11, tracking 1.4, ash) → title **"Legs"** (display 32/38 bone) → avatar 26 + **"Shared by Ani"** ("Shared by" 15/21 ash, "Ani" semibold bone) → **"6 EXERCISES · 18 SETS"** (mono 11, tracking 1.4, ashMuted).
- **Body map** (BlueprintBody, 3D figure, rotate button): "DIRECT WORK" bars per muscle with set counts, "SETS PER MUSCLE", "ALSO INVOLVED", "Tap a muscle to see which exercises train it." Tapping a muscle dims exercises that don't train it to 38%.
- **"Training profile"** (display 22/27): movement (Compound/Isolation) and equipment bars in sets.
- **"The workout"** (display 22/27): one list (surface, radius 24): rows ≥64 high with "01" (mono 11 ashMuted), an exercise picture, name (16/21 semibold bone), then **"3 × 8–12 reps"** (mono bold 12 bone; format `${sets} × ${min}–${max} reps`, "10 reps" when fixed, "30–45 s" for timed) + "  ·  Barbell" (13/18 ash), chevron to expand in place (what it adds, muscles, exercise sheet). Rest is never shown.
- Footnote: **"Sets and reps are what the routine asks for, not what anyone lifted."** (13/19 ashMuted). Without set targets: "Sets and reps show where the routine has them. Nothing anyone lifted is shared."
- **Dock** (ink, padding 20): **"Try workout"** (accent fill, ink bold 16, 56 high, radius 18) and **"Save to my routines"** (compact text button, bone 15). During another workout: "Resume your workout" plus a note card "You have a workout in progress." / "Stack won’t replace it. Finish or discard that workout first, and this one is here when you’re ready."
- **Try workout** starts it immediately as a one-off workout named "Legs" with the prescriptions as targets (workout launch). There is no confirmation dialog.
- **Save to my routines** opens an action sheet titled "Save to my routines": **"Save as a routine of my own"** → alert **"Save “Legs” as a routine of your own?"** / "It’s saved to My Routines as a copy. It isn’t put in use, and it won’t change if Ani changes theirs." [Cancel] [Save]; or **"Add to a routine I have"** (if you have one) → routine picker sheet. Confirmed: `Check` 16 success green + **"Saved to My Routines as “Legs”."** (14/20 bone) above the buttons; the button becomes **"Saved · Save another copy"**; Ani gets "{you} saved your Legs" in his chat and For you. Saving again: alert "You’ve saved this workout before" / "Saving again makes another copy. The one you have isn’t changed." [Cancel] [Save another copy].
- If Ani stopped sharing: "This workout isn’t shared with you any more." / "Its owner stopped sharing it, or it was removed. A copy you saved earlier is still yours."

## 3. Trial and subscription (main `cd670d24`)

Verdict:
1. **The 14-day trial starts at the first finished workout:** a live workout finished and saved on this iPhone with at least one logged set (or an exercise marked done). Install, account, onboarding, routines, Hevy import and past workouts added by hand never start it. `TRIAL_DAYS = 14`, counted in elapsed time. An account carries an existing start to a new phone; the earliest start wins. With a clock set back, a finished workout still starts it (`1b009fb2`).
2. **Stack runs the trial itself, not the App Store.** trial.ts: "It is not an App Store introductory offer: nobody accepts a subscription to get it, and nothing is ever charged when it ends." The paywall drops any product that has an intro offer; the docs say not to configure one. **Nothing auto-renews into paid.**
3. **When it ends:** only **starting a new workout** and **logging a past workout** need a subscription. A workout in progress is never cut off. History, Progress, My Stack, routines, Explore, Circle, export and deletion all stay open. Copy: "Trial ended" / "Your history, Progress and routines stay open. Logging new workouts needs a subscription."; on Train: "Keep stacking" / "Subscribe to start your next workout." There is no grace period after the trial.
4. **Copy:**
   - Intro: "Your first 14 days are on us." / "Starting with your first completed workout. No automatic charges. After that, new workouts require a subscription."
   - After the first workout: "Your 14 days begin today."
   - Last 48 h: "Your trial ends {day}." / "After {time}, logging new workouts needs a subscription. Nothing is charged automatically." + "View plans".
   - Paywall: eyebrow "SUBSCRIPTION", headlines "Let’s keep building your Stack." / "Ready for your next workout?" + "Subscribe to get started." / "Choose a plan." + "Keep logging your workouts."; plans "Annual" / "Monthly", "Save {n}% vs monthly"; button "Subscribe · {price}/{period}"; "{price} billed today, then annually|monthly through Apple." "Renews automatically. Cancel anytime in App Store settings." "Your existing history stays yours."; footer "Restore purchases", "Terms", "Privacy", close "Not now".
   - Subscribing during the trial, from Settings (PR #80): "You don’t need to subscribe during your trial. If you subscribe now, billing starts today and your remaining free days end."
5. **Prices** (reported, not resolved):
   - The app holds no real price; prices come from the store.
   - **₹129/month and ₹999/year** appear in docs (`docs/subscriptions.md` App Store Connect setup, `BILLING_QA.md`), in the preview adapter samples and in code comments ("₹999", "≈ ₹2.74 / day").
   - **₹99 is not configured anywhere.** No USD product and no lifetime product. Test fixtures have ₹4,999 lifetime and ₹49 weekly, both as plans the paywall must reject.
6. **Gating:**
   - App flags, all off by default: `EXPO_PUBLIC_TRIAL`, `EXPO_PUBLIC_ACCESS_ENFORCEMENT`, `EXPO_PUBLIC_SUBSCRIPTIONS`, `EXPO_PUBLIC_PAYWALL`, plus a RevenueCat key; entitlement `stack`.
   - Server flags: `TRIALS_ENABLED`, `BILLING_ENABLED`.
   - **The production profile in `eas.json` on main sets none of these.** Only `billing-qa` does. A production build from main keeps no trial, blocks nothing and sells nothing until those flags are set.

## 4. Reference images (`work/refs/circle-talk/`, git-ignored)

**No new captures.** Free disk was 6.7 GB at the start and 1.7 GB at the end (under the 9 GB rule), so I booted no simulator. There are **no PR #85 shots anywhere on disk**: the 2hrxkg QA round stopped before any capture. Every image is reused:

| File | Source | Commit / line | Note |
|---|---|---|---|
| 01-this-week-for-you-1-0-line.png | release-1-0/report-message/00 | 1.0 line u0elt6, 9 Dec | For you frame + first card |
| 02-this-week-card-pr-line-fubmea.png | stackers/29 | fubmea 0e16dea, 25 Nov | card with PR line |
| 03-talk-about-chip-and-context-tag-1-0-line.png | release-1-0/report-message/12 | 1.0 line before #85 merge | shows the **old "↳ Legs · Today" tag**; main now uses the chip / PR card |
| 04-talk-after-send-1-0-line.png | release-1-0/report-message/05 | same | |
| 05-talk-message-sent-ak64j1.png / 06-talk-friend-replied-ak64j1.png | beta-23/after/D2, D3 | ak64j1 preview | |
| 07-talk-double-tap-like-1-0-line.png | release-1-0/report-message/14 | 1.0 line | |
| 08-share-workout-send-to-a-stacker-dcmrl8.png / 09-share-workout-shared-done-dcmrl8.png | circle-nudge-talk/h1, h2 | dcmrl8 f28f283 | sender's sheet + "Shared." with Message button |
| 10-stackers-tab-fubmea.png | stackers/03 | fubmea | |
| 11-shared-workout-top-fubmea.png / 12-shared-workout-exercises-fubmea.png | stackers/05, 06 | fubmea | header, body map, exercise rows, footnote, dock |
| 13-shared-workout-save-sheet-fubmea.png | stackers/07 | fubmea | |
| 14-train-trial-expired-1-0.png / 15-paywall-settings-trial-active-1-0.png | release-1-0/settings-subscribe | 1.0 line | |

Gaps:
- No image of the PR chips or the PR card (PR #85).
- No image of the "Ani shared a workout" card inside a conversation.
- No image of the CardLight mid-animation.

Build these from the spec above, or capture them once there is room on disk.
