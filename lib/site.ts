/** The address Vercel serves: the bare domain redirects here, so this is the canonical one. */
export const SITE_URL = "https://www.liftwithstack.com";

/**
 * Stack's App Store listing (live since 16 Dec 2026). The link has no country in it, so the
 * App Store opens each visitor's own storefront.
 */
export const APP_STORE_ID = "6804585791";
export const APP_STORE_URL = `https://apps.apple.com/app/stack-gym-workout-tracker/id${APP_STORE_ID}`;

/** Stack on Instagram: updates. */
export const INSTAGRAM_URL = "https://www.instagram.com/liftwithstack";
export const INDEXNOW_KEY = "cddb44337311da55d4f218d2771894c2";
export const SUPPORT_EMAIL = "wik@liftwithstack.com";

/** The one acquisition destination, used by every "Get Stack" control on the site: the App Store. */
export const ACQUISITION = {
  mode: "appstore" as const,
  href: APP_STORE_URL,
  label: "Download on the App Store",
  short: "Get Stack",
  note: "For iPhone · 14 days of free access",
};
