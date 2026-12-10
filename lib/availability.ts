/**
 * What the site may say about Stack, feature by feature, kept apart from how the site is designed.
 * Evidence for each row: docs/website-2.0/02-product-availability-matrix.md and, for Circle,
 * 06-circle-inventory.md. Change a status only when the evidence changes.
 *
 * - "public":  in the public build and verified on. Shown everywhere.
 * - "confirm": in the build, but switched on by something the repo can't prove (a production
 *              server flag, an unmerged release line, a store configuration). Hidden in production;
 *              shown on preview deployments so the finished design can be reviewed.
 * - "future":  not in any public build. Never on the home page in any environment; designed and
 *              reviewed only under /review, framed as unreleased.
 */
export type Availability = "public" | "confirm" | "future";

export const FEATURES = {
  stacksPlan: "public",
  routineBuilder: "public",
  curatedWorkouts: "public",
  pasteRoutine: "public",
  hevyHistoryImport: "public",
  routineLinks: "public",
  supersets: "public",
  liveActivity: "public",
  logSetsOff: "public",
  weeklyRecap: "public",
  homeScreenWidget: "public",
  shareCards: "public",
  bodyMap: "public",
  highlights: "public",
  moments: "public",
  /**
   * Private circles: My Circle, friends' Stacks, week navigation, nudges and your own words.
   * Build 22's production profile sets EXPO_PUBLIC_CIRCLE and the production Circle API answered
   * (401, not 404) on 10 Dec 2026.
   */
  circle: "public",
  /** This Week, the circle-wide feed of shared workouts, with PR lines (CIRCLE_WEEK_ENABLED). */
  circleWeek: "confirm",
  /** The bolt on a workout, photo or message. */
  circleCheers: "confirm",
  /**
   * For you, one-to-one conversations and replies from a card (CIRCLE_TALK_ENABLED). Its migration
   * asks for message reporting first, which is only on the 1.0 line; confirm production before use.
   */
  circleTalk: "confirm",
  /** Replying about one PR (the PR chip and PR card in a conversation). On the 1.0 line (main), not in Build 22. */
  circlePrReplies: "confirm",
  /** Photos and captions shared with a circle (MEDIA_ENABLED, MOMENT_CAPTIONS_ENABLED). */
  momentsSharing: "confirm",
  /** Shared workouts between friends (STACKERS_ENABLED + EXPO_PUBLIC_STACKERS). */
  stackers: "confirm",
  /** Only on the unmerged 1.0 release line. */
  monthlyRecap: "confirm",
  /** Confirmed by the founder on 10 Dec 2026: 14-day app-managed trial, ₹129 a month, ₹999 a year. */
  pricing: "public",
  /** Shadow mode only: never user-visible in Build 22. */
  smartStacking: "future",
  /** The service exists; the app isn't submitted to ChatGPT. */
  chatgptApp: "future",
  appleWatch: "future",
} as const satisfies Record<string, Availability>;

export type Feature = keyof typeof FEATURES;

/**
 * Preview deployments (Vercel sets VERCEL_ENV at build time) and local review builds started
 * with STACK_SITE_STAGE=preview show "confirm" features and the /review routes.
 * Everything else is production.
 */
export const STAGE: "production" | "preview" =
  process.env.STACK_SITE_STAGE === "preview" || (process.env.STACK_SITE_STAGE !== "production" && process.env.VERCEL_ENV === "preview")
    ? "preview" : "production";

export const isShown = (feature: Feature, stage: typeof STAGE = STAGE) =>
  FEATURES[feature] === "public" || (FEATURES[feature] === "confirm" && stage === "preview");

/** The "confirm" features a preview is showing, for the review ribbon. */
export const awaitingConfirmation = () =>
  (Object.keys(FEATURES) as Feature[]).filter((feature) => FEATURES[feature] === "confirm");

/** Everything a Circle demo needs to know, resolved once per render. */
export const circleAvailability = (stage: typeof STAGE = STAGE) => ({
  week: isShown("circleWeek", stage),
  cheers: isShown("circleCheers", stage),
  talk: isShown("circleTalk", stage),
  prReplies: isShown("circlePrReplies", stage),
  photos: isShown("momentsSharing", stage),
  stackers: isShown("stackers", stage),
});
export type CircleAvailability = ReturnType<typeof circleAvailability>;
