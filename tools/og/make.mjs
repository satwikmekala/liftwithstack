// Page-specific social preview images (1200 × 630), in the home image's own style: the same
// Stack render (cropped from public/og.png), the app's typefaces, and each page's real title.
// Run: node tools/og/make.mjs   (needs playwright-core and a Chromium headless shell)
import { createRequire } from "node:module";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const require = createRequire(process.env.PLAYWRIGHT_FROM ?? "/Users/satwikmekala/TheRuexperience/node_modules/");
const { chromium } = require("playwright-core");
const root = fileURLToPath(new URL("../..", import.meta.url));
const b64 = (path) => readFileSync(root + path).toString("base64");
const CARDS = [
  ["about", "ABOUT STACK", "What is Stack?", "The iPhone workout tracker where every workout stacks up."],
  ["guides", "GUIDES", "Workout tracker guides", "Straight answers before you pick an app."],
  ["guide-choosing-a-workout-tracker", "GUIDE", "How to choose a workout tracker app", ""],
  ["guide-workout-tracker-with-friends", "GUIDE", "A workout tracker for training with your friends", ""],
  ["guide-switch-from-hevy", "GUIDE", "Moving from Hevy to Stack", "Bring your workout history with you."],
  ["guide-chatgpt-workout-plan", "GUIDE", "How to use a ChatGPT workout plan in Stack", ""],
  ["science", "THE SCIENCE", "Remember when 10 kg felt heavy?", "Why the same weight gets easier."],
];
const cache = `${process.env.HOME}/Library/Caches/ms-playwright`;
const shell = readdirSync(cache).filter((d) => d.startsWith("chromium_headless_shell")).sort().at(-1);
const browser = await chromium.launch({ executablePath: `${cache}/${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell` });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, label, title, sub] of CARDS) {
  await page.setContent(`<style>
    @font-face { font-family: D; src: url(data:font/woff2;base64,${b64("app/fonts/BricolageGrotesque-Latin.woff2")}); font-weight: 700; }
    @font-face { font-family: U; src: url(data:font/woff2;base64,${b64("app/fonts/HankenGrotesk-Latin.woff2")}); }
    @font-face { font-family: M; src: url(data:font/woff2;base64,${b64("app/fonts/JetBrainsMono-Latin.woff2")}); }
    body { margin: 0; width: 1200px; height: 630px; background: #13110E; color: #F5F0E8; position: relative; overflow: hidden; }
    .art { position: absolute; right: 0; top: 0; width: 480px; height: 630px; background: url(data:image/png;base64,${b64("public/og.png")}) right top / 1200px 630px no-repeat; -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 70px); mask-image: linear-gradient(90deg, transparent 0, #000 70px); }
    .brand { position: absolute; left: 80px; top: 70px; width: 300px; height: 60px; background: url(data:image/png;base64,${b64("public/og.png")}) -80px -66px / 1200px 630px no-repeat; }
    .copy { position: absolute; left: 80px; top: 200px; width: 600px; }
    .label { font: 400 20px M; letter-spacing: 0.18em; color: #A99F91; }
    h1 { margin: 22px 0 0; font: 700 ${title.length > 36 ? 62 : 78}px/1.0 D; letter-spacing: -0.035em; text-wrap: balance; }
    p { margin: 24px 0 0; font: 400 27px/1.35 U; color: #A99F91; }
  </style><div class="art"></div><div class="brand"></div><div class="copy"><div class="label">${label}</div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div>`);
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${root}public/og/${name}.png` });
}
await browser.close();
console.log(`${CARDS.length} images written to public/og/`);
