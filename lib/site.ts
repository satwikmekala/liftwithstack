/** The address Vercel serves: the bare domain redirects here, so this is the canonical one. */
export const SITE_URL = "https://www.liftwithstack.com";

/**
 * Stack's verified App Store listing. Leave null until the production listing exists:
 * every acquisition control then opens the beta request instead. Never a guessed link.
 */
export const APP_STORE_URL: string | null = null;

/** Stack on Instagram: updates and beta requests. */
export const INSTAGRAM_URL = "https://www.instagram.com/liftwithstack";
export const INDEXNOW_KEY = "cddb44337311da55d4f218d2771894c2";
export const SUPPORT_EMAIL = "wik@liftwithstack.com";

/**
 * The one acquisition destination, used by every "Get Stack" control on the site.
 * Before the listing is live this is the beta request; after, the App Store.
 */
export const ACQUISITION = APP_STORE_URL
  ? { mode: "appstore" as const, href: APP_STORE_URL, label: "Download on the App Store", short: "Get Stack", note: "For iPhone" }
  : { mode: "beta" as const, href: INSTAGRAM_URL, label: "Request beta access", short: "Get the beta", note: "iPhone beta · DM @liftwithstack on Instagram" };
