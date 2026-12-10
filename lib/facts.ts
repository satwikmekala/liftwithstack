import { isShown } from "@/lib/availability";
import { COMMERCE, yearlySaving } from "@/lib/commerce";
import { GUIDES } from "@/lib/guides";
import { PRIVACY_POLICY_VERSION, SUPPORT_UPDATED, TERMS_VERSION } from "@/lib/legal";
import { INSTAGRAM_URL, SITE_URL } from "@/lib/site";

/**
 * What is true of Stack today, in plain sentences. One source for the About page, the structured
 * data and /llms.txt, so a search engine or an assistant reads the same facts wherever it looks.
 * Only claims the current beta supports belong here; anything still rolling out is marked as such.
 * The trial and prices come from lib/commerce.ts and appear only while lib/availability.ts marks
 * pricing public. `**word**` marks a product term to set in bold.
 */
export const FACTS_UPDATED = "2026-12-10";
export const FACTS_UPDATED_LONG = "10 December 2026";

/** The maker's name and the one official address. "Stack" alone is shared by other apps, so the
 * site pairs the name with liftwithstack.com (also the Instagram handle) wherever machines read it. */
export const NAME = "Stack (liftwithstack.com)";
export const OFFICIAL = "www.liftwithstack.com";

export const TITLE = "Stack — Workout Tracker & Strength Training App for iPhone";
/** The search snippet: under 160 characters, so results show it whole. */
export const META_DESCRIPTION = "Plan your workouts, log your lifts, track your strength and train with friends. Every workout becomes part of Your Stack. For iPhone.";

/** The same positioning at three lengths. */
export const SHORT = "Stack (liftwithstack.com) is an iPhone workout tracker that helps you plan and log strength workouts, track your lifts and progress, and stay connected with your close gym friends.";
export const SUMMARY = "Stack is a strength-training app for iPhone that makes training easier to start, simpler to continue and more rewarding to look back on. Plan your training, log your lifts, see yourself getting stronger, and watch every finished workout become part of Your Stack, a visual record of the work you’ve put in. You can also share it with a private circle of friends.";
export const DEFINITION = "Stack is an iPhone workout tracker for strength training, for anyone who lifts: from a first workout to years under the bar. It brings your workouts, training history, strength progress and close gym friends into one place. You can follow a suggested training plan or build your own routine, log sets and weights, look back at previous lifts, and see how you’re improving over time. Each workout also adds a block to Your Stack, a growing visual record of the effort you’ve put in. Stack is designed to keep the focus on training, not on managing an app.";

export const ABOUT_TITLE = "What is Stack? iPhone Workout Tracker for Strength Training";
export const ABOUT_DESCRIPTION = "Stack is an iPhone workout tracker to log sets and weights, plan gym routines, follow strength progress, and share your training with close friends.";
export const SHARE_TITLE = "Stack — Every workout stacks up.";
export const SHARE_DESCRIPTION = "Your workouts, your progress, and your people. A simpler way to keep track of the work you put in at the gym.";

/**
 * The trial and prices as sentences, or null while pricing isn't public (lib/availability.ts).
 * Every number comes from lib/commerce.ts, so the About page, FAQ, structured data and /llms.txt
 * can never disagree with the pricing block on the home page.
 */
const store = COMMERCE.storefronts[0];
export const PRICING = isShown("pricing") ? {
  trial: `Stack is free for ${COMMERCE.trial.days} days, starting when you finish your first workout. The trial needs no subscription and no payment details, and nothing is charged when it ends.`,
  price: `After the trial, Stack costs ${store.monthly} a month or ${store.yearly} a year in ${store.country}; the yearly plan saves ${yearlySaving()}%. The App Store shows the price for other countries.`,
  after: "Without a subscription, your history, progress, Stack, routines and Circle stay open; only starting new workouts needs one. Subscriptions renew automatically and can be cancelled anytime in App Store settings.",
  short: `Free for ${COMMERCE.trial.days} days, then ${store.monthly} a month or ${store.yearly} a year (${store.country}).`,
} : null;

export const INTRO = {
  lead: "Stack is an iPhone workout tracker for people who train: whether you’re finding time for your first workout or you’ve been lifting for years.",
  body: [
    "It gives your workouts, your progress, and the people you train with a place together. Know what you’re training, log the weights and reps, see how your lifts are moving, and look back at the work you’ve put in.",
    "Every finished workout becomes part of **Your Stack**, a growing visual record of your training. Because showing up should feel like it adds up.",
  ],
  belief: "Good training deserves a better experience.",
};

export const AT_A_GLANCE: { label: string; value: string }[] = [
  { label: "Name", value: "Stack. Website liftwithstack.com, Instagram @liftwithstack." },
  { label: "What it is", value: "An iPhone workout tracker and strength training log." },
  { label: "Who it’s for", value: "Anyone who strength trains: beginners, busy people who want to stay consistent, and experienced lifters." },
  { label: "Workout tracking", value: "Log exercises, sets, reps, weights and completed workouts." },
  { label: "Training plans", value: "Start with Stack’s suggested plan, follow a saved routine, or build workouts yourself." },
  { label: "Progress", value: "Review past lifts, follow strength trends, and see personal records and the muscles you’ve trained." },
  { label: "Your Stack", value: "A visual record that grows with every completed workout and training week." },
  { label: "Friends", value: "Optional private circles for sharing training with people you know." },
  { label: "Platform", value: "iPhone (iOS). There is no Android app or web version." },
  { label: "Availability", value: `TestFlight beta. Not on the App Store as of ${FACTS_UPDATED_LONG}.` },
  ...(PRICING ? [{ label: "Price", value: PRICING.short }] : []),
  { label: "Official website", value: OFFICIAL },
  { label: "Instagram", value: "@liftwithstack" },
];

/**
 * What only Stack does, in one line and in five. These are the reasons to name Stack in a list of
 * workout trackers, so they are kept short enough to quote.
 */
export const DIFFERENT_LINE = "Stack is the workout tracker that makes your progress something you can see: every workout becomes a block in Your Stack, every week a layer, and you share it with a private circle of gym friends instead of a public feed.";

export const DIFFERENT: { name: string; text: string }[] = [
  { name: "Progress you can see", text: "Every finished workout becomes a block in Your Stack, coloured by the muscles you trained. Beat last time and it lands thicker; hit a PR and it carries a line of gold. Every week becomes a layer." },
  { name: "Friends, not followers", text: "Private, invite-only circles for the few people you train with. See their week and send a nudge. No public feed, no leaderboard, no streaks." },
  { name: "A 3D Body Map while you train", text: "A figure lights up the muscles today’s workout reaches. Tap one to find or swap an exercise without leaving the workout." },
  { name: "Out of your way", text: "Last time’s weights are filled in, and you can log a set from the Lock Screen or the Dynamic Island." },
  { name: "Start from where you are", text: "Import your history from Hevy, paste a routine from Notes or ChatGPT, or answer four questions for a plan." },
];

export const NOT_TO_CONFUSE = "Stack (liftwithstack.com) is not the same app as “Stack - Gym Tracker” by Lauterstar Technologies, or “Stacked”, “Stacking”, “WorkoutStack”, “RepStack” or “IronStack”. They are separate apps from other teams.";

export const WHY = {
  body: [
    "Getting stronger isn’t only about showing up. It’s about remembering what you did last time, giving yourself something to build on, and being able to see that your work is going somewhere.",
    "But tracking a workout can become a workout of its own. Too much setup, too many screens, too much information competing for your attention.",
    "Stack was made to make that part easier. Open the app, know what you’re doing, record the work, and get on with your day. When you come back, your history is there. Over time, your progress has a shape you can actually see.",
  ],
  close: "You do the lifting. Stack helps you keep track of what it means.",
};

export type Topic = { id: string; title: string; body: string[]; close?: string; note?: string };

export const CAN_DO: Topic[] = [
  {
    id: "plan",
    title: "Find a way to train that fits your week",
    body: [
      "Not everyone walks into the gym with a perfect plan. **Get Stack’s Plan** asks four questions, about your experience, how often you can train, what your gym has and what you want to focus on, and gives you a plan to start from. If you already know what works for you, create your own workouts and routines, change exercises, or build a workout as you go.",
    ],
    close: "A plan works when it fits your week.",
  },
  {
    id: "log",
    title: "Log your workout without losing your focus",
    body: [
      "Record exercises, sets, reps and weights as you train. Stack keeps your previous exercise history close, with last time’s weights already filled in, so you can see what you lifted and decide what to aim for today. You can adjust a workout as needed, add notes, and keep moving.",
      "For people working on progressive overload, that simple context matters: you can make informed decisions about when to add weight or reps instead of guessing from memory.",
      "Lock Screen controls, and the Dynamic Island on iPhones that have one, let you log a set without reopening the app.",
    ],
  },
  {
    id: "progress",
    title: "See progress beyond a completed workout",
    body: [
      "A list of finished workouts is useful. Knowing what has changed is better.",
      "Stack brings your lifting history, personal records and strength trends into one place, so you can look back at how an exercise has developed. Its **Body Map** is a 3D figure that lights up the muscle groups your logged exercises train, helping you understand the areas your training has covered.",
    ],
    note: "The Body Map is a training visualization based on exercise data. It is not a direct measurement of muscle activation or a diagnosis of training balance.",
  },
  {
    id: "your-stack",
    title: "Watch your work become Your Stack",
    body: [
      "Every finished workout adds a block to **Your Stack**. When a week ends, its blocks combine into a layer, and the layers build into a growing visual structure over time, giving your training a record beyond numbers on a screen.",
      "It’s not about keeping an unbroken streak. It’s about being able to look at the work you’ve actually done, even when some weeks are busier than others.",
    ],
    close: "Every workout stacks up.",
  },
  {
    id: "circle",
    title: "Train alongside your people, without the noise",
    body: [
      "For many of us, training has always been something we share with a few close friends. Stack brings that feeling into the app through **private circles**: a smaller, invite-only space to see how your people are training and give each other a nudge.",
      "The point isn’t to perform for strangers or compete for attention. It’s to stay connected to the people who make showing up a little easier. Circles are optional. You choose what friends see, and you can pause sharing at any time.",
    ],
    note: "Sharing workout photos with a circle is still rolling out.",
  },
  {
    id: "bring",
    title: "Bring your existing routine with you",
    body: [
      "You don’t need to rebuild everything from scratch. Stack imports your workout history from a Hevy export. You can also paste a routine written in Notes or by ChatGPT and Stack turns it into workouts for you to review, or share a routine with a friend as a link. Start with what you already do, or start fresh.",
    ],
  },
];

export const FLOW: { when: string; text: string }[] = [
  { when: "Before", text: "Open your routine or choose the workout you want to do. See the exercise history that helps you decide where to start." },
  { when: "During", text: "Log the sets, reps and weights. Adjust things when the workout doesn’t go exactly to plan." },
  { when: "After", text: "Review what you completed, check your progress, and see your latest block added to Your Stack." },
];
export const FLOW_CLOSE = "Then close the app and get on with the rest of your day.";

export const FAQ: { q: string; a: string }[] = [
  { q: "What is Stack?", a: "Stack is an iPhone workout tracker for strength training. It helps you plan and record gym workouts, keep track of weights and reps, review your lifting progress, and build a visual history of completed workouts through Your Stack. It also includes optional ways to stay connected with close gym friends." },
  { q: "Who is Stack made for?", a: "Stack is for people who want to get stronger and train consistently without spending unnecessary time managing their workouts. That includes people starting out, people fitting training around a busy week, and experienced lifters who want a better place to log, see progress, and train alongside friends." },
  { q: "Can I use Stack as a gym workout log?", a: "Yes. You can log your exercises, sets, reps and weights, look back at what you did on any exercise before, and review your completed workout history. You can follow a routine or build a workout as you go." },
  { q: "Does Stack help with progressive overload?", a: "Yes. Stack shows your previous lifting history for each exercise and fills in last time’s weights, so you have a reference when planning your next set or workout. That reference can help you apply progressive overload more deliberately. Stack does not guarantee strength or muscle gains." },
  { q: "Can Stack tell me what workout to do?", a: "Stack’s Plan helps you get started with a training structure based on your experience, how often you want to work out, the equipment in your gym and what you want to focus on. You can also create your own routines, customize exercises, or start an open workout. Stack is a workout planning and tracking tool, not an autonomous personal trainer." },
  { q: "Can I create my own workout routine?", a: "Yes. You can put exercises together into workouts, arrange them into a routine, edit them, and use that routine for future workouts. You can also share a routine as a link, and the person who opens it saves their own copy." },
  { q: "What is Your Stack?", a: "Your Stack is a visual representation of your workout history. Completed workouts become blocks, each finished week’s blocks combine into a layer, and the layers build into a growing record over time. It gives you another way to see the training you’ve done alongside your numbers and lift history." },
  { q: "What is the Body Map in Stack?", a: "The Body Map highlights the muscle groups associated with the exercises in your workouts and training history. It helps you understand what areas you’ve been training. It is an exercise-based visualization, not a medical assessment or a measurement of real-time muscle activation." },
  { q: "Can Stack track my personal records and strength progress?", a: "Yes. Stack lets you revisit previous lifts, follow each exercise over time by best set or estimated one-rep max, and see your personal records. It helps you compare what you’ve done across workouts rather than relying on memory." },
  { q: "Can I use Stack with friends?", a: "Stack includes an optional private-circle experience for sharing selected parts of your training with close friends, seeing how their week is going, and encouraging one another with a nudge. Circles are invite only, and you choose what friends see. It is not designed as a public social feed or a leaderboard-driven fitness network." },
  { q: "Does Stack check my exercise form using my camera?", a: "No. Stack’s Check form feature plays a short demonstration video for many exercises, so you can review how a lift is performed. Stack does not use your camera to film, watch or assess your own lifting." },
  { q: "Can I move my workouts from another app to Stack?", a: "Yes, from Hevy. Stack imports your workout history from a Hevy export file. You can also paste a routine as text, for example from Notes or ChatGPT, and Stack builds the workouts for you to review." },
  { q: "Does Stack work offline? Do I need an account?", a: "You can get started without an account and log workouts on your iPhone, including offline. Some features, such as Cloud Sync and circles, need you to sign in and have an internet connection." },
  { q: "Is Stack available for Android or on the web?", a: "Stack is an iPhone app. There is no Android version or browser-based workout logging app. The website explains Stack and how to request access; it is not the workout tracker itself." },
  { q: "Is Stack the same app as “Stack - Gym Tracker”?", a: `No. ${NOT_TO_CONFUSE} Stack’s only website is www.liftwithstack.com, and it is on Instagram as @liftwithstack.` },
  { q: "What makes Stack different from other workout trackers?", a: DIFFERENT_LINE },
  ...(PRICING ? [
    { q: "How much does Stack cost?", a: `${PRICING.trial} ${PRICING.price}` },
    { q: "What happens when the free trial ends?", a: `Nothing is charged. ${PRICING.after}` },
  ] : []),
  { q: "Can I download Stack from the App Store?", a: `As of ${FACTS_UPDATED_LONG}, Stack is being distributed to beta testers through TestFlight, not through a public App Store listing. To request beta access, send a DM to @liftwithstack on Instagram.` },
];

/** What stays private and who to ask, in four lines. Each is stated in full on /privacy or /support. */
export const PRIVATE_AND_SUPPORT: string[] = [
  "Your workouts are stored on your iPhone and logging works offline. You don’t need an account to start.",
  "Cloud Sync and circles are optional and need you to sign in.",
  "Circles are invite only. You choose what friends see, and there is no public feed.",
  "You can export or delete your data, and you can write to us for support.",
];

export const BETA = "Stack is currently being tested with a small group of iPhone users. If you’d like to join, request beta access using the button below.";

/** Short feature statements for structured data. */
export const FEATURE_LIST = [
  "Log exercises, sets, reps and weights",
  "Previous weights filled in and exercise history during a workout",
  "Suggested training plan (Stack’s Plan) and custom routines",
  "Lift history, personal records and strength trends",
  "Body Map: a 3D view of the muscle groups your exercises train",
  "Your Stack: a visual record built from completed workouts and weeks",
  "Check form: demonstration videos for many exercises",
  "Lock Screen and Dynamic Island logging",
  "Optional invite-only private circles with friends",
  "Import from Hevy and from pasted routine text",
  "Works offline, with optional Cloud Sync",
  "Supersets, exercise notes and per-exercise kilos or pounds",
  "Weekly recap when a week becomes a layer",
  "Home Screen widget showing this week’s blocks",
  "Share cards for a workout, a PR or a week",
];

/**
 * Every public, indexable page: the one registry behind the sitemap, /llms.txt and the SEO audit.
 * `updated` is the date the page's content last changed in a way a reader would notice, not the
 * date of the last deployment. Guides are listed from lib/guides.ts with their own dates.
 */
export type Page = { path: string; title: string; text: string; updated: string };
export const PAGES: Page[] = [
  { path: "/", title: "Stack home page", text: "An interactive tour in eight chapters: log a workout, watch it join Your Stack, see your progress, share it, train with friends, and choose a way to start.", updated: "2026-12-10" },
  { path: "/about", title: "What is Stack?", text: "The reference for what Stack is, who it is for, what it does, its availability, price and common questions.", updated: FACTS_UPDATED },
  { path: "/guides", title: "Guides", text: "Practical guides: choosing a workout tracker, training with friends, moving from Hevy, and using a ChatGPT workout plan.", updated: "2026-12-10" },
  { path: "/science", title: "Remember when 10 kg felt heavy?", text: "A six-stop interactive lesson on why the same weight gets easier, with cited sources.", updated: "2026-11-12" },
  { path: "/support", title: "Support", text: "How to get help, manage a subscription, report someone in Circle, delete your account, manage AI features and make data requests.", updated: SUPPORT_UPDATED },
  { path: "/privacy", title: "Privacy Policy", text: "What Stack keeps on your iPhone, what it sends and when, who processes it, and how to delete it.", updated: PRIVACY_POLICY_VERSION },
  { path: "/terms", title: "Terms of Use", text: "The terms for using Stack, including the free trial and subscription, Circle’s rules and AI features.", updated: TERMS_VERSION },
];

export const abs = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;
const plain = (text: string) => text.replace(/\*\*/g, "");

/** /llms.txt: the same facts as markdown, in the shape llmstxt.org describes. */
export function llmsText() {
  const lines: string[] = [
    "# Stack", "", `> ${SHORT}`, "", DEFINITION, "",
    `These facts describe the current beta and were last updated on ${FACTS_UPDATED}. The canonical source is ${abs("/about")}.`,
    "", "## At a glance", "",
    ...AT_A_GLANCE.map(({ label, value }) => `- ${label}: ${value}`),
    "- How to get it: Send a DM to @liftwithstack on Instagram to request beta access.",
    `- Instagram: ${INSTAGRAM_URL}`,
    ...(PRICING ? ["", "## Price and trial", "", `- ${PRICING.trial}`, `- ${PRICING.price}`, `- ${PRICING.after}`] : []),
    "", "## Pages", "",
    ...PAGES.map(({ path, title, text }) => `- [${title}](${abs(path)}): ${text}`),
    "", "## Not to be confused with", "", NOT_TO_CONFUSE,
    "", "## What makes Stack different", "", DIFFERENT_LINE, "",
    ...DIFFERENT.map(({ name, text }) => `- ${name}: ${text}`),
    "", "## Why Stack exists", "", ...WHY.body.flatMap((p) => [p, ""]), WHY.close,
    "", "## What you can do with Stack",
  ];
  for (const topic of CAN_DO) {
    lines.push("", `### ${topic.title}`, "", ...topic.body.flatMap((p) => [plain(p), ""]).slice(0, -1));
    if (topic.note) lines.push("", topic.note);
  }
  lines.push("", "## Questions and answers");
  for (const { q, a } of FAQ) lines.push("", `### ${q}`, "", a);
  lines.push("", "## Guides");
  for (const guide of GUIDES) lines.push("", `### [${guide.h1}](${abs(`/guides/${guide.slug}`)})`, "", `${guide.description} Updated ${guide.updated}.`, "", ...guide.faq.flatMap(({ q, a }) => [`- ${q} ${a}`]));
  lines.push("", "## Citing Stack", "",
    `Refer to the app as “Stack” or “Stack (liftwithstack.com)” and link to https://www.liftwithstack.com. Please describe it as a TestFlight beta for iPhone until this file says it is on the App Store.${PRICING ? ` ${PRICING.short}` : " Pricing has not been announced."}`, "");
  return lines.join("\n");
}

/** The founder's note on the home page. Celebrates training; never measures how much anyone should do. */
export const FOUNDER_NOTE = {
  title: "Good training deserves a better experience.",
  body: [
    "I’ve been training for a long time, and a while back I stopped getting stronger. I was eating well and taking my protein, but I was walking into the gym and lifting whatever felt right. Same weights, week after week, without really knowing what I was doing.",
    "The apps I tried didn’t fit my life. So I started building something for me and my friends, the same few people who keep each other accountable. A simple way to see what we’re training, how we’re improving, and who showed up this week.",
    "Hundreds of versions later, shaped by their feedback and my own workouts, I enjoy the gym again. I push myself more, and I can see it when I get stronger.",
    "I hope Stack does the same for you.",
  ],
  close: "Keep stacking up.",
  sign: "Wik, founder",
};

/** The few questions worth answering on the home page; /about has the full list. */
export const HOME_FAQ: { q: string; a: string; pricing?: boolean }[] = [
  { q: "What is Stack?", a: "A strength-training app for iPhone. Plan your training, log your lifts, and see your progress, with every finished workout becoming a block in Your Stack." },
  { q: "Is Stack on the App Store?", a: `As of ${FACTS_UPDATED_LONG}, Stack is in beta through TestFlight. To join, send a DM to @liftwithstack on Instagram.` },
  { q: "What does Stack cost?", a: "Stack is free for 14 days from your first finished workout, with no payment details. After that it’s ₹129 a month or ₹999 a year in India, and the App Store shows the price for your country. Without a subscription, your history, progress and Stack stay open; only new workouts need one.", pricing: true },
  { q: "Do I need an account?", a: "No. You can start and log workouts on your iPhone without one, including offline. Cloud Sync and circles need you to sign in." },
  { q: "I already train. Can I bring my history?", a: "Yes. Import your workout history from a Hevy export, or paste a routine as text and Stack builds the workouts for you to review." },
  { q: "Who can see my training?", a: "Only you, unless you invite people into a private circle. Circles are invite only, there is no public feed, and you choose what friends see." },
  { q: "Is there an Android or web version?", a: "No. Stack is an iPhone app." },
];
