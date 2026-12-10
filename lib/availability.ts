/**
 * What the site may say about Stack, feature by feature. The evidence for each row is in
 * docs/website-2.0/02-product-availability-matrix.md; change a status only when that changes.
 *
 * - "public":  in the public build with nothing left to confirm. Always shown.
 * - "confirm": built, but its release depends on something the repo can't prove (a production
 *              server flag, an unmerged release line, a store configuration). Hidden on the
 *              production site; shown on preview deployments so it can be reviewed.
 * - "future":  not in any public build. Never shown, in any environment.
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
  weeklyRecap: "public",
  homeScreenWidget: "public",
  shareCards: "public",
  bodyMap: "public",
  highlights: "public",
  moments: "public",
  /** Friends' Stacks and preset nudges: already described on the live site. */
  circle: "public",
  /** Server-gated in production; values not recorded in the app repo. */
  circleCheers: "confirm",
  circleReplies: "confirm",
  momentsSharing: "confirm",
  stackers: "confirm",
  /** Only on the unmerged 1.0 release line. */
  monthlyRecap: "confirm",
  pricing: "confirm",
  /** Not in any public build. */
  smartStacking: "future",
  chatgptApp: "future",
  appleWatch: "future",
} as const satisfies Record<string, Availability>;

export type Feature = keyof typeof FEATURES;

/**
 * Preview deployments (Vercel sets VERCEL_ENV at build time) and local review builds started
 * with STACK_SITE_STAGE=preview show "confirm" features. Everything else is production.
 */
export const STAGE: "production" | "preview" =
  process.env.STACK_SITE_STAGE === "preview" || (process.env.STACK_SITE_STAGE !== "production" && process.env.VERCEL_ENV === "preview")
    ? "preview" : "production";

export const isShown = (feature: Feature, stage: typeof STAGE = STAGE) =>
  FEATURES[feature] === "public" || (FEATURES[feature] === "confirm" && stage === "preview");

/** The "confirm" features a preview is showing, for the review ribbon. */
export const awaitingConfirmation = () =>
  (Object.keys(FEATURES) as Feature[]).filter((feature) => FEATURES[feature] === "confirm");
