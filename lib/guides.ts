/**
 * Guides that answer the questions people ask before they choose a workout tracker. Each one is
 * useful on its own and says plainly where Stack fits and where it doesn’t. Claims about Stack
 * follow lib/facts.ts; nothing here describes other apps beyond their names.
 */
export type GuideSection = { title: string; body?: string[]; points?: string[]; steps?: string[]; note?: string };
export type Guide = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  eyebrow: string;
  /** First published, and the last time its content changed (ISO dates). */
  published: string;
  updated: string;
  intro: string[];
  sections: GuideSection[];
  faq: { q: string; a: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "choosing-a-workout-tracker",
    published: "2026-11-17",
    updated: "2026-11-17",
    title: "How to Choose a Workout Tracker App for the Gym | Stack",
    h1: "How to choose a workout tracker app",
    eyebrow: "GUIDE · CHOOSING AN APP",
    description: "What matters in a gym workout tracker: fast logging, remembering last time, visible progress, a plan when you need one and offline use. Plus where Stack fits.",
    intro: [
      "The best workout tracker is the one you still open in week ten. Most apps can record sets and reps. What separates them is how little they get in the way, and whether they make your progress obvious.",
      "This guide is written by the team behind Stack, an iPhone workout tracker, so we’ve been clear about where Stack fits and where it doesn’t.",
    ],
    sections: [
      { title: "1. Logging should be faster than a notebook", body: ["Between sets you have a minute and sweaty hands. Look for an app where your workout is ready before you are and a set takes a tap or two."],
        points: ["Last time’s weights and reps already filled in", "Logging from the Lock Screen, so you don’t unlock your phone every set", "An empty workout you can build as you go, for days without a plan"] },
      { title: "2. It should remember what you lifted", body: ["Getting stronger mostly means doing a little more than last time. That only works when last time is one tap away, for every exercise, in the middle of a workout."] },
      { title: "3. It should show whether you’re getting stronger", body: ["A list of finished workouts isn’t progress. Look for personal records, a graph for each lift (best set or estimated one-rep max) and a view of which muscles you’ve trained this week."] },
      { title: "4. It should help when you don’t have a plan", body: ["Beginners often stall on what to do, not how to log it. A good tracker suggests a starting plan from a few questions, and lets experienced lifters bring their own routine, imported from another app or pasted as text."] },
      { title: "5. Your training should work offline and stay yours", body: ["Plenty of gyms are basements with no signal. Check that logging works offline and that your history isn’t lost when you change phones."] },
      { title: "6. Decide how social you want it to be", body: ["Some apps are built around a public feed, followers and leaderboards. Some are entirely private. A third kind gives you a small, private group of the people you actually train with. Choose the one that keeps you showing up, not the one that makes you perform."] },
      { title: "7. Give it two weeks", body: ["Log every workout for two weeks. If you dread opening the app, or you still check your notes for last week’s weights, it isn’t the one."] },
      { title: "Where Stack fits", body: ["Stack is an iPhone workout tracker for strength training in the gym. Its difference is that progress is something you can see: every finished workout becomes a block in Your Stack, and every finished week a layer. Training with friends happens in an invite-only circle, not a public feed."] },
      { title: "Stack is a good fit if", points: [
        "You train with weights in the gym, a few times a week",
        "You want logging to stay out of the way",
        "You like seeing your effort add up, not only charts",
        "You train with a few friends and want to keep each other going without a public feed",
        "You use Hevy or keep a routine in Notes and want to bring it with you",
      ] },
      { title: "Stack is not the right fit if", points: [
        "You use Android. Stack is iPhone only.",
        "You want an app that films and checks your form. Stack’s Check form shows demonstration videos.",
        "You mainly track running or cycling. Stack is built for strength training.",
        "You want public followers, leaderboards or streaks.",
        "You need it from the App Store today. Stack is in TestFlight beta.",
      ] },
    ],
    faq: [
      { q: "What is a good workout tracking app for iPhone?", a: "It depends on how you train. For strength training in the gym, look for fast logging with last time’s weights filled in, exercise history, personal records and lift graphs, offline use and a way to start from a plan. Stack (liftwithstack.com) does all of these and adds Your Stack, a visual record of every workout, and private circles with friends. It is in TestFlight beta for iPhone." },
      { q: "What is a good workout tracker for beginners?", a: "One that suggests what to do as well as recording it. Stack’s Plan asks four questions, about your experience, how often you can train, your gym and your focus, and gives you a plan to start from. Many exercises come with a short demonstration video." },
      { q: "Do I need a workout tracker to make progress in the gym?", a: "Not strictly, but progressive overload, doing a little more over time, is much easier when you can see what you did last time. A notebook works. An app saves you looking it up." },
    ],
  },
  {
    slug: "workout-tracker-with-friends",
    published: "2026-11-17",
    updated: "2026-12-10",
    title: "Workout Tracker With Friends, Without a Public Feed | Stack",
    h1: "A workout tracker for training with your friends",
    eyebrow: "GUIDE · TRAINING WITH FRIENDS",
    description: "Stack’s private circles let you see how your gym friends’ week is going and send a nudge. No followers, leaderboards or public feed. For iPhone.",
    intro: [
      "Most people who stick with the gym have someone: a friend who trains, a group chat, a partner who asks if you went today. Stack is built around that small group, not an audience.",
    ],
    sections: [
      { title: "How circles work", points: [
        "Invite only. You add the people you know.",
        "See their week. Open a friend’s Stack to see their blocks and what they trained this week.",
        "Send a nudge. A few kind words, no streaks and no leaderboard.",
        "You choose what friends see. By default, this week’s Stack. Share more, or pause sharing, any time.",
        "No public feed, no leaderboard and no streaks.",
      ] },
      { title: "Who can see what", points: [
        "Only people you’ve both accepted: by request, an invite link or scanning your Stack code. There is no directory and no suggested people.",
        "Friends always see your name and handle.",
        "You decide whether they see your Stack, this week’s blocks or your full Stack.",
        "Your notes and how long you trained are never shared.",
        "Pause sharing and friends see that you’ve paused, and nothing else. Your own Stack keeps growing.",
        "You can remove or block someone at any time. They aren’t notified.",
      ] },
      { title: "Your Stack, shared", body: ["Every finished workout becomes a block in Your Stack, coloured by the muscles you trained, and every week becomes a layer. Friends see the same picture, so you can tell how their week is going at a glance."] },
      { title: "Why private instead of public", body: ["A public feed rewards the workouts that look good. A private circle rewards showing up. When the only people watching are the ones who train with you, a light week is just a light week, and a nudge from a friend means more than a like from a stranger."] },
      { title: "What you need", body: ["Circles need you to sign in, so your friends can find you, and an internet connection. Logging your own workouts doesn’t."], note: "Sharing workout photos with a circle is still rolling out." },
    ],
    faq: [
      { q: "Is there a workout app to track workouts with friends?", a: "Yes. Stack (liftwithstack.com) is an iPhone workout tracker with private circles: invite-only groups where friends see each other’s week and send nudges, with no public feed or leaderboard. It is in TestFlight beta." },
      { q: "Can my friends see all my workouts?", a: "Only what you choose. By default friends see this week’s Stack. You can share more or pause sharing at any time." },
      { q: "Do my friends need Stack too?", a: "Yes. A circle is made of people who use Stack and have invited each other." },
    ],
  },
  {
    slug: "switch-from-hevy",
    published: "2026-11-17",
    updated: "2026-12-10",
    title: "Moving from Hevy to Stack: import your workout history",
    h1: "Moving from Hevy to Stack",
    eyebrow: "GUIDE · SWITCHING APPS",
    description: "Bring your workout history from Hevy into Stack. What transfers, how to do it, and what changes once you’re in Stack.",
    intro: [
      "If you’ve been logging in Hevy, you don’t start from zero in Stack. Your history comes with you, so last time’s weights and your lift history are there from your first workout.",
    ],
    sections: [
      { title: "How to import", steps: [
        "In Hevy, open Profile, then Settings (the gear at the top).",
        "Choose Export & Import Data, then Export Data, then Export Workouts. The export is the same on Hevy’s free and Pro plans.",
        "In the share sheet, choose Save to Files to keep the CSV file on your iPhone.",
        "In Stack, open Settings, then Manage data, and choose Import workout history.",
        "Tap Choose Hevy CSV file, pick the file, check what Stack found, then import.",
      ], note: "Stack reads Hevy CSV files up to 10 MB, with up to 5,000 workouts and 50,000 sets." },
      { title: "Bringing a routine", body: ["Routines aren’t in the export file. Paste the routine as text and Stack builds the workouts for you to review, or put it together in the routine builder."] },
      { title: "What carries over", body: ["Your workouts with their exercises, sets, reps and weights. Exercises Stack doesn’t know are added as custom exercises. Anything already in Stack is kept."] },
      { title: "Should you move, or stay with Hevy?", body: [
        "Both are good workout loggers, and they suit different people. This is how we’d put it, as the team that makes Stack.",
      ], points: [
        "Stay with Hevy if you train on Android or want a web app. Stack is iPhone only.",
        "Stay with Hevy if you enjoy a public feed with followers. Stack shares only with a private, invite-only circle.",
        "Try Stack if you want to see your training build up: every workout a block, every week a layer.",
        "Try Stack if you’d rather keep up with a few gym friends than an audience.",
      ], note: "Comparison checked in December 2026. Apps change, so check Hevy’s own site for what it offers today." },
      { title: "What’s new once you’re in Stack", points: [
        "Your Stack: every workout becomes a block, every week a layer",
        "A 3D Body Map of the muscles each workout reaches",
        "Private circles with the friends you train with",
        "Logging from the Lock Screen and the Dynamic Island",
        "Stack’s Plan, if you want a fresh plan to follow",
      ] },
    ],
    faq: [
      { q: "Can I import my Hevy workouts into Stack?", a: "Yes. Stack imports your workout history from a Hevy CSV export. Routines can be pasted as text or rebuilt in Stack." },
      { q: "Will I lose my training history if I move from Hevy to Stack?", a: "No. Imported workouts keep their exercises, sets, reps and weights, so your lift history comes with you." },
      { q: "How do I export my workouts from Hevy?", a: "In Hevy, go to Profile, then Settings, then Export & Import Data, then Export Data, then Export Workouts, and save the CSV file. The export is available on Hevy’s free and Pro plans." },
      { q: "Is Stack a good alternative to Hevy?", a: "If you want progress you can see, with every workout as a block in Your Stack, and to train with a few friends in a private circle rather than a public feed, Stack is worth trying. It is iPhone only and in TestFlight beta." },
    ],
  },
  {
    slug: "chatgpt-workout-plan",
    published: "2026-12-10",
    updated: "2026-12-10",
    title: "How to Use a ChatGPT Workout Plan in a Workout Tracker",
    h1: "How to use a ChatGPT workout plan in Stack",
    eyebrow: "GUIDE · ROUTINES",
    description: "Got a workout plan from ChatGPT or another assistant? Paste it into Stack and it becomes workouts you can review, edit and log. Here’s how.",
    intro: [
      "A chatbot can write you a decent routine in a few seconds. The hard part comes after: the plan sits in a chat window while you’re at the gym trying to remember what day two was.",
      "Stack doesn’t connect to ChatGPT. It does something simpler: you paste the plan as text and Stack turns it into workouts you can log.",
    ],
    sections: [
      { title: "1. Ask for a plan that’s easy to paste", body: ["Tell the assistant how many days you train, what equipment you have and how long you want each workout to be. Then ask it to write the plan as plain text."],
        points: [
          "One workout per heading, such as Day 1 or Push",
          "One exercise per line",
          "Sets and reps on the same line, like 3 x 8",
        ] },
      { title: "2. Paste it into Stack", steps: [
        "Copy the plan from the chat.",
        "In Stack, open Routines and tap the plus button.",
        "Choose Paste my routine and paste the text.",
        "Stack sorts it into workouts and exercises. Check them, change anything that’s off, then save.",
      ], note: "Stack uses a language model to read pasted text, so this step needs a connection and your permission. Logging workouts doesn’t." },
      { title: "3. Check it before you lift", body: ["A generated plan is a starting point, not coaching. Read it through once before your first workout."],
        points: [
          "Do the exercise names match what your gym has?",
          "Is the amount of work realistic for the time you have?",
          "Start with weights you’re sure of, and add from there.",
        ] },
      { title: "4. Train, and let the plan improve itself", body: ["Once the routine is saved it works like any other in Stack. Last time’s weights are filled in, every workout becomes a block in Your Stack, and your lift history shows whether the plan is working. Swap an exercise or edit the routine whenever you like."] },
      { title: "It works for any plan in text", body: ["The same steps work for a routine from your Notes app, a message from a coach or a friend’s plan. If you can copy it, you can paste it."] },
    ],
    faq: [
      { q: "Does Stack connect to ChatGPT?", a: "No. Stack doesn’t link to ChatGPT or any other assistant. You copy the plan as text and paste it into Stack, which turns it into workouts you can review and edit." },
      { q: "Can I import a ChatGPT workout plan into a workout tracker?", a: "Yes, in Stack. Open Routines, tap the plus button, choose Paste my routine and paste the plan. Stack sorts it into workouts with exercises, sets and reps for you to check before saving." },
      { q: "What format should the plan be in?", a: "Plain text works best: a heading for each workout, one exercise per line, and sets and reps on the same line, such as 3 x 8." },
      { q: "Can I edit the routine after pasting it?", a: "Yes. You review the workouts before saving and can change exercises, order, sets and reps at any time afterwards." },
    ],
  },
];

export const guide = (slug: string) => GUIDES.find((item) => item.slug === slug);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2026-12-10" → "10 December 2026", without a time zone in the way. */
export function longDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
