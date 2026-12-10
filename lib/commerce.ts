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
  /** Prices confirmed by the founder on 10 Dec 2026 (₹129 a month, ₹999 a year in India). */
  verified: true,
  trial: {
    days: 14,
    /**
     * The clock starts when the first workout is finished on the iPhone, not at download. Stack runs
     * the trial, not the App Store (no introductory offer), so no payment details are taken and
     * nothing is charged when it ends (docs/website-2.0/10-circle-talk-and-trial-study.md, cd670d24).
     */
    starts: "your first finished workout",
    /** The pricing block's opening line. */
    lead: "Use everything in Stack for 14 days, with no subscription and no payment details. The 14 days start when you finish your first workout.",
  },
  /** What a subscription is for, and what stays open without one. */
  afterTrial: "Subscriptions renew automatically, and you can cancel anytime in your App Store settings. Without one, your history, progress, Stack, routines and Circle stay open; only new workouts need a subscription.",
  /** Storefront prices. Add a storefront only with its confirmed App Store price. */
  storefronts: [
    { code: "IN", country: "India", monthly: "₹129", yearly: "₹999" },
  ] as Storefront[],
  /** The founder's own comparisons, shown beside each plan (India, approximate). */
  compare: {
    monthly: { line: "About the price of one protein bar.", label: "A month of protein powder", amount: 2000, shown: "₹2,000+", stack: 129 },
    yearly: { line: "A fraction of what a year at the gym costs.", label: "A year of gym fees", amount: 15000, shown: "₹15,000–30,000", stack: 999 },
  },
  /** Shown under the prices. */
  elsewhere: "Prices shown for India. The App Store shows the price for your country before you subscribe.",
} as const;

/** Yearly against twelve months, as a whole percentage. */
export const yearlySaving = () => Math.round((1 - 999 / (129 * 12)) * 100);

export const trialLine = () => `${COMMERCE.trial.days} days of full access, starting with ${COMMERCE.trial.starts}.`;

/** The storefront to show for a locale such as "en-IN"; null when it is not listed. */
export function storefrontFor(locale: string | undefined): Storefront | null {
  const region = locale?.split(/[-_]/)[1]?.toUpperCase();
  return COMMERCE.storefronts.find((store) => store.code === region) ?? null;
}
