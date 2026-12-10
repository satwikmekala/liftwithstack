/**
 * The trial and subscription, in one place. These are the planned terms until they are checked
 * against the release build and the App Store Connect configuration; while `verified` is false
 * nothing here is printed on the production site (see lib/availability.ts, "pricing").
 *
 * To publish: confirm the trial rule and each storefront's prices, set `verified` to true and
 * FEATURES.pricing to "public". Apple shows the charged price at purchase; the site only repeats it.
 */
export type Storefront = { code: string; country: string; monthly: string; yearly: string };

export const COMMERCE = {
  verified: false,
  trial: {
    days: 14,
    /**
     * The clock starts when the first workout is finished on the iPhone, not at download. Stack runs
     * the trial, not the App Store (no introductory offer), so nothing is charged when it ends
     * (docs/website-2.0/10-circle-talk-and-trial-study.md, origin/main cd670d24).
     */
    starts: "your first finished workout",
    /** The pricing block's opening line. */
    lead: "Everything in Stack, free for 14 days. The clock starts when you finish your first workout, not when you download the app.",
  },
  /** After the trial without a subscription: everything stays readable; only logging new workouts stops. */
  afterTrial: "Stack runs the trial itself, so nothing is charged when it ends. After that, a subscription is only needed to start new workouts. Your history, progress, Stack, routines and Circle stay open.",
  /** Storefront prices as planned. Add a storefront only with its confirmed App Store price. */
  storefronts: [
    { code: "IN", country: "India", monthly: "₹99", yearly: "₹999" },
  ] as Storefront[],
  /** Shown when the visitor's storefront is not listed. */
  elsewhere: "Prices vary by country. The App Store shows yours before you subscribe.",
} as const;

export const trialLine = () => `${COMMERCE.trial.days} days of full access, starting with ${COMMERCE.trial.starts}.`;

/** The storefront to show for a locale such as "en-IN"; null when it is not listed. */
export function storefrontFor(locale: string | undefined): Storefront | null {
  const region = locale?.split(/[-_]/)[1]?.toUpperCase();
  return COMMERCE.storefronts.find((store) => store.code === region) ?? null;
}
