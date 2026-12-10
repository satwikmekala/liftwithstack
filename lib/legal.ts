/**
 * Stack’s Privacy Policy, Terms of Use and Support page: the words, in one place.
 *
 * The app repo keeps the same text as markdown in docs/legal/ (generated from this file), with the
 * evidence for every claim in docs/legal/claims-to-confirm.md. Change a claim there first, then here.
 *
 * Inline marks, rendered by components/legal/LegalDoc.tsx:
 *   **bold**              strong text
 *   [label](/path)        a link (site paths, https:// or mailto:)
 *   [CONFIRM: what]       a fact only wik or a lawyer can supply. Shown highlighted, never as final text.
 *
 * LEGAL_IS_DRAFT shows the "Draft — not yet in effect" notice on all three pages. Flip it to false only
 * once every [CONFIRM: …] is replaced and the documents are approved.
 *
 * Stack 1.0 edition (2026-12-09): only facts established from the code, the dashboards or wik's answers.
 * Anything still open (lawyer review, postal address, governing law, liability cap, DPAs, transfer
 * safeguards) is left out rather than guessed. Answered 9 Dec 2026 by wik: the operator is an individual
 * (wik himself, Satwik Mekala; no company yet), the support address is wik@liftwithstack.com, the minimum
 * age is 16, OpenRouter is not allowed to use inputs or outputs (account privacy settings, screenshot), and
 * PostHog discards IP addresses on the free plan (1 year of events). No answer is open.
 *
 * Subscriptions (Stack 1.0): the trial, plans and RevenueCat are described from docs/subscriptions.md and
 * the billing migrations in the app repo. No price is written here: the app shows Apple's price.
 * Circle messages and photo captions (wik, 9 Dec 2026: both on in production with the beta) are described
 * from migrations 20261202120000, 20261203090000 and 20261203120000. The line on a shared workout
 * (stack.social_workout_notes) has no screen in the app and is not described.
 *
 * App Review reconciliation (2026-12-10, compliance audit section 5): a single message, nudge or reply can be
 * reported (migration 20261203150000, features/circle/TalkScreen.tsx); a report about a person keeps up to 20
 * of their recent messages to the reporter (commit 176c1a5); encrypted backups are kept in Cloudflare R2
 * (docs/backup-and-recovery.md in the app repo); “free trial” is now “14 days of free access” (wik, 10 Dec).
 * Analytics are opt-in with no fitness measures or link addresses (1.0 branch 632bf4e, features/analytics).
 * Photo screening (OpenAI moderation endpoint; /v1/moderations: no training, no retention, per
 * developers.openai.com/api/docs/guides/your-data) is live in production (API deploy 5454c52e at ae05a52, 10 Dec 14:48Z);
 * routine link takedown is live and tested on the routine server (deploy 3c090d61).
 * Open items are marked [CONFIRM: …] and LEGAL_IS_DRAFT is true until each is settled: the 24-hour report
 * review.
 * Backup runs are deleted by a completed run after 30 days (ops/backup/src/retention.mjs) and by the R2 rule at 35;
 * photo copies under production/media/ are pruned by the same pass of a run, not by the bucket rule. Checked 10 Dec from wik’s dashboards: Supabase production is on the Pro plan (daily
 * backups kept 7 days, supabase.com/docs/guides/platform/backups); the R2 bucket stack-backups is in
 * Asia-Pacific and has an enabled rule that deletes objects under production/runs/ after 35 days (wik);
 * PostHog “Discard client IP data” is on (wik’s screenshot).
 */

export const LEGAL_IS_DRAFT = true;

/** The last material change to each document (YYYY-MM-DD). Matches constants/legal.ts in the app. */
export const PRIVACY_POLICY_VERSION = "2026-12-10";
export const TERMS_VERSION = "2026-12-10";
export const SUPPORT_UPDATED = "2026-12-10";

/** wik, 9 Dec 2026. The mailbox must receive and be read before the pages go live. */
export const SUPPORT_EMAIL: string | null = "wik@liftwithstack.com";

export const DRAFT_NOTICE = "Draft — not yet in effect. Highlighted items are still being confirmed.";

export type LegalBlock =
  | string
  | { list: string[] }
  | { steps: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { note: string };

export type LegalSection = { id: string; title: string; body: LegalBlock[] };

export type LegalDocument = {
  path: "/privacy" | "/terms" | "/support";
  eyebrow: string;
  h1: string;
  /** <title> */
  title: string;
  description: string;
  updated: string;
  lead: string[];
  sections: LegalSection[];
};

const CONTACT = SUPPORT_EMAIL ? `[${SUPPORT_EMAIL}](mailto:${SUPPORT_EMAIL})` : "[CONFIRM: 2. support email]";
/** Question 1: the name shown as Stack's operator. An individual for now (wik, 9 Dec 2026); no company is registered. */
const OPERATOR: string | null = "Satwik Mekala";
/** Question 3: the minimum age (wik, 9 Dec 2026). */
const MINIMUM_AGE: number | null = 16;
const OPERATOR_NAME = OPERATOR ?? "[CONFIRM: 1. operator name]";
const AGE = MINIMUM_AGE === null ? "[CONFIRM: 3. minimum age]" : String(MINIMUM_AGE);

export const PRIVACY: LegalDocument = {
  path: "/privacy",
  eyebrow: "PRIVACY POLICY",
  h1: "Privacy Policy",
  title: "Privacy Policy — Stack (liftwithstack.com)",
  description: "What Stack collects, why, where it is processed, how long it is kept, and how to delete it.",
  updated: PRIVACY_POLICY_VERSION,
  lead: [
    `Stack (liftwithstack.com) is an iPhone app for strength training. This policy explains what information Stack handles, why, who helps us process it, how long we keep it and the choices you have. “Stack”, “we” and “us” mean ${OPERATOR_NAME}, the individual developer who makes and runs the app and liftwithstack.com.`,
    "Stack is built to work on your iPhone first. You can log workouts without an account, and most of your training never leaves your iPhone unless you turn on a feature that needs it. Each section below says which features send data and when.",
  ],
  sections: [
    {
      id: "summary",
      title: "The short version",
      body: [{ list: [
        "Workouts, routines, notes, records and photos are stored on your iPhone. No account is needed to use Stack.",
        "If you sign in (with Apple or Google), Stack keeps a small account record. Cloud Sync, Moments backup and Circle send data to Stack’s servers only when you turn them on.",
        "AI features send the text or summaries they need to an AI provider, only after you allow it in the app. You can withdraw that at any time.",
        "A photo you share in Circle, or a profile picture, is checked automatically for unsafe content before friends can see it. Photos that stay on your iPhone are never checked or sent anywhere.",
        "Stack in ChatGPT receives only the routine ChatGPT is building and the exercises it searches for. It keeps none of it and can’t see your Stack account or workouts.",
        "Usage analytics are off until you turn them on. They are not linked to your account, name or email, and you can turn them off again at any time.",
        "If you subscribe, Apple takes the payment. Stack sees whether your subscription is active, never your card details.",
        "Stack shows no ads, contains no advertising or tracking code, and does not sell your personal information.",
        "You can delete your account in the app. We delete what we hold for it within 7 days.",
      ] }],
    },
    {
      id: "who",
      title: "Who is responsible",
      body: [
        `Stack is made and run by one person, ${OPERATOR_NAME}, not by a company. ${OPERATOR_NAME} is responsible for the personal information described here. Contact: ${CONTACT}.`,
      ],
    },
    {
      id: "on-iphone",
      title: "What stays on your iPhone",
      body: [
        "Stack stores your training in a database on your iPhone: workouts, sets (weight, reps, time), exercises (including ones you create), routines, exercise notes, personal records, your name (as you typed it, used to greet you), weekly goal, training days, reminder time and app preferences. Photos you take in Stack (Moments) are kept in the app’s own storage on your iPhone.",
        "Stack does not read your Photos library or your Health data. It has no location access. If you choose a profile picture from your photos, Apple’s photo picker gives Stack only the one photo you pick.",
        "This information stays on your iPhone unless you use one of the features below. iOS protects app data on the device; Stack does not add its own encryption to it. When you export a workout history file (CSV) or a backup file, it goes only where you send it from the share sheet.",
        "To remove it, use Settings → Manage data → Delete all data, or delete the app.",
      ],
    },
    {
      id: "account",
      title: "Your Stack account",
      body: [
        "An account is optional. You need one for Cloud Sync, Moments backup and Circle; the 14 days of free access and a subscription work without one. You sign in with Apple or Google; Stack has no passwords.",
        "**What we receive:** a sign-in token from Apple or Google that contains a stable ID for you at that provider and an email address. With Sign in with Apple you can choose to hide your email, in which case Apple gives us a private relay address. Google’s token can also include your name and profile picture address.",
        "**What we keep:** our sign-in service (Supabase Auth) stores the email address, the provider name and provider ID, and the other details in the token (for Google, this can include your name and profile picture address); when you signed in; and, for each sign-in, the IP address and the device or app details (user agent) it came from. Supabase also keeps a security log of sign-in events, which includes IP addresses, in its own log storage for a short period that Supabase sets; it expires on its own rather than with account deletion. Stack’s own account records hold a random account ID, the provider name and provider ID, a random ID for each iPhone you sign in on, and records of sign-ins and account events. Stack’s own account records do not hold your email or name.",
        "**Why:** to create your account, sign you in, keep your account secure, and stop the same sign-in being used twice. Stack never merges two accounts because their emails match.",
        "When you delete your account and you signed in with Apple, we ask Apple to revoke Stack’s access to your Apple ID. To do that, Stack’s server exchanges a one-time code from the sign-in that confirms the deletion, and keeps the resulting Apple token only until the revocation goes through (it retries for about two days).",
      ],
    },
    {
      id: "cloud-sync",
      title: "Cloud Sync",
      body: [
        "Cloud Sync keeps a copy of your workout history with your Stack account so you can restore it on another iPhone. It is off until you turn it on. Signing in from the Cloud Sync screen, or during setup, turns it on for that iPhone.",
        "**What is copied:** workouts and their exercises and sets, routines, exercise notes, custom exercises, data you imported from Hevy, and your profile (including your name, weekly goal, training days and preferences). Stack also keeps checkpoints: complete copies of your history that are checked after upload, used to restore.",
        "**Why:** to back up your history and keep it the same across your iPhones.",
        "Choosing “Stop backing up” stops new uploads but does not delete what is already in the cloud. To delete your cloud copy, delete your account (see below) or contact us.",
        "Backup copies of the cloud copy are described under [Backup copies](/privacy#backups).",
      ],
    },
    {
      id: "moments",
      title: "Moments (photos)",
      body: [
        "Moments are photos you take with Stack’s own camera during a workout. Stack asks for camera access to take them, to take a profile picture and to scan Circle invitation codes. It asks for permission to add to your Photos only when you tap Save, and never reads your library. Photos are saved without location or other camera metadata.",
        "**Backup (optional):** if you turn on Back up Moments, your photos are copied to Stack’s cloud storage after each workout. They are private to you.",
        "**Sharing with your Circle (optional):** photos are shared only while both Automatically share workouts and Photos are on in Circle’s Sharing settings. Then the photos from this week’s workouts that you share go to your friends, unless you lock a photo. A shared photo is uploaded to Stack’s cloud storage even if Back up Moments is off. Only your friends in Circle can see it, through links that expire after a few minutes. Locking a photo, making its workout private, or removing a friend stops sharing it with them.",
        "**Captions:** a line you write under a photo (up to 120 characters) stays on your iPhone unless that photo is shared with your Circle. While it is shared, the caption is stored with the shared photo and shown to the same friends. When the photo stops being shared, or is locked, deleted or removed, the caption goes with it.",
        "**Removing:** “Remove your Moments from Stack Cloud” stops sharing at once and deletes the photos from our storage after 7 days. Photos on your iPhone are not touched.",
        "**Safety check before sharing:** a photo is checked automatically at the moment you share it with your Circle, and a profile picture when you upload it, before any friend can see it. Stack’s server sends the image itself (never a link, and nothing about you) to OpenAI’s moderation service, which looks for sexual content, graphic violence and self-harm imagery. A photo that is refused is not shown to anyone and stays private on your iPhone; a refused profile picture is not stored. If the check can’t run, the photo waits and is tried again; nothing is shown unchecked. OpenAI’s published terms say it does not use these images to train its models and does not keep content sent to this check. Photos that stay on your iPhone, and photos you only back up, are never checked or sent to OpenAI. When a photo is refused, Stack may send its team an alert that contains no names or content.",
      ],
    },
    {
      id: "circle",
      title: "Circle",
      body: [
        "Circle is an invite-only group of friends. It needs an account and your agreement to the Circle rules.",
        "**What friends see:** your display name and handle always, and your profile picture if you add one. Your Stack and your current week are on by default, and you can turn them off. Your past weeks, weights and reps, photos, routines and a gym playlist link are shared only if you turn them on. When you set up your Circle page, Stack suggests turning on your past weeks, Automatically share workouts, weights and reps, and photos; nothing is shared until you confirm on your page, and you can change each one later in Sharing settings.",
        "**Workouts, one at a time:** each workout is shared or private. When you save a workout, a Share to Circle switch starts from your Automatically share workouts setting, and you choose for that workout. You can change it later from the workout in My Stack (Share to Circle or Make Workout Private). A shared workout shows friends its date, name and exercises, plus its weights and reps if that is on. Which workouts you chose to share is kept on your iPhone. Notes and unfinished workouts are never shared. When you make a workout private or turn a category off, what was shared for it is deleted.",
        "**Profile picture (optional):** you can add one from Your page in Circle by taking a photo or choosing one. Stack crops it square and sends a new small copy (512 × 512 pixels) without location or other camera details to Stack’s cloud storage. It is shown to you, your friends, and someone you have a pending friend request with, through links that expire after a few minutes; never to someone you blocked or who blocked you, or to someone who only looked up your handle or opened your invite. When you replace or remove it, the old picture is deleted from our storage within about 10 minutes.",
        "**Messages:** you and a friend can send each other messages in Circle: a ready-made line, or up to 280 characters of your own, which are checked against a short list of words Circle doesn’t allow. A message can be about a workout one of you shared or a nudge between you, or answer an earlier message. No other person in Circle can read them. For each message we store who sent it to whom, the words or the ready-made line, what it is about, when it was sent and when it was read, and a bolt if the person who received it adds one. Messages are shown for 30 days. If you stop being friends or one of you blocks the other, they are hidden from both of you.",
        "**What we store:** your handle and display name; your profile picture, if you add one; your sharing settings; invitations (we store a scrambled form of the invite code, never the code itself; invites expire after 7 days); friend requests, friendships and blocks; what you chose to share; nudges (a fixed phrase, or up to 80 characters you write yourself, checked against a short list of words Circle doesn’t allow), messages, captions on photos you share, and bolts (reactions); and the date and time of each.",
        "**Why:** to run Circle and show your friends what you chose to share.",
        "A previous handle is held for 30 days after you change it, so nobody else can take it straight away.",
      ],
    },
    {
      id: "reports",
      title: "Reports, blocking and moderation",
      body: [
        "You can report a person, a photo, a workout, a Circle page, or a message, nudge or reply you received, and block anyone. To report a single message, nudge or reply, touch and hold it and choose Report. A report stores who reported whom, what kind of thing was reported, the reason you picked, an optional note of up to 300 characters, and a small record of what was reported so we can review it: the handle and display name; a reference to the photo or workout; the words of the nudge or message, what it was about and when it was sent; or, when a person is reported, their profile picture and up to 20 of the most recent messages that person sent you in the last 30 days. A message or nudge you report disappears from your Circle at once; the person who sent it is not told. Reporting a photo covers its caption.",
        "We review reports to keep Circle safe and to enforce the Terms of Use. We may hide content, delete a reported message, remove a profile picture, and restrict an account’s access to Circle. A restricted account’s profile picture is hidden. The person you report is not told who reported them. Stack may send its team an alert that a new report arrived; the alert contains no names or content.",
        "To keep reporting possible after someone leaves your circle, we note who has seen whom in Circle (an ended friendship, an opened invite, a handle you looked up) for 180 days. We also keep the date you agreed to the Circle rules and which version you agreed to, a record of content we removed so it can’t be shared again, and any restriction on an account. Handles, display names, workout names, page names, and nudges and messages you write are checked against a short list of words Circle doesn’t allow.",
        "Resolved reports, including the record of what was reported and any message words kept with them, are deleted 180 days after they are resolved. If you delete your account, reports you made are kept without the link to you, and reports about you are closed: the link to you, the record of what was reported and the notes are cleared, and only a reference to the reported photo or workout stays until the report is deleted 180 days after it closed.",
      ],
    },
    {
      id: "subscription",
      title: "Free access and subscription",
      body: [
        "Stack on the App Store includes 14 days of free access and an optional subscription. Beta test builds from TestFlight may include neither; they sell nothing.",
        "**14 days of free access:** your 14 days of full access start when you finish your first workout. Stack keeps the date they started on your iPhone, in the iPhone’s Keychain, which iOS can keep after the app is deleted so the 14 days aren’t restarted by reinstalling. If you are signed in, the same date is kept with your Stack account. No payment details are needed and nothing is charged when the 14 days end.",
        "**Buying a subscription:** Apple sells and bills the subscription through your Apple Account. Stack never receives your card, bank or billing details.",
        "**What Stack receives:** Stack uses RevenueCat, a subscription service, to read your purchase status from Apple. RevenueCat and Stack’s servers hold which plan you bought, when it started and when it renews or ends, whether it will renew, whether there is a billing problem, cancellation or refund, and Apple’s identifiers for the purchase. This is linked to your Stack account ID if you are signed in, and otherwise to a random ID made for this copy of the app. RevenueCat’s code in the app also sends app and device details such as app version, iOS version and language, and RevenueCat sees your IP address when the app connects to it.",
        "**Why:** to open Stack while your subscription is active, to restore it on another iPhone or after reinstalling, and to handle renewals, cancellations and refunds correctly.",
        "Stack’s servers keep a log of subscription events (IDs, type, time and result; no price and no email) for 90 days.",
        "Deleting your Stack account deletes its subscription record from Stack’s servers and asks RevenueCat to delete its record of you. **It does not cancel a subscription with Apple.** Cancel in iPhone Settings → your name → Subscriptions, or in Stack: Settings → Subscription → Manage subscription. Apple keeps its own purchase records under Apple’s privacy policy.",
      ],
    },
    {
      id: "ai",
      title: "AI features",
      body: [
        "Two optional features use an AI model to write or read text for you. Neither sends anything until you allow AI features in the app; one choice covers both. You can withdraw it at any time in Settings → Manage data → AI features. Turning it off stops all later requests at once and deletes AI-written Highlights from your iPhone. Your choice is stored on your iPhone.",
        "**Paste my routine:** the text you paste, exactly as you wrote it, and nothing else from your account or workouts. Stack’s routine server sends it to OpenRouter, an AI service, which passes it to the model provider (currently Google’s Gemini model, run by Google), to turn it into workouts you review before anything is saved.",
        "**Highlights:** short summaries Stack writes on your iPhone about your recent lifts and records (exercise and workout names, weights, reps and dates) and your weight unit, with a random code for your iPhone that limits how often it asks. Not your full history, your name, your notes, your photos or your account. Stack’s server sends them to OpenRouter, which passes them to the model provider (currently a DeepSeek model, run by one of the zero data retention hosting providers OpenRouter chooses for each request). Stack checks every sentence against your workouts before showing it.",
        "Stack does not use this to identify you. Stack’s server does not store the text or summaries; its logs keep sizes, timings, token counts and error codes, a scrambled form of the Highlights code, and sometimes an exercise name when a highlight is rejected. We ask OpenRouter to send requests only to model providers that don’t train on what you send and don’t keep it after answering (OpenRouter’s zero data retention providers). One exception: for Google’s Gemini model, Google may keep a request its safety systems flag, for up to 90 days, only to detect and prevent abuse and never for training. OpenRouter doesn’t store the text of requests or answers, and Stack’s OpenRouter account does not allow it to use them to improve its product; it keeps request metadata (such as time, model, size and token counts).",
        "Models can change; this policy names the current ones. AI output can be wrong; check it before you use it.",
        "Separately, the automatic safety check of photos you share in Circle and of profile pictures uses OpenAI’s moderation service. It is a safety measure, not one of these features, and is described under [Moments (photos)](/privacy#moments).",
      ],
    },
    {
      id: "analytics",
      title: "Usage analytics",
      body: [
        "Stack uses PostHog, hosted in the EU, to understand how the app is used. Analytics are optional and off unless you turn them on in Settings → Manage data → Share anonymous usage data. Until you do, nothing is sent to PostHog. You can turn it off again at any time, which stops all later events.",
        "**What is sent:** which screens you open (by screen type, never by what is on them) and which features you use: that setup was finished, that a workout was started, finished, discarded or logged for a past day (with how it was started and whether it was tracked or quick, nothing else about it), a routine created, a photo taken, a share card copied, an invite link shared or accepted, Cloud Sync turned on, an Explore or shared workout opened, started, finished or saved (by the fixed name Stack gives it), a workout shared or asked for in Circle, and app reliability problems. Each event carries the app version and a random ID created on your iPhone. The PostHog code also adds device and app details such as iPhone model, iOS version, language and time zone.",
        "**What is not sent:** your name, email, account ID, exercise names, weights, notes, photos or friends; how long a workout took, how hard it was, or how many exercises or sets it had; or the address of a link you opened Stack from, an invitation code or a shared routine. Events are not linked to your Stack account. PostHog does not create a profile for you, screen recording is off, and PostHog is set not to look up a location from IP addresses and to discard them.",
        "PostHog keeps events for up to 1 year. Because they are not linked to you, we cannot find or delete a particular person’s events.",
      ],
    },
    {
      id: "crashes",
      title: "Crash reports",
      body: [
        "Stack has no crash-reporting service of its own. If you share analytics with app developers in iOS Settings, Apple may send us crash reports and diagnostics; Apple decides what they contain. When Stack closes unexpectedly, it notes this on your iPhone and may send a reliability event that carries no personal details (see Usage analytics).",
      ],
    },
    {
      id: "notifications",
      title: "Reminders, Live Activities and widgets",
      body: [
        "Workout reminders are scheduled on your iPhone; Stack does not use push notifications and has no push token for your device. Live Activities and widgets are drawn on your iPhone from data already there.",
      ],
    },
    {
      id: "imports",
      title: "Importing from Hevy",
      body: [
        "You import from Hevy with an export file you download from Hevy yourself. Stack reads the file on your iPhone; it is not sent to Stack’s servers, and Stack does not connect to your Hevy account. Imported workouts are then stored like any other workout.",
      ],
    },
    {
      id: "share-links",
      title: "Shared routine links",
      body: [
        `When you share a routine as a link, Stack uploads the routine’s name, workout names, exercise names and any custom exercises to Stack’s routine server, which creates a link at liftwithstack.com/r/…. The link does not include your name or account. **Anyone who has the link can see the routine.** Links do not expire and are not connected to your account, so deleting your account does not remove them. To remove a link, send it to ${CONTACT} and we will take it down. Share a routine as a link only if you’re happy for anyone with the link to see it.`,
      ],
    },
    {
      id: "chatgpt",
      title: "Stack in ChatGPT",
      body: [
        "Stack in ChatGPT is an optional plugin you can use in ChatGPT to plan a routine and open it in Stack. It needs no Stack account, and it can’t see your Stack account, your workouts or anything on your iPhone.",
        { list: [
          "**What Stack receives.** When ChatGPT uses the plugin, it sends Stack’s server the routine it is building (the routine and workout names, exercises, sets, reps or seconds, rest, supersets and, if you mentioned it, the equipment you have) or the words it is searching Stack’s exercise library for. Stack does not receive your conversation, your name or your ChatGPT account details. Don’t put personal details in a routine’s name.",
          "**What Stack keeps.** Nothing. The server checks the routine, prepares the card and answers; it does not store routines or searches. Its logs record only the kind of request, the tool used, the result and how long it took: never a routine, search words or an IP address.",
          "**Exercise pictures.** The card loads exercise pictures from mcp.liftwithstack.com, so that server receives your device’s IP address and browser details, like any website. Stack does not log them. Railway, which hosts the server, keeps standard server logs (see How long we keep data).",
          "**Build my routine.** The routine travels inside the link (liftwithstack.com/r/…), not on Stack’s servers. On an iPhone with Stack, the link opens Stack directly, and Stack saves the routine only when you tap Add to My Routines. Opened in a browser, liftwithstack.com shows the routine from the link without storing it; because the link contains the routine, it can appear in standard hosting logs (Vercel, Railway). Anyone you give the link to can see the routine.",
          "**ChatGPT.** ChatGPT is run by OpenAI. Your conversation, and what ChatGPT does with it, is covered by OpenAI’s privacy policy, not this one.",
        ] },
      ],
    },
    {
      id: "videos",
      title: "Exercise form videos",
      body: [
        "Some exercises have a short demonstration video from YouTube. When you open an exercise that has one, Stack loads the video’s preview image and YouTube’s player in the background so it starts quickly; the video plays when you tap Check form. YouTube (Google) receives your IP address and device details when this happens, under Google’s privacy policy. Stack uses YouTube’s privacy-enhanced mode.",
      ],
    },
    {
      id: "website",
      title: "Our website",
      body: [
        "liftwithstack.com is hosted by Vercel and uses no cookies, analytics or forms. Vercel keeps standard server logs (such as IP address, time and page requested) to run and protect the site, for the periods set out in Vercel’s privacy policy.",
        "The demonstration video on the home page loads from YouTube only when you press play.",
      ],
    },
    {
      id: "backups",
      title: "Backup copies",
      body: [
        "We keep encrypted backup copies of what Stack’s servers hold, so we can recover from a failure: the account database (accounts and sign-in records, Cloud Sync copies, Circle, reports and subscription status), photos and profile pictures in cloud storage, and shared routine links. Nothing that exists only on your iPhone is in them.",
        "Backups are encrypted before they leave our systems and are stored with Cloudflare (R2 storage) in its Asia-Pacific region. Each backup is deleted within 35 days. Backup copies of photos are stored once and shared between backups; a photo’s copy is deleted once no remaining backup includes it, which happens at the next backup after that.",
        "Supabase, our database provider, also makes its own daily backup of the database and keeps each one for 7 days. These do not include photos.",
        "When you delete your account, your data leaves the live systems as described under Deleting your account and data, and drops out of the backups as they are deleted, within 35 days; backup copies of photos follow at the next backup after that. If we ever restore from a backup, we delete again anything that was deleted after the backup was made, before the restored systems are used.",
      ],
    },
    {
      id: "providers",
      title: "Service providers and where data is processed",
      body: [
        "We use these providers to run Stack. They process data on our behalf, for the purposes in this policy.",
        { table: {
          head: ["Provider", "What for", "Where"],
          rows: [
            ["Supabase", "Sign-in, account database, Cloud Sync, Circle, Moments and profile picture storage", "India (Mumbai)"],
            ["Cloudflare (R2 storage)", "Encrypted backup copies", "Asia-Pacific"],
            ["Railway", "Stack’s API servers", "Singapore"],
            ["Railway", "Routine import, Highlights, shared routine links, Stack in ChatGPT", "United States (West)"],
            ["OpenRouter and the AI model provider (currently Google and DeepSeek models)", "AI features, after you allow them", "OpenRouter: United States. Gemini: Google’s locations. DeepSeek: wherever the hosting provider OpenRouter chooses runs, in the United States or other countries"],
            ["OpenAI", "Safety check of photos you share in Circle and of profile pictures", "United States"],
            ["RevenueCat", "Subscription status", "United States"],
            ["PostHog", "Usage analytics", "European Union (Germany)"],
            ["Apple", "Sign in with Apple, app distribution, subscription payments, crash reports you allow", "Apple’s locations"],
            ["Google", "Google sign-in; YouTube form videos", "Google’s locations"],
            ["Vercel", "Hosting liftwithstack.com", "Vercel’s global network (Vercel is based in the United States)"],
          ],
        } },
        "Spotify receives data only when you open a playlist link. Apple handles subscription payments under its own privacy policy.",
      ],
    },
    {
      id: "transfers",
      title: "International transfers",
      body: [
        "Your data may be processed in countries other than yours, including India, Singapore, the United States and the EU, and, for AI features, other countries where the AI hosting providers run.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep data",
      body: [{ table: {
        head: ["Data", "Kept"],
        rows: [
          ["On your iPhone", "Until you delete it, use Delete all data, or delete the app"],
          ["Account, sign-in records, Cloud Sync copies and checkpoints, Circle", "Until you delete your account, then deleted within 7 days"],
          ["Moments in the cloud", "Until you remove them (then 7 days) or delete your account"],
          ["What you share in Circle", "Until you turn that category off, unshare it, make the workout private, or delete your account"],
          ["Profile picture", "Until you replace or remove it, choose Stop sharing from this iPhone on Your page, or delete your account; then deleted from storage within about 10 minutes (account deletion: within 7 days)"],
          ["Old handle", "30 days after you change it"],
          ["Circle invites", "Expire after 7 days; deleted 30 days after that"],
          ["Nudges", "Shown for 24 hours; deleted within 3 days"],
          ["Circle messages", "Shown for 30 days. After that, deleted the next time a message is sent between the two of you, or when either of you deletes their account"],
          ["Photo captions shared in Circle", "Until the photo stops being shared, is locked, deleted or removed, or you delete your account"],
          ["Reports, with the record of what was reported (including message words)", "180 days after they are resolved; the record is cleared at once if the reported account is deleted"],
          ["Who has seen whom in Circle (for reporting only)", "180 days"],
          ["A restriction on an account’s Circle access", "While it applies; deleted 180 days after it is lifted, or when the account is deleted"],
          ["Record of content removed after a report", "Until the account that shared it is deleted"],
          ["Apple token during account deletion", "Until revoked, about two days at most"],
          ["Record that an account was deleted", "Account ID, the sign-in service’s user IDs, dates and the Apple revocation result only, kept so a deleted account stays deleted if we restore our systems"],
          ["Start date of your 14 days of free access", "On your iPhone until you erase it (it can stay after the app is deleted); with your account until you delete the account"],
          ["Subscription status", "On Stack’s servers and at RevenueCat until you delete your account"],
          ["Subscription event log", "90 days"],
          ["Shared routine links", "Until you ask us to remove one"],
          ["Backup copies", "Up to 35 days; photo copies until the next backup after that"],
          ["Stack in ChatGPT", "Routines and searches are not stored. Request logs (no routine, search words or IP address): as Server logs below"],
          ["Usage analytics", "Up to 1 year"],
          ["Server logs", "Stack’s servers (Railway): up to 90 days. Website (Vercel): as set out in Vercel’s privacy policy"],
        ],
      } }],
    },
    {
      id: "delete",
      title: "Deleting your account and data",
      body: [
        "**Delete your account:** in Stack, go to Settings → Account → Delete account. You’ll be asked to sign in again first. Deletion is permanent.",
        "Your account stops working at once. Within 7 days (usually within an hour) we delete your account and sign-in records, Cloud Sync copies and checkpoints, your Circle profile and profile picture, friends, requests, nudges, messages (those you sent and those sent to you, so they also leave your friends’ conversations), bolts and what you shared, including captions, photos you backed up, and your subscription record (we also ask RevenueCat to delete its record of you). If you signed in with Apple, we also revoke Stack’s access to your Apple ID. We keep a record of the account ID, the sign-in service’s user IDs, the dates and whether Apple confirmed the revocation, with no name, email or content, so the account stays deleted if we ever restore our systems. Reports you made and reports about you are kept for up to 180 days as described under Reports, blocking and moderation. Encrypted backup copies made before the deletion expire within 35 days (see [Backup copies](/privacy#backups)).",
        "Not covered by account deletion: usage analytics (not linked to you), shared routine links (not linked to your account; ask us to remove one), AI request metadata held by OpenRouter, and a subscription with Apple, which you cancel in iPhone Settings → your name → Subscriptions.",
        "Workouts and photos on your iPhone are not deleted with your account. Remove them with Settings → Manage data → Delete all data.",
        `You can also ask us to delete your data by contacting ${CONTACT}.`,
      ],
    },
    {
      id: "security",
      title: "Security",
      body: [
        "Data between the app, Stack’s servers and our providers travels over encrypted connections (HTTPS/TLS). Supabase states that it encrypts stored data. Stack’s database is closed to direct access from the app, every request is checked against your account, and shared photos are reached only through links that expire within minutes. Photos, messages and workouts stored on Stack’s servers are not end-to-end encrypted. We open a stored photo or message only to review a report, to help when you ask us to, or when the law requires it. No system is perfectly secure; if a breach affects you, we will tell you as the law requires.",
      ],
    },
    {
      id: "rights",
      title: "Your choices and rights",
      body: [
        "In the app you can: use Stack without an account; manage or cancel a subscription; turn Cloud Sync, Moments backup and each Circle sharing category on or off; withdraw AI consent; turn analytics on or off; export your history; and delete your account and your data.",
        `Depending on where you live, you may have the right to access, correct, delete or receive a copy of your personal information, to object to or restrict some processing, and to withdraw consent. To make a request, contact ${CONTACT}. We may need to confirm the request comes from you, for example by asking you to send it while signed in. You can also complain to your local data protection authority.`,
        "We do not sell your personal information or share it for cross-context behavioural advertising, and Stack does not track you across other companies’ apps or websites.",
      ],
    },
    {
      id: "children",
      title: "Children",
      body: [
        `Stack is not meant for children under ${AGE}, and we do not knowingly collect their personal information. If you believe a child has given us information, contact us and we will delete it.`,
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "We will update this page when Stack changes how it handles data, and change the date at the top. If a change is significant, we will tell you in the app before it takes effect.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: [
        `${OPERATOR_NAME}. Email: ${CONTACT}. For help with the app, see [Support](/support).`,
      ],
    },
  ],
};

export const TERMS: LegalDocument = {
  path: "/terms",
  eyebrow: "TERMS OF USE",
  h1: "Terms of Use",
  title: "Terms of Use — Stack (liftwithstack.com)",
  description: "The terms for using Stack, including the 14 days of free access and the subscription, Circle’s rules, AI features, and how accounts are ended.",
  updated: TERMS_VERSION,
  lead: [
    `These terms are an agreement between you and ${OPERATOR_NAME}, the individual developer who makes and runs Stack (“Stack”, “we”, “us”), for the Stack (liftwithstack.com) iPhone app, its online features and liftwithstack.com. By using Stack you agree to them. If you don’t agree, don’t use Stack.`,
    "Our [Privacy Policy](/privacy) explains how we handle your information.",
  ],
  sections: [
    {
      id: "eligibility",
      title: "Who can use Stack",
      body: [
        `You must be at least ${AGE} years old to use Stack, and old enough to agree to these terms where you live. If you use Stack on behalf of someone else, you confirm you’re allowed to.`,
      ],
    },
    {
      id: "account",
      title: "Your account",
      body: [
        "You can use Stack without an account, including the 14 days of free access and a subscription. Cloud Sync, Moments backup and Circle need one, created with Sign in with Apple or Google. Keep access to that sign-in secure; you’re responsible for what happens in your account. Tell us if you think someone else is using it.",
      ],
    },
    {
      id: "use",
      title: "Acceptable use",
      body: [
        "You agree not to:",
        { list: [
          "break the law, or use Stack to harm, deceive or exploit anyone",
          "post or share content you don’t have the right to share, or that infringes someone else’s rights",
          "try to access accounts, data or systems that aren’t yours, or get around limits, security or moderation",
          "interfere with Stack, overload it, or use bots, scraping or automated access",
          "copy, reverse engineer or resell Stack, except where the law allows it",
          "use Stack’s AI features to produce content that breaks these terms",
        ] },
      ],
    },
    {
      id: "circle",
      title: "Circle rules",
      body: [
        "Circle is for friends who train together. To use it, you agree to these rules. They apply to everything you share or send in Circle, including photos, captions, nudges and messages:",
        { list: [
          "Add only people you know.",
          "Be respectful.",
          "No harassment, bullying, threats or hate.",
          "No sexual, violent or otherwise objectionable content.",
          "No spam, and no pretending to be someone else.",
          "Share photos only of yourself, or of people who agreed to it.",
        ] },
        "**Stack has zero tolerance for objectionable content and abusive users.** Photos are checked automatically before they are shared, and a photo that fails the check is not shared. We remove content that breaks these rules and suspend or end the accounts that post it. You can report or block anyone, at any time.",
      ],
    },
    {
      id: "reporting",
      title: "Reporting and moderation",
      body: [
        "You can report a person, photo, workout or Circle page from the “…” menu where it appears, and block anyone. To report a message, nudge or reply, touch and hold it and choose Report; you can also report or block the person who sent it. See [Support](/support#report) for the steps. We review reports within 24 hours and remove content and suspend accounts that break the Circle rules. [CONFIRM: 24-hour review commitment, with cover when wik is unavailable]",
        "We may review reported content, hide or remove content, restrict an account’s access to Circle, or suspend or end an account, with or without notice, when we reasonably believe it breaks these terms or the law, or puts someone at risk. We may keep records of reports as described in the Privacy Policy. If you think we made a mistake, contact us.",
      ],
    },
    {
      id: "content",
      title: "Your content",
      body: [
        "Your workouts, notes, photos, routines, names and anything else you add to Stack stay yours.",
        "You give Stack a limited licence to store, copy, process and display your content only as needed to run Stack for you: for example to sync it, back it up, show it to the friends you choose, create a shared routine link you ask for, or send text to an AI feature you use. The licence is worldwide and free of charge, and ends when you delete the content or your account, except for copies you shared with others (such as a routine link) and copies we must keep by law.",
        "You confirm you have the rights to what you share, and that sharing it doesn’t break these terms.",
      ],
    },
    {
      id: "ai",
      title: "AI features",
      body: [
        "Paste my routine and Highlights use AI models run by other companies, and only after you allow it. AI output can be incomplete or wrong. Check imported routines and highlights before you rely on them, and especially before you lift. You can turn AI features off in Settings → Manage data → AI features.",
      ],
    },
    {
      id: "chatgpt",
      title: "Stack in ChatGPT",
      body: [
        "Stack in ChatGPT lets ChatGPT build a routine from Stack’s exercise library and open it in Stack. ChatGPT’s suggestions come from OpenAI’s model, not from Stack, and can be incomplete or wrong. Check a routine before you add it and before you lift. Nothing is saved in Stack until you tap Add to My Routines. Your use of ChatGPT is governed by OpenAI’s terms.",
      ],
    },
    {
      id: "health",
      title: "Training and health",
      body: [
        "Stack is a training log and planning tool. It is not medical advice and does not replace a doctor, physiotherapist or qualified coach. Plans, suggested weights, videos and highlights are general information. Check with a professional before starting a new training plan, especially if you have an injury or health condition. Stop if something hurts. You train at your own risk.",
      ],
    },
    {
      id: "ip",
      title: "Stack’s rights",
      body: [
        "Stack, its design, code, Your Stack visuals, exercise illustrations and name belong to us or our licensors. We give you a personal, non-transferable licence to use the app on Apple devices you own or control, under these terms and Apple’s Usage Rules. Exercise videos belong to their creators, are provided by YouTube and are shown through YouTube’s player. Your use of them is subject to [YouTube’s Terms of Service](https://www.youtube.com/t/terms).",
      ],
    },
    {
      id: "third-party",
      title: "Other services",
      body: [
        "Stack works with services run by others: Apple and Google for sign-in, Apple for subscription payments, YouTube for videos, Spotify for playlist links, and the providers named in the Privacy Policy. Stack can read an export file from Hevy but is not connected to Hevy. Their own terms apply to your use of them, and we are not responsible for them.",
      ],
    },
    {
      id: "apple",
      title: "Apple",
      body: [
        "These terms are between you and Stack, not Apple. Apple is not responsible for Stack or its content, has no obligation to provide maintenance or support, and is not responsible for any claims relating to Stack (including product liability, legal or regulatory claims, or intellectual property claims). If Stack fails to conform to any applicable warranty, you may notify Apple, and Apple may refund the purchase price, if any; to the extent permitted by law, Apple has no other warranty obligation. You confirm you are not in a country subject to a US Government embargo or listed on a US Government list of prohibited or restricted parties. Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them against you.",
      ],
    },
    {
      id: "subscriptions",
      title: "Free access and subscription",
      body: [
        "This section applies to Stack from the App Store. Beta test builds from TestFlight may include neither free access nor a subscription; they sell nothing.",
        "**14 days of free access.** You get 14 days of full access. This free access starts when you finish your first workout, not when you install Stack. You don’t give payment details, and **nothing is charged when it ends**: no subscription starts on its own. This is access Stack gives you itself. It is not an App Store free trial or introductory offer, so there is nothing to cancel, and it is meant to be used once per person.",
        "**After the 14 days.** Starting a new workout needs a subscription. Everything you have logged stays yours and stays open without one: your history, Progress, My Stack, routines, Circle, export, and deleting your data or account. A workout you started before your access ended can be finished and saved.",
        "**Plans and price.** Stack offers a monthly and an annual subscription. The price, in your currency and including any tax Apple collects, is shown in the app before you buy. A subscription gives full access to Stack for as long as it is active.",
        "**Payment and automatic renewal.** Payment is charged to your Apple Account when you confirm the purchase. The subscription renews automatically for the same period at the then-current price unless you cancel at least 24 hours before the current period ends. Your Apple Account is charged for the renewal within the 24 hours before the period ends.",
        "**Subscribing during the 14 days.** You don’t need to subscribe during your free access. If you choose to, from Settings → Subscription, billing starts that day and the free days you had left end.",
        "**Cancelling.** Cancel any time in iPhone Settings → your name → Subscriptions, or in Stack: Settings → Subscription → Manage subscription. You keep access until the end of the period you paid for. Deleting the app or your Stack account does **not** cancel a subscription.",
        "**Refunds.** Apple handles payments and refunds under its own policies. Ask for a refund at [reportaproblem.apple.com](https://reportaproblem.apple.com). Stack can’t issue refunds for App Store purchases.",
        "**Restoring a purchase.** On a new iPhone or after reinstalling, sign in to the same Stack account if you used one, or tap Restore purchases in Settings → Subscription. A purchase belongs to the Apple Account that paid for it and unlocks Stack for one person: restoring it under a different Stack account moves it to that account.",
        "**If a payment fails.** Apple may retry the payment for a time. Access ends if the payment isn’t completed.",
        "**Price changes.** If the price of your subscription goes up, Apple tells you in advance and, where the law requires it, asks you to agree first. If you don’t agree, the subscription ends at the end of the period you paid for.",
        "**Changes.** We may change what Stack includes or stop offering subscriptions. If we stop, we will tell you in the app and your subscription will not renew.",
        "How subscription information is handled is in the [Privacy Policy](/privacy#subscription).",
      ],
    },
    {
      id: "ending",
      title: "Ending your use, and deleting your account",
      body: [
        "You can stop using Stack at any time. You can delete your account in Settings → Account → Delete account; the [Privacy Policy](/privacy#delete) explains what is deleted and when. Data on your iPhone stays until you remove it. If you have a subscription, cancel it with Apple as well; deleting your account does not cancel it.",
        "We may suspend or end your access to online features if you break these terms, if the law requires it, or if we stop offering a feature. Where reasonable, we will tell you first and give you a chance to export your data.",
      ],
    },
    {
      id: "changes-to-stack",
      title: "Changes to Stack",
      body: [
        "Stack is being developed and some features are new. We may add, change or remove features. We try to keep your data safe through changes, but please keep your own exports or backups of anything important.",
      ],
    },
    {
      id: "disclaimers",
      title: "Disclaimers",
      body: [
        "To the extent the law allows, Stack is provided “as is” and “as available”, without warranties of any kind, including that it will be error-free, uninterrupted, or that data will never be lost. Nothing in these terms limits rights you have under consumer law that cannot be limited.",
      ],
    },
    {
      id: "liability",
      title: "Limitation of liability",
      body: [
        "To the extent the law allows, Stack is not liable for indirect or consequential losses, lost data or lost profits, or for injury from training. Nothing limits liability for death or personal injury caused by our negligence, for fraud, or anything else that cannot be limited by law.",
      ],
    },
    {
      id: "law",
      title: "Governing law and disputes",
      body: [
        "If you have a problem with Stack, contact us first and we will try to resolve it. Nothing in these terms takes away rights you have under the law where you live, including the right to bring a claim in your local courts.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: [
        "We may update these terms. We will change the date at the top and, for significant changes, tell you in the app before they take effect. If you keep using Stack after that, the new terms apply.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: [
        `${OPERATOR_NAME}. Email: ${CONTACT}. Help with the app: [Support](/support).`,
      ],
    },
  ],
};

export const SUPPORT: LegalDocument = {
  path: "/support",
  eyebrow: "SUPPORT",
  h1: "Support",
  title: "Support — Stack (liftwithstack.com)",
  description: "Get help with Stack: your free access and subscription, reporting someone in Circle, deleting your account, AI features and data requests.",
  updated: SUPPORT_UPDATED,
  lead: [
    "Help with Stack (liftwithstack.com): how to manage a subscription, report someone in Circle, delete your account or data, manage AI features and analytics, and contact us.",
  ],
  sections: [
    {
      id: "contact",
      title: "Get help",
      body: [
        `Email ${CONTACT}. Tell us what happened and which iPhone and iOS version you use. Please don’t send passwords, API keys or photos of other people.`,
        "We aim to reply within 7 days. Reports made in the app about abusive or unsafe content are reviewed within 24 hours. [CONFIRM: 24-hour review commitment, with cover when wik is unavailable]",
      ],
    },
    {
      id: "subscription",
      title: "Free access and subscription",
      body: [
        "Your 14 days of free access start when you finish your first workout. Nothing is charged when they end, and no subscription starts on its own. After that, starting a new workout needs a subscription; everything you have logged stays open. See your days left or your plan in Settings → Subscription.",
        "**Subscribe:** Settings → Subscription → Choose a plan. Apple shows the price and takes the payment.",
        "**Cancel or change plan:** Settings → Subscription → Manage subscription, or iPhone Settings → your name → Subscriptions. You keep access until the end of the period you paid for. Deleting the app or your account does not cancel a subscription.",
        "**Restore a purchase:** on a new iPhone or after reinstalling, sign in to the same Stack account if you used one, or tap Settings → Subscription → Restore purchases. Use the Apple Account that paid.",
        "**Refunds:** Apple handles refunds. Ask at [reportaproblem.apple.com](https://reportaproblem.apple.com).",
        `**Something looks wrong:** in Settings → Subscription, tap Copy support details and send them to ${CONTACT}. They contain no payment details.`,
        "The full terms are in the [Terms of Use](/terms#subscriptions).",
      ],
    },
    {
      id: "report",
      title: "Report someone in Circle",
      body: [
        "You can report a person, a photo, a workout, a Circle page, or a message, nudge or reply you received. The person isn’t told who reported them.",
        { steps: [
          "A person: in Circle, tap your friend, then “…” at the top right → Report. Or Circle → Sharing settings → Your circle → tap the friend → Report.",
          "A photo: open it, then “…” → Report photo. In a photo grid, touch and hold the photo → Report Photo.",
          "A workout: on the This Week card, “…” → Report workout, or open the workout → “…” → Report workout.",
          "A message, nudge or reply: touch and hold it, then choose Report.",
          "A friend request or invite: the request’s “…” → Report, or Report on the invite screen.",
          "Pick a reason, add a note if you like (up to 300 characters), and send. You can block the person at the same time.",
        ] },
        "A photo, message or nudge you report disappears from your view straight away. We review every report within 24 hours. Content that breaks the [Circle rules](/terms#circle) is removed and the account that posted it is suspended. [CONFIRM: 24-hour review commitment, with cover when wik is unavailable]",
      ],
    },
    {
      id: "safety",
      title: "Community and safety",
      body: [
        "Circle is for friends who train together, and Stack has zero tolerance for harassment, hate, sexual or violent content, spam and impersonation. Read the [Circle rules](/terms#circle) any time in the app: Circle → Sharing settings → Safety → Circle rules.",
        "**Block someone:** tap the friend → “…” → Block, or Circle → Sharing settings → Your circle → tap the friend → Block. Blocking removes them from your circle, cancels requests between you, deletes their nudges and hides the messages between you; they can’t find you, send you a request or use your invite. Unblock in Circle → Sharing settings → Blocked.",
        "**Leave someone’s circle:** tap the friend → “…” → Remove from circle.",
        "**Your profile picture:** on Your page in Circle, tap your picture → Take photo, Choose photo or Remove picture. To report someone’s picture, report the person.",
        "**Keep a workout to yourself:** when you save a workout, turn off Share to Circle. For a workout you already saved, open it in My Stack → Make Workout Private. Circle → Sharing settings → Automatically share workouts sets where new workouts start.",
        "If your Circle access was restricted after a report and you think it’s a mistake, contact us.",
        "If someone is in danger, contact your local emergency services first.",
      ],
    },
    {
      id: "delete-account",
      title: "Delete your account",
      body: [
        { steps: [
          "Open Stack and go to Settings → Account.",
          "Tap Delete account and confirm.",
          "Sign in again when asked. This confirms it’s you.",
        ] },
        "Your account stops working at once, and we delete what we hold for it within 7 days, usually within an hour. Workouts and photos on your iPhone stay until you delete them. See the [Privacy Policy](/privacy#delete) for the details.",
        `Can’t open the app? Email ${CONTACT} from the email linked to your sign-in, and we’ll help.`,
      ],
    },
    {
      id: "delete-device",
      title: "Delete data on your iPhone",
      body: [
        "Settings → Manage data → Delete all data removes Stack’s data from this iPhone and returns to setup. Export a backup first if you want to keep anything. Deleting the app also removes it.",
      ],
    },
    {
      id: "ai",
      title: "AI features",
      body: [
        "Paste my routine and Highlights use an AI model. Stack asks before sending anything, and explains what is sent and to whom.",
        "**Withdraw consent:** Settings → Manage data → AI features, then turn off Allow AI features. Nothing more is sent, requests in progress are cancelled, and AI-written Highlights are deleted from your iPhone. Everything else in Stack works the same.",
        "AI can be wrong. Check imported routines and highlights before you use them.",
      ],
    },
    {
      id: "chatgpt",
      title: "Stack in ChatGPT",
      body: [
        "In ChatGPT, ask for a routine for Stack. ChatGPT shows it on Stack’s card; change it by asking or by tapping the card, then tap Build my routine. On an iPhone with Stack, Stack opens with the routine ready to add. On a computer, the link shows the routine; open the same link on your iPhone to add it.",
        "It needs no Stack account and can’t see your workouts. To stop using it, disconnect Stack in ChatGPT’s settings. Questions or a routine that came out wrong: email us and include the link.",
      ],
    },
    {
      id: "analytics",
      title: "Usage data",
      body: [
        "Usage data is sent only if you turned it on. To stop, turn off Settings → Manage data → Share anonymous usage data.",
      ],
    },
    {
      id: "requests",
      title: "Data requests",
      body: [
        `To ask for a copy of your data, a correction, or deletion, email ${CONTACT}. You can export your workout history any time in Settings → Manage data → Export workout history.`,
        `To take down a shared routine link, email the link to ${CONTACT}.`,
      ],
    },
    {
      id: "legal",
      title: "Legal",
      body: [
        "[Privacy Policy](/privacy) · [Terms of Use](/terms)",
      ],
    },
  ],
};

export const LEGAL_DOCUMENTS = [PRIVACY, TERMS, SUPPORT] as const;

/** "18 November 2026" */
export function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
