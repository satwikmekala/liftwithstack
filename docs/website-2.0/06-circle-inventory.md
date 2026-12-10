# 06 · Private Circle: feature, interaction and visual inventory

Researched 10 Dec 2026, read-only, from the app repo (`~/stackv3`). Every string below is copied from source at **Build 22 = `39eacc76`** unless marked otherwise. Use it as the single source of truth for the website's Circle chapter.

## 0. Release lines (verified)

| Ref | What it is | Circle relevance |
|---|---|---|
| `39eacc76` | **Build 22**, latest TestFlight (EAS `production` profile, buildNumber 22, 9 Dec 12:44Z) | All Circle work below is in it unless marked otherwise |
| `main` = `2e4e93e3` | Build 22 + two backup commits (#83, #84) | No Circle change vs Build 22 |
| `claude/project-thread-u0elt6` (draft PR #80, "Stack 1.0 release line", base main) | 1.0 line; #87 merged into it | Adds **message reporting** (`5f87e41e`) and PR #85 (below) |
| PR #85 `claude/project-thread-2hrxkg` (open) | Circle replies polish | **Reply to a photo in place**, Return = Done, **"About a PR"** (message about one record lift; migration `20261203180000` + API) |
| PR #82 `feature/notification-system` (draft, "do not merge") | Notifications | **Circle push notifications**: not in any build |
| `demo/circle-preview-replies*` | Offline demo bundles | Mock friends that answer; not product |

Already **merged into Build 22** (checked with `merge-base --is-ancestor`): Circle 2.0 final pass (qtsyki: cards, Cheer, profile pictures, past-week photos), feat/circle-timeline (Talk, Moments redesign 4a7aaaa, Circle first run 2025c9a), custom nudges #59, nudge talk dcmrl8 (#63 content), Stackers fubmea 0e16dea + Stackers safety #55, Circle visual consolidation #64, iPhone Duo.

### Gating

**Client (Build 22 `eas.json` production profile):** `EXPO_PUBLIC_CIRCLE=1`, `EXPO_PUBLIC_MOMENTS_CLOUD=1`, `EXPO_PUBLIC_STACKERS=1`, `EXPO_PUBLIC_CLOUD_ACCOUNTS=1`. Defaults in code are **off** (`CIRCLE_ENABLED` needs `EXPO_PUBLIC_CIRCLE==='1'` and accounts; photos need `MOMENTS_CLOUD`; Stackers needs `EXPO_PUBLIC_STACKERS`).

**Server (Cloud API `cloud/src/config.mjs`):** each defaults **off** and needs `SOCIAL_ENABLED`:
`CIRCLE_WEEK_ENABLED` (This Week), `CIRCLE_PAGE_ENABLED` (routines + playlist on your page), `CIRCLE_TALK_ENABLED` (conversations, For you, replies), `MOMENT_CAPTIONS_ENABLED` (photo captions, also needs media), `AVATARS_ENABLED` (profile pictures, needs media), `STACKERS_ENABLED` (shared workouts), plus `MEDIA_ENABLED` for photos. A route that is off answers `NOT_FOUND`, which is how the app hides the feature.

**Live probe, 10 Dec (unauthenticated GET/POST; 401 = route registered = flag on, 404 = off):** on **both production and staging** `/v1/social/week`, `/page`, `/talk`, `/messages`, `/workouts`, `/bolts`, `/avatars`, `/media/moments/caption` all answer **401**. So every Circle flag is currently **on in production**. Caveat for the founder: the talk migration's own header says message reporting must exist before `CIRCLE_TALK_ENABLED` is on in production; message reporting is only on the 1.0 line (not Build 22), and older notes (legal pages, 9 Dec) still say talk/captions are off in production. Confirm which API commit production runs before the site promises messages.

### Release / gating table

| Feature | Build 22 | main | Only unmerged | Flag(s) |
|---|---|---|---|---|
| Circle tab, My Circle, friends' Stacks, week navigation | yes | yes | | `EXPO_PUBLIC_CIRCLE`; server `SOCIAL_ENABLED` |
| This Week feed (compact workout cards) | yes | yes | | `CIRCLE_WEEK_ENABLED` |
| PRs on shared workouts | yes | yes | | needs the owner's "Weights and reps" on |
| Cheers (bolt) on workouts, photos, nudges, messages | yes | yes | | `SOCIAL_ENABLED` (messages: `CIRCLE_TALK_ENABLED`) |
| Nudges (24 presets) | yes | yes | | `SOCIAL_ENABLED` |
| Custom nudge messages (own words, 80 chars) | yes | yes | | server migration `20261202090000` |
| Private conversations (Talk), For you, reply mark on cards | yes | yes | | `CIRCLE_TALK_ENABLED` (app shows nothing when off) |
| Reply to a workout / to a photo (opens chat about that workout) | yes | yes | | `CIRCLE_TALK_ENABLED` |
| Reply to a photo **in place** (field over the photo, "Sent to Maya") | no | no | PR #85 / 1.0 line | |
| Message about a specific PR ("Bench Press PR") | no | no | PR #85 / 1.0 line | migration `20261203180000` |
| Report a message | no | no | 1.0 line `5f87e41e` | |
| Shared photos on cards + captions | yes | yes | | `EXPO_PUBLIC_MOMENTS_CLOUD`, `MEDIA_ENABLED`, `MOMENT_CAPTIONS_ENABLED` |
| Profile pictures | yes | yes | | `AVATARS_ENABLED` |
| Your page: routines + gym playlist | yes | yes | | `CIRCLE_PAGE_ENABLED` |
| Stackers (share / request / save workouts) | yes | yes | | `EXPO_PUBLIC_STACKERS`, `STACKERS_ENABLED` |
| Per-workout share choice | yes | yes | | Circle joined on this iPhone |
| Circle push notifications | no | no | PR #82 draft | |

## 1. The three surfaces (do not blur these on the site)

| | **This Week** | **For you** | **Conversation (Talk)** |
|---|---|---|---|
| What | Circle-wide weekly feed: one card per **shared workout** by anyone in your circle, for the selected Mon–Sun week, grouped under day headings | A personal inbox block at the top of This Week: the **words** friends sent you (one row per friend, max 3) plus quiet lines for things friends did towards you | A one-to-one private thread with one friend |
| Who sees it | Each person sees the workouts every friend chose to share; same workouts for everyone allowed to see them | Only you ("Only you see this") | Only the two of you (lock icon by the name) |
| Where | Circle tab → "This Week" segment | Top of This Week (current week only) → "See all"/"N more" opens `/circle/for-you` | Tap a For you row, the reply mark on a card, "Between you two" on a friend's page, or Reply under a photo |
| Content | Workout name, muscles, block, photos, exercise count, PR chip + PR line, cheer, reply mark | Rows: friend, "nudged you" / "on Priya's Chest", last words, time, reply mark; lines like "Maya and Dev cheered on your Legs workout", "Dev asked for your Legs workout", "Maya shared a workout with you" | Bubbles, nudges, workout tags, quick replies, likes (bolt), "About" chips, field |
| Counts as "new" | Never (workouts never badge) | Yes: orange frame + "NEW" | Unread marked read on open |

The Circle tab badge counts only what was said to you / done towards you, never workouts. "Workouts never count as new here, only words." (ForYou.tsx)

## 2. Navigation map

Tabs (native, Build 22): **Train · Progress · My Stack · Circle**. Circle tab hidden when `CIRCLE_ENABLED` is false.

Circle screen, top to bottom: title row "Circle" (same StackHeader as My Stack/Progress) with **Add friends** button at right (label gains "N requests waiting"; badge 9+); under the name the **week line** `‹ 7–13 Dec ›`; segmented control **This Week | My Circle** (iOS native segmented picker, width ≤300, height 32). Circle opens on This Week when it has cards, otherwise My Circle. Past week: a capsule "2 weeks ago · Back to this week".

Routes: `/circle/profile` (Your page), `/circle/add`, `/circle/code`, `/circle/talk?id=`, `/circle/for-you`, `/circle/workout?id=&workout=`, `/nudge` sheet, `/circle/favourite-nudges` (My nudges), `/circle/preview` (Preview as a friend), sharing settings; Stackers in **Routines → Stackers** tab, `/share-workout`, `/shared-workout`.

## 3. Feature inventory

### 3.1 Week navigation
- Week = Monday–Sunday on the phone's calendar. "Every Monday the current week starts empty for everyone."
- Arrows (chevrons 15 pt) appear only if an earlier week has something shared; the dead end dims to 28% opacity. Tapping the date range of a past week returns to this week. Past week text turns bone (brighter).
- Both views always show the same week.
- Copy: "A fresh week." / "Everyone’s starting with a clean stack." (current, nobody trained) · "A quiet week." / "Nobody shared a workout in this week." · group headers "Active this week" / "Trained that week", "Not yet this week", "Rest of my circle", "My circle".

### 3.2 My Circle
- **You tile** (top): avatar 56 pt, your name (display 26/30), line "3 workouts" / "Sharing paused" / "Your week isn’t shared" / "No workouts that week", your week's mini Stack (104 pt wide) at right, chevron. Taps to Your page. Your newest block warms once when you just logged a workout.
- **Active this week**: friends with blocks, **two tiles per row** (one at large text). Tile = 22 pt avatar + name (display 18/22) + count ("2 workouts", "never a rank") + the week's mini Stack standing on a shared floor line. Orange dot by the name if they wrote to you.
- **Everyone else** compact list: 36 pt avatar, name (16 semibold), `@handle` or "Sharing paused" / "Week not shared", and a grey empty plinth when no workouts. "Order is the server's (by name); it never reflects how much anyone trains."
- Under three friends: "Add another friend" / "Add a third" dashed row.
- Empty circle (after joining): "Train with someone you know." / "Keep track of what your friends are training." Rows: **Invite link** "Send it to a friend" · **Show my code** "They scan it" · **Search by handle** "If they’re already on Stack" · "Not now". Share text: "Join my circle on Stack, so we can see each other’s Stacks."
- Before joining (gate): "Start with your page." + **Make my page** (screenshot 16).

### 3.3 This Week (compact workout card)
Card anatomy, top down (ThisWeek.tsx):
1. **Who row**: avatar 24 + name (14 semibold, or "You" on your own card) · right: date ("Today · Wed, 9 Dec" style) 13 pt ash + chevron 17.
2. **Body**: workout name (display 26/30, letter-spacing −0.6, 2 lines; 4 at large text) + muscles line "Chest · Shoulders · Arms" (14 medium ash, max 3 groups) beside the workout's **block** (96 pt wide; 56 pt when the card has a photo). Block colour = muscle group, gold seam if a PR.
3. **Photos** (if shared this week): near-full-width square print, paged "1 of 3", tap opens viewer. Caption under the first photo (14 ash).
4. **Footer left**: "9 exercises" (14 medium ash; "· 2 photos" if photos aren't shown) + **gold PR chip** (trophy 12 + "1 PR"/"2 PRs", 13 semibold gold on `rgba(255,222,77,0.12)`, 24 high, radius 12).
5. **PR line** (only if they share weights): "**Bench Press** — 200 lb × 6" (15 semibold bone; result in regular weight, tabular) then "+1 more PR" (13 ash). No heading.
6. **Footer right**: **reply mark** (Undo2 icon 20 in a 34 circle; only with Talk on) and the **bolt** (cheer) in the bottom-right corner, level with the last line.
- Under a card, up to 2 private lines: avatar 20 + "**Priya** Tried the pause you told me about…" + "private" (or "2 · private"), opening that conversation.
- On your own card: orange 1 pt stroke (accent 38%), "Cheered on by Maya and Dev", no cheer/reply.
- Tap card → the workout as shared (WorkoutDetail). Tap name → their Stack. Long press → "Report photo" / "Report workout".
- **No durations, no sets list, no notes on the card.** "Nothing else: no arbitrary exercise, set or weight." Stack shares no durations at all.
- Below the cards: **Quiet this week** rows for friends with nothing logged for three days (chips "Gym when? 👀", "You got this 💪"), then "That’s everything so far this week."
- Empty states: "No one here yet" / "Add the people you train with. Their workouts show up here, only as much as each of them shares." · "Everyone’s taking a break" · "No shared workouts" / "Your friends share their Stacks, not their workouts. You can still see their weeks in My Circle." · "A fresh week." / "No workouts shared yet. The first one lands here."
- First-run teaching lines (one at a time): "You and Maya can see each other’s workouts now." + "What Maya sees" · "Tap ⚡ to cheer, ↩ to reply." · "Your friends see this." + "Change" · "Tap one to nudge them."

### 3.4 Personal records in shared workouts
- Only when the owner shares **Weights and reps** ("Your sets and PRs inside the workouts you share.").
- Card: gold chip count + one featured record "Exercise — 80 kg × 5" / "Bodyweight × 12" + "+N more PRs".
- Workout detail: header chip "1 PR", gold "PR" by each record exercise, the record set's weight and reps in gold, "2,445 kg moved".
- Without weights: "Dev doesn’t share weights and reps."

### 3.5 Cheers (the bolt)
- One tap on the bolt cheers; another takes it back; the card lights briefly (CardLight). Labels "Cheer on Maya", "You cheered", "Removes your cheer".
- Cheer targets: a workout (card, workout page bar, chat card), a photo (bolt in the photo viewer corner, "Cheer on Maya’s photo"), a nudge (bolt back: "Priya cheered your nudge"), a message (double-tap a bubble: orange flash, bolt pops onto the bubble corner; "Tap twice quickly to like").
- Who sees: the owner, in words, never a number: "Cheered on by Maya and Dev" (more than a few: "…and others"); For you line "Maya and Dev cheered on your Legs workout"; in chat "Maya cheered your Legs".

### 3.6 Nudges and custom nudge messages
- Entry: **Nudge** pill (orange) on a friend's page and on their workout page; quiet friends' chips under This Week; nudge cards in chat.
- Sheet (NudgeSheet): title "**Say something to Leah**"; about a workout: "About their Chest workout · Today" with its mark. Field "**Write your own…**" with orange send inside (80 chars; counter "12 left" at ≤20, "That’s the limit"). Then "**Or tap one to send it**", three lines, "**More nudges**" ▾. Pin icon per line; foot "Pin the ones you send most. They’ll come first." / "Pinned lines come first." / "Reorder pinned" (max 5: "You can pin 5. Unpin one first.").
- Sent: whole sheet turns Stack orange, last emoji pops, "**Sent to Ines**" + "“your words”", success haptic, sheet leaves after 1.3 s.
- Rules: presets unlimited; own words ≤80 chars, through Circle's text filter, at most ten a day to one person; friend can turn nudges off ("Leah isn’t taking nudges right now."). Nudges are kept two days.
- **Presets (exact):** Appreciate: "Good work today 🙌", "That’s a strong week 💪", "Proud of you 🫶", "Love the consistency 🤝", "Solid session 🔥", "Stacking it up 🧱", "You’re on a roll 🎯", "Respect 🫡", "Clean work 👌", "That’s dedication 🙇", "Inspiring stuff ✨". Encourage: "You got this 💪", "Keep going 🤝", "Lock in 🔒", "Gym when? 👀", "Let’s get it 🔥", "Today’s the day ☀️", "Even 20 minutes counts ⏱️", "Train together? 🤜", "Rest up, then go again 😴", "Just show up 👟", "New week, new blocks 🧱". About a workout: "Solid chest session 🔥", "Strong chest day 💪" ("That was a strong leg day 💪" for legs).
- Presets only say what is true: "Good work today" only if they trained today; week lines only if they have blocks.
- **Quick replies to a nudge** (one tap, e.g. for "Gym when? 👀"): "Tonight 🌙", "In an hour ⏱️", "Tomorrow morning", "Rest day 😴". Others: "Needed that 🙏", "Going in now", "Thanks 🫶", "On my way 🏃", "Let’s go 🔥", "Meet you there?", "Locked in 🔒", "Done ✅" (offered first if you trained since), "Brick by brick 🧱", "Means a lot 🫶", "🫡", "Right back at you".

### 3.7 For you
- Frame 24 radius, orange wash `accent @ 9%` + 1 pt border `accent @ 30%` when something is new; calm (transparent, hairline) otherwise.
- Head: orange dot + "**NEW**" (12 bold, letter-spacing 0.7, orange) or "FOR YOU" (ash); right "Private" (first time: "Only you see these") + chevron.
- Up to 3 TalkRows, then happenings ("Maya shared a workout with you", "Maya and Dev cheered on your Legs workout", "Dev asked for your Legs workout"), then "N more" with stacked 18 pt faces, or "See all".
- Full list: "Only you see this", sections "New" / "Earlier", empty "Nothing yet."

### 3.8 Private conversations (Talk)
- Header: friend name (17 semibold) + 12 pt lock. VoiceOver: "Private: only the two of you see this".
- Messages: theirs left on `raised #2A231C`, yours right on bone `#F5F0E8` with ink text; curated lines (presets, replies, nudges) as orange-edged bubbles (`accent @ 10%` fill, `@ 55%` border). Radius 18, text 16/22. Time under each (12 ashMuted). "You nudged Leah" / "Leah nudged you" label over nudges.
- Context tags: "↳ Legs · Today" pill above messages about a workout (opens the workout); quoted line above a reply.
- Composer (no bar): "About" + workout chips (block mark + name; tap to clear for general words), compliment chips when about a friend's workout, nudge quick-reply chips when a nudge waits, field "Reply to Priya…" (radius 25, 50 high) with orange 38 pt send (arrow up) appearing once there's text. 280 characters max.
- Swipe right on a bubble → "Replying to Maya" bar with orange rule; double-tap → bolt like.
- Inline events: "Maya shared a workout" card (opens it), "Dev asked for your Legs workout" with **Decline** / **Share**, "Maya saved your Push", "Maya cheered your Legs".
- Failure: "Not sent. Tap to try again". Empty: "Nothing said yet between you and Leah." Messages live 30 days; hidden from both if you stop being friends or block.

### 3.9 Contextual replies
- From a card: reply mark → chat opens about that workout, keyboard up.
- From a photo (Build 22): **Reply** pill in the photo viewer opens the chat about that workout. **In place on the photo** (field over the photo, "Sent to Maya") is PR #85 only.
- From a friend's workout page: "Say something to Dev" / "Send a nudge or a few words" card with reply + bolt.
- About a specific PR ("Bench Press PR" chip, PR card in chat): PR #85 only.

### 3.10 Workout and photo interactions
- Workout page (`Dev’s training`): bar = back, "…" (Report workout), Nudge pill, bolt. Title, "Today · 7 exercises", muscle legend ("Back 50% · Arms 50%"), PR chip, "kg moved", each exercise with sets "60 kg × 8". Missing: "This workout isn’t shared" / "It may have been made private."
- Photo viewer: "MAYA · TODAY · LEGS" label, swipe between prints, bolt corner, Reply pill, "…" Report photo. Your own photos: caption written in place, lock to keep private.

### 3.11 Shared routines and workouts (Stackers)
- Routines → **Mine | Explore | Stackers**. Empty: "Workouts from friends." / "Friends in your Circle can send you a workout, and you can send yours."
- Rows: name, muscles, "LEGS · 5 EXERCISES", owner + "2d ago", **View ↗**. "Shared by you" section with **Share a workout**.
- Share sheet "Share workout": "Share with my Circle" toggle (Everyone in my Circle, "12 people now, and anyone you add later") or "Send to a Stacker" (pick friends) → **Share**.
- Preview: "FROM YOUR CIRCLE", "Shared by Maya", direct work by muscle, body map, "Sets and reps are what the routine asks for, not what anyone lifted." → **Try workout** / **Save to my routines** ("It’s saved to My Routines as a copy… it won’t change if Maya changes theirs.").
- On a friend's workout in Circle: **View workout** (if they share the routine behind it) or **Request workout** → "Request sent" / "Declined · Ask again". Owner answers in chat: Decline / Share.
- Stop sharing: "Stop sharing with my Circle", "Stop sharing with everyone". Prefs (Sharing settings → Shared workouts): "Workouts shared with me", "Workout requests", "Saved copies".
- Your page (CIRCLE_PAGE): up to a few routines ("Friends see the exercises in the routines you tick. Not your sets or targets.") and a Spotify gym playlist.

### 3.12 Friends' individual Stacks
- Overlay over Circle (tile grows into the hero). Bar: back, "…" (Remove from circle / Block / Report), **Nudge** pill.
- Avatar, name (display 40/44, −1.2 tracking, centred), `@handle`.
- Their Stack: **This week | Full Stack** segment; This week is the vector drawing; Full Stack the 3D tower ("Whole Stack" / "Recent weeks" camera). Context: "4 workouts this week", "Stacking since March 2026 · 37 weeks stacked", "Shares only their full Stack".
- Their week's photos beside the Stack. Sections: **Between you two** (last conversation row), **Recent training** (rows → workout page), **Routines**, **Gym playlist**. Paused: "Sharing is paused for now. Their Stack will be back when they’re ready."

### 3.13 Visibility, privacy controls, per-workout choice
See section 4.

## 4. Privacy model (precise)

- **Who:** only people you both connected with (request accepted, invite link valid 7 days, or Stack code scan). "There is no browsable directory and no suggestions, so the Circle never turns into a follower network." The server decides every read (`stack.social_view`), at read time.
- **Always visible to friends:** your name and handle ("Friends always see your name and handle.").
- **Switches (Sharing settings / Your page):** Your Stack ("Your tower, in your friends’ circles.") · This week ("The blocks you’ve added since Monday.") · Full Stack ("Every layer you’ve built, back to your first week.") · Automatically share workouts ("Let your Circle see your completed workouts and celebrate your progress.") · Weights and reps ("Your sets and PRs inside the workouts you share.") · Photos ("This week’s photos from shared workouts, unless you lock them.") · Routines · Gym playlist · Pause sharing ("Hide everything from your circle for now"; "Friends see that you’ve paused, and nothing else. Your own Stack keeps growing.") · Allow nudges ("Short notes like “Proud of you”").
- **Defaults:** the server's baseline for a new member is this week's Stack only. The join page (Your page setup) **suggests** a fuller page with everything on except routines/playlist (Stack, This week, Full Stack, auto-share workouts, weights and reps, photos); nothing is saved until **Join Circle**, with the line "Only friends you add see it. Change it any time."
- **Per workout:** every new workout starts from "Automatically share workouts"; the save sheet has a **Share to Circle** switch ("Visible to your friends." / "Only visible to you."; first time: "Asha and Dev will see this workout, not your weights."). Later, in My Stack: "Share to Circle" / "Make Workout Private" ("Your circle stops seeing it. The workout, its sets and its records stay in My Stack.").
- **Never shared:** notes, durations, Moments you lock. Photos only from shared workouts and only this week's.
- **Conversations and For you:** only the two people / only you. Cheers: only the owner sees who cheered, in words.
- **Safety:** remove ("they aren’t notified"), block, report person / workout / photo / nudge (message reporting on the 1.0 line), Circle rules, Preview as a friend ("See your Stack exactly as someone in your circle would.").

**Three lines for the site:** Only people you both accept can see anything. You choose what they see, down to each workout, and weights, notes and photos stay yours unless you share them. Conversations are between two people; nobody else, including the rest of your circle, ever sees them.

## 5. Visual tokens (Build 22 `constants/theme.ts`, `features/circle/circleTheme.ts`)

| Token | Value |
|---|---|
| ink (page) | `#13110E` |
| surface | `#1D1915` |
| raised (their bubble, buttons) | `#2A231C` |
| hi (selected segment) | `#3D3228` |
| bone (text, your bubble) | `#F5F0E8` |
| ash (secondary) | `#A99F91` |
| ashMuted (times, placeholders) | `#958B7D` |
| ashDim (chevrons) | `#6F6558` |
| border | `#3A322A` |
| accent (nudge, bolt, unread, For you, send) | `#FF7A3D` |
| record / gold | `#FFDE4D`, chip fill `rgba(255,222,77,0.12)` |
| Circle card | `rgba(42,35,28,0.42)` + hairline `rgba(245,240,232,0.06)` |
| float (pressed, capsules) | `rgba(42,35,28,0.72)` |
| segmented backdrop | `#2B1D06` |
| Room gradient (behind Circle) | `#13110E` → `#1B1510` (45%) → `#271A11` |
| Muscle colours | chest `#FF7A3D`, back `#4F8BFF`, shoulders `#A76FF2`, arms `#28C8BD`, legs `#B5E53F`, core `#FF5682` |

Spacing: 2 / 4 / 8 / 12 / 16 / 24 / 32; gutter 24; radius card 22, sheet 28, controls pill. Touch 44.

Type: display **Bricolage Grotesque Bold**; UI **Hanken Grotesk** 400/500/600/700. Sizes: Circle title = My Stack header; week line 13 medium; card name 14 semibold; card title 26/30 display; muscles/meta 14 medium; PR line 15 semibold; day headers 13 semibold ash; friend page name 40/44 display; You name 26/30 display; tile name 18/22 display; chat bubble 16/22; chat header 17 semibold; For you title 12 bold caps; nudge sheet lines 19/25 medium.

## 6. Reference images

Copied to `work/refs/circle/` (git-ignored). Mock friends from the preview dataset.

| File | Source | Commit / line |
|---|---|---|
| 01-this-week-for-you-and-first-card.png | release-1-0/report-message/00 | 1.0 line u0elt6 (9 Dec) |
| 02-this-week-for-you-new-frame.png | beta-23/after/D1 | Build 23 line ak64j1 preview (9 Dec) |
| 03-this-week-cards-reply-and-cheer-wide.png | beta-consolidation-1204/c-beta4b00-port-circle | 4iue4x 44aef72 (Duo width) |
| 04-this-week-card-photo-and-pr-line.png | circle-card-refinement/12 | qtsyki 636d746 (25 Nov; older bar with bell) |
| 05-my-circle-you-tile-and-active-grid.png | beta-consolidation-1203/12 (SE) | 4iue4x (3 Dec) |
| 06-friend-stack-between-you-two.png | circle-nudge-talk/c2 | dcmrl8 f28f283 (3 Dec) |
| 07-friend-workout-detail-request-workout.png | stackers/11 | fubmea 0e16dea (25 Nov) |
| 08-talk-message-sending-about-chips.png | beta-23/after/D2 | ak64j1 preview |
| 09-talk-friend-replied-bolt-like.png | beta-23/after/D3 | ak64j1 preview |
| 10-talk-swipe-to-reply.png | release-1-0/report-message/15 | 1.0 line |
| 11-talk-nudge-quick-replies.png | beta-consolidation-1203/03 | 4iue4x |
| 12-nudge-sheet-presets.png | circle-nudge-talk/c1 | dcmrl8 f28f283 |
| 13-nudge-sheet-about-a-workout.png | circle-nudge-talk/f1 | dcmrl8 f28f283 |
| 14-nudge-sent-orange.png | custom-nudges/12 | q3qi6w fc1104d (#59) |
| 15-save-sheet-share-to-circle.png | circle-nudge-talk/b1 | dcmrl8 f28f283 |
| 16-circle-gate-start-with-your-page.png | beta-22/after/02a | Build 22 line |
| 17-my-circle-empty-invite.png | beta-22/after/03b | Build 22 line |
| 18-stackers-tab.png | stackers/04 | fubmea 0e16dea |
| 19-stackers-share-workout-sheet.png | circle-nudge-talk/h1 | dcmrl8 f28f283 |
| 20-sharing-settings-older-copy.png | stackers/16 | fubmea (row copy since renamed: "Workouts" is now "Automatically share workouts") |

Gaps: no Build 22-exact capture of a full This Week card with photo + PR + corner bolt + reply mark on a phone width; 03 (Duo width) and 04 (older bar) together cover it. A deterministic Build 22 capture round is still open.
