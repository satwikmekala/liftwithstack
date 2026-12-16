import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Stack marketing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Stack \(liftwithstack\.com\): the iPhone workout tracker where every workout stacks up<\/title>/);
  assert.match(html, /Every workout[\s\S]*stacks up\./);
  assert.match(html, /STRENGTH TRAINING[\s\S]*FOR IPHONE/);
  assert.match(html, /Plan your training\. Log your lifts\. Grow with your circle\./);
  // Eight chapters, in order, each readable from its headline alone.
  const chapters = ["Every workout", "Lift effortlessly.", "More lifting. Less looking at your phone.", "One workout.", "One year.", "There’s a lot to discover in your progress.", "For the workouts you’re proud of.", "Keep up with your circle.", "What are we training today?", "Remember when 10", "It starts with one workout."];
  let at = 0;
  for (const headline of chapters) {
    const next = html.indexOf(headline, at);
    assert.ok(next > at, `${headline} comes in order`);
    at = next;
  }
  for (const id of ["overture", "lift", "how", "your-stack", "progress", "circle", "plan", "start"]) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(html, /Don’t overthink it\./);
  assert.match(html, /One week\.[\s\S]*WEEKLY RECAP[\s\S]*One month\.[\s\S]*One year\./);
  // The story: history, form check, then Your Stack, your circle and Moments.
  assert.match(html, /Chest and Triceps/);
  assert.match(html, /Forgot what you lifted last time\?/);
  assert.match(html, />Check history</);
  assert.match(html, /Not sure about the form\?/);
  assert.match(html, />Check form</);
  assert.doesNotMatch(html, />Just train</);
  // Private Circle in production: friends' Stacks and nudges only. The weekly feed, cheers, For you and
  // conversations wait for their server flags to be confirmed (lib/availability.ts).
  assert.match(html, /id="circle"[\s\S]*Keep up with your circle\.[\s\S]*See how your friends’ weeks are going and send a nudge when they need one\./);
  assert.match(html, /Your Circle is invite-only, and you decide which workouts and details to share\./);
  assert.doesNotMatch(html, /Conversations stay between you and your friend|cheer them on when they hit a PR/);
  // Ani is a he, everywhere.
  assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>/g, ""), /\b(she|her|hers)\b/i);
  assert.match(html, /Say something to (<!-- -->)?Ani[\s\S]*Or tap one to send it/);
  assert.doesNotMatch(html, /Only the two of you|Conversations stay between|ANI’S PHONE|FOR YOU|Save to my routines/);
  // Nothing unreleased is promised: no "coming soon", and features awaiting confirmation stay out of production.
  assert.doesNotMatch(html, /Coming soon|COMING SOON/);
  assert.doesNotMatch(html, /Smart Stacking|Cheer them on|Cheered on by|Monthly recap|Stackers|preview-ribbon|Apple Watch/);
  // Pricing, confirmed by the founder: a 14-day trial with no payment details, ₹129 a month, ₹999 a year.
  assert.match(html, /id="pricing"[\s\S]*14(<!-- -->)? days to train with Stack\.[\s\S]*no subscription and no payment details/);
  assert.match(html, /₹129[\s\S]*a month[\s\S]*₹999[\s\S]*a year/);
  assert.match(html, /SAVE 35%/);
  assert.match(html, /Subscriptions renew automatically, and you can cancel anytime in your App Store settings\./);
  assert.doesNotMatch(html, /₹99(?!9)/);
  assert.match(html, /Also in every workout[\s\S]*Supersets/);
  // The weekly recap belongs to the Stack; the Home Screen widget is a one-line detail.
  assert.match(html, /This week’s blocks are on your Home Screen too\./);
  assert.doesNotMatch(html, /HeroPhone|hero__phone/);
  // The founder's note celebrates training and never measures how much anyone should do.
  assert.match(html, /WHY I BUILT STACK[\s\S]*Training had gone stale\.[\s\S]*I hope it does the same for you\.[\s\S]*All you have to do is keep showing up\. Every workout stacks up\.[\s\S]*Wik, founder/);
  assert.doesNotMatch(html, /whole life|outside the gym|other way around/i);
  // Example data is labelled, never presented as an expected result.
  assert.match(html, /Example data[\s\S]*isn’t a forecast of your results/);
  assert.match(html, /Questions, answered\./);
  // One acquisition destination, with its place on the page labelled for measurement.
  for (const location of ["nav", "hero", "closing"]) assert.match(html, new RegExp(`data-track="cta_click" data-track-location="${location}"`));
  // Form Check is a hand-picked video, never an analysis of your own lifting; it loads only when asked.
  assert.doesNotMatch(html, /\bAI\b|analy[sz]e your form|real-time feedback/i);
  assert.doesNotMatch(html, /<iframe/);
  // The RC6 refresh: Body Map, the recap, the new Progress tab, Get Stack's Plan.
  // Progress: the Progress grid is the chapter, no pinned scene before it. Example lifts end on the week's workouts.
  assert.match(html, /YOUR PROGRESS[\s\S]*There’s a lot to discover in your progress\.[\s\S]*YOUR STRENGTH[\s\S]*Up 12\.5 kg since 30 Jul \(\+17\.9%\)/);
  assert.doesNotMatch(html, /Same 8 reps|What did you train today|Remember when 70|class="lit/);
  assert.match(html, /<button[^>]*class="lifts-card__row is-on"[^>]*aria-pressed="true"/);
  // Sharing: the founder's real Stories, and the true flow (copy a card, paste it in Instagram).
  assert.match(html, /id="share"[\s\S]*SHARE YOUR STACK[\s\S]*For the workouts you’re proud of\./);
  assert.equal((html.match(/src="\/share\/story-[a-z-]+-900\.webp"/g) ?? []).length, 3);
  assert.match(html, /Copy a card in Stack, then paste it onto your photo in an Instagram Story\./);
  // The science comes after the product story, before the closing.
  const teaser = html.indexOf('aria-labelledby="teaser-title"');
  assert.ok(html.indexOf('id="plan"') < teaser && teaser < html.indexOf('id="start"'), "science teaser sits between routines and the closing");
  assert.match(html, /YOUR STRENGTH[\s\S]*Your chest lifts are improving together\./);
  assert.match(html, /Build my plan[\s\S]*Paste my routine[\s\S]*Explore workouts[\s\S]*Create my routine[\s\S]*Upper \/ Lower/);
  assert.match(html, /Cloud Sync/);
  // Photo sharing to a circle is not confirmed, so it is never promised as available.
  assert.doesNotMatch(html, /the photos they share/);
  assert.doesNotMatch(html, /Hevy Pro|API key/);
  assert.match(html, /From ChatGPT/);
  assert.match(html, /instagram\.com\/liftwithstack/);
  // Stack is on the App Store: Apple's badge links to the listing, and no beta wording is left.
  assert.match(html, /<a[^>]*class="store-badge"[^>]*href="https:\/\/apps\.apple\.com\/app\/stack-gym-workout-tracker\/id6804585791"[^>]*><img[^>]*src="\/app-store-badge\.svg"[^>]*alt="Download on the App Store"/);
  assert.match(html, /<meta name="apple-itunes-app" content="app-id=6804585791"/);
  assert.doesNotMatch(html, /\bbeta\b|TestFlight|DM @liftwithstack/i);
  assert.equal((html.match(/<link[^>]*rel="preload"[^>]*as="font"/g) ?? []).length, 3);
  assert.match(html, /Read routine/);
  assert.match(html, /From Notes/);
  assert.match(html, /My Stack/);
  assert.match(html, /id="how"/);
  // Retired or banned terms from the content style sheet never reach the page.
  for (const banned of [/\bsplits?\b/i, /\bprogram\b/i, /\bsession\b/i, /\bsealed\b/i, /\bvolume\b/i, /\blbs\b/, /NEW BEST|NEW RECORD/, /Oops|Something went wrong/, /!(?=[\s<])/]) {
    assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ""), banned);
  }
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("design review routes do not exist in production", async () => {
  for (const path of ["/review", "/review/opening-b", "/review/circle-c", "/review/chatgpt", "/review/smart-stacking"]) {
    const response = await render(path);
    assert.equal(response.status, 404, path);
  }
});

test("server-renders the science of getting stronger", async () => {
  const response = await render("/science");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Remember when 10 kg felt heavy\?/);
  // Six stops, in order: explanation beside something to move, with a few questions.
  const order = ["Tap the muscle that lifts a dumbbell in a curl", "Lift it yourself", "Bundles inside bundles", "What happens when it shortens?",
    "The lifting is the start", "10 kg doesn’t feel the same anymore", "Why 10 kg stopped feeling heavy", "You might remember what you lifted today"];
  let at = 0;
  for (const heading of order) {
    const next = html.indexOf(heading, at);
    assert.ok(next > at, `${heading} comes in order`);
    at = next;
  }
  // Every explanation is in the HTML, whether or not its question has been answered.
  for (const kept of ["Muscles only pull", "Filaments keep their length and slide", "needs a fresh ATP to let go", "Strength and size are two different changes", "Progressive overload is keeping the set hard"]) {
    assert.match(html, new RegExp(kept));
  }
  // Questions are the exception: the opening tap and three more.
  assert.equal(html.match(/class="ask__prompt"/g)?.length, 2);
  // Real terms, introduced in the lesson itself.
  for (const term of ["Biceps brachii", "Fascicle", "Muscle fiber", "Myofibril", "Sarcomere", "Z-disc", "cross-bridge cycle", "ATP", "mechanical tension", "mTORC1", "motor unit", "relative effort", "progressive overload"]) {
    assert.match(html, new RegExp(term));
  }
  assert.match(html, /Every workout stacks up\./);
  assert.match(html, /id="sources"/);
  assert.match(html, /pubmed\.ncbi\.nlm\.nih\.gov\/41718594/);
  // Credit for the adapted anatomy model, with its licence.
  assert.match(html, /id="credits"[\s\S]*original illustrations[\s\S]*Écorché[\s\S]*CC BY-SA 4\.0/);
  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
  // Retired copy and the analogy that had to be un-learned stay gone.
  assert.doesNotMatch(body, /Tiny hands|hands pulling|ropes\.|Beat last week|Same gym\. Same days|louder the message|Your muscle is listening|The choice is yours/);
  // The science stays honest: no AI coach, no promises, no soreness-as-progress.
  assert.doesNotMatch(body, /\bAI\b|guarantee|no pain, no gain/i);
  // Illustrations and examples are labelled as such.
  assert.match(body, /not to scale/i);
  assert.match(body, /made-up but typical example/);
  assert.match(body, /Illustrative\./);
  assert.match(body, /isn’t a forecast for you/);
});

test("the home page opens the door to the science", async () => {
  const html = await (await render()).text();
  assert.match(html, /href="\/science"[\s\S]*Remember when 10(&nbsp;|\u00a0| )kg felt heavy\?/);
});

const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])["@graph"]);

test("the home page tells search engines and assistants what Stack is", async () => {
  const html = await (await render()).text();
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.liftwithstack\.com\/?"/);
  assert.match(html, /<meta name="description" content="Stack is a strength-training app for iPhone that makes training easier to start/);
  const graph = jsonLd(html);
  const app = graph.find((node) => [].concat(node["@type"]).includes("MobileApplication"));
  assert.equal(app.operatingSystem, "iOS");
  assert.equal(app.downloadUrl, "https://apps.apple.com/app/stack-gym-workout-tracker/id6804585791");
  assert.equal("creativeWorkStatus" in app, false);
  assert.match(app.disambiguatingDescription, /not the same app as “Stack - Gym Tracker”/);
  assert.ok(app.alternateName.includes("Stack (liftwithstack.com)"));
  // The App Store shows price and rating; the site does not repeat them as data.
  for (const absent of ["offers", "aggregateRating"]) assert.equal(absent in app, false);
  assert.ok(graph.some((node) => node["@type"] === "Organization" && node.sameAs.includes("https://www.instagram.com/liftwithstack")));
  assert.match(html, /href="\/about"[^>]*>What is Stack\?</);
});

test("the About page states the facts in plain HTML, and its FAQ data matches what is on the page", async () => {
  const response = await render("/about");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Stack \(liftwithstack\.com\) — iPhone Workout Tracker for Strength Training<\/title>/);
  assert.equal(html.match(/<h1[\s>]/g).length, 1);
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.liftwithstack\.com\/about"/);
  assert.match(html, /<h1[^>]*>What is Stack\?<\/h1>/);
  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
  const text = body.replace(/<[^>]+>/g, "").replace(/&#x27;/g, "'").replace(/&amp;/g, "&");
  assert.match(text, /Stack is an iPhone workout tracker for people who train/);
  assert.match(text, /Good training deserves a better experience\./);
  assert.doesNotMatch(text, /whole life|outside the gym|other way around|Hevy Pro/i);
  for (const heading of ["At a glance", "Why Stack exists", "What you can do with Stack", "How Stack fits into a workout", "Questions and answers", "Want to try Stack?"]) assert.ok(text.includes(heading), heading);
  assert.match(text, /On the App Store for iPhone\./);
  assert.doesNotMatch(text, /\bbeta\b|TestFlight/i);
  assert.match(html, /class="store-badge"[^>]*href="https:\/\/apps\.apple\.com\//);
  // Nothing unverified: no price and no promises.
  assert.doesNotMatch(text, /\bfree\b|subscription|\$\d|guaranteed/i);
  const faq = jsonLd(html).find((node) => node["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, 17);
  // The other apps called Stack are named, so assistants don’t mix them up with this one.
  assert.match(text, /not the same app as “Stack - Gym Tracker”/);
  assert.match(text, /What makes Stack different/);
  for (const { name, acceptedAnswer } of faq.mainEntity) {
    assert.ok(text.includes(name), name);
    assert.ok(text.includes(acceptedAnswer.text), acceptedAnswer.text);
  }
  // The same truth rules as the home page.
  assert.doesNotMatch(html, /\bAI\b|analy[sz]e your form|real-time feedback/i);
  for (const banned of [/\bsplits?\b/i, /\bprogram\b/i, /\bsession\b/i, /\bsealed\b/i, /\bvolume\b/i, /\blbs\b/, /!(?=[\s<])/]) {
    assert.doesNotMatch(body, banned);
  }
});

test("robots, sitemap and llms.txt welcome crawlers and assistants", async () => {
  const robots = await (await render("/robots.txt")).text();
  for (const agent of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) assert.match(robots, new RegExp(`User-Agent: ${agent}`, "i"));
  assert.match(robots, /Allow: \//);
  assert.doesNotMatch(robots, /Disallow: \/\s*$/m);
  assert.match(robots, /Disallow: \/r\//);
  assert.match(robots, /Sitemap: https:\/\/www\.liftwithstack\.com\/sitemap\.xml/);
  const sitemap = await (await render("/sitemap.xml")).text();
  for (const path of ["/", "/about", "/science", "/guides", "/guides/choosing-a-workout-tracker", "/guides/workout-tracker-with-friends", "/guides/switch-from-hevy"]) assert.match(sitemap, new RegExp(`<loc>https://www\\.liftwithstack\\.com${path}</loc>`));
  const llms = await render("/llms.txt");
  assert.equal(llms.status, 200);
  const brief = await llms.text();
  assert.match(brief, /^# Stack\n\n> Stack \(liftwithstack\.com\) is an iPhone workout tracker /);
  assert.match(brief, /Download Stack from the App Store: https:\/\/apps\.apple\.com\/app\/stack-gym-workout-tracker\/id6804585791/);
  assert.doesNotMatch(brief, /\bbeta\b|TestFlight/i);
  assert.match(brief, /\]\(https:\/\/www\.liftwithstack\.com\/about\)/);
});

test("each guide is a server-rendered article with its own FAQ, and keeps to the site's truth rules", async () => {
  const index = await (await render("/guides")).text();
  for (const slug of ["choosing-a-workout-tracker", "workout-tracker-with-friends", "switch-from-hevy"]) {
    assert.match(index, new RegExp(`href="/guides/${slug}"`));
    const response = await render(`/guides/${slug}`);
    assert.equal(response.status, 200, slug);
    const html = await response.text();
    assert.equal(html.match(/<h1[\s>]/g).length, 1, slug);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://www\\.liftwithstack\\.com/guides/${slug}"`));
    const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
    const text = body.replace(/<[^>]+>/g, "").replace(/&#x27;/g, "'").replace(/&amp;/g, "&");
    const faq = jsonLd(html).find((node) => node["@type"] === "FAQPage");
    for (const { name, acceptedAnswer } of faq.mainEntity) {
      assert.ok(text.includes(name), name);
      assert.ok(text.includes(acceptedAnswer.text), acceptedAnswer.text);
    }
    assert.match(text, /on the App Store/i);
    assert.doesNotMatch(text, /\bbeta\b|TestFlight/i);
    assert.doesNotMatch(html, /\bAI\b|analy[sz]e your form|real-time feedback|\bfree app\b|guaranteed/i);
    for (const banned of [/\bsplits?\b/i, /\bprogram\b/i, /\bsession\b/i, /\bsealed\b/i, /\bvolume\b/i, /\blbs\b/, /!(?=[\s<])/]) {
      assert.doesNotMatch(body, banned, `${slug} ${banned}`);
    }
  }
  assert.equal((await render("/guides/not-a-guide")).status, 404);
});

test("privacy, terms and support are server-rendered, linked from the footer and listed for crawlers", async () => {
  const pages = { "/privacy": /<title>Privacy Policy — Stack \(liftwithstack\.com\)<\/title>/, "/terms": /<title>Terms of Use — Stack \(liftwithstack\.com\)<\/title>/, "/support": /<title>Support — Stack \(liftwithstack\.com\)<\/title>/ };
  for (const [path, title] of Object.entries(pages)) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, title);
    assert.equal(html.match(/<h1[\s>]/g).length, 1, path);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://www\\.liftwithstack\\.com${path}"`));
    assert.match(html, /<meta name="description" content="[^"]+"/);
    const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
    // A draft says so at the top, and every unconfirmed fact is highlighted, never plain text.
    const draft = body.includes("Draft — not yet in effect");
    const marks = (body.match(/class="legal__confirm"/g) ?? []).length;
    const placeholders = (body.replace(/<[^>]+>/g, "").match(/\[CONFIRM: /g) ?? []).length;
    assert.equal(marks, placeholders, `${path}: every placeholder is highlighted`);
    if (!draft) assert.equal(placeholders, 0, `${path}: a final page has no placeholders`);
    // No unrendered inline marks.
    assert.doesNotMatch(body.replace(/<[^>]+>/g, ""), /\*\*|\]\(/);
    // The style sheet's banned words apply here too. "AI" is allowed: these pages must name the AI features.
    for (const banned of [/\bsplits?\b/i, /\bprogram\b/i, /\bsession\b/i, /\bsealed\b/i, /\bvolume\b/i, /\blbs\b/, /!(?=[\s<])/]) {
      assert.doesNotMatch(body, banned, `${path} ${banned}`);
    }
  }
  const support = (await (await render("/support")).text()).replace(/<[^>]+>/g, "");
  for (const heading of ["Free access and subscription", "Report someone in Circle", "Delete your account", "AI features", "Data requests"]) assert.ok(support.includes(heading), heading);
  // Apple reads these on the support page: a way to reach a person, and how to cancel.
  assert.match(support, /wik@liftwithstack\.com/);
  assert.match(support, /Manage subscription/);
  const terms = (await (await render("/terms")).text()).replace(/<[^>]+>/g, "");
  assert.match(terms, /zero tolerance for objectionable content and abusive users/);
  // What App Review guideline 3.1.2 asks the terms of an auto-renewable subscription to say.
  for (const fact of [/renews automatically/, /at least 24 hours before the current period ends/, /nothing is charged when it ends/i, /does not cancel a subscription/, /reportaproblem\.apple\.com/]) assert.match(terms, fact);
  const privacy = (await (await render("/privacy")).text()).replace(/<[^>]+>/g, "");
  for (const fact of [/RevenueCat/, /never receives your card, bank or billing details/, /does not cancel a subscription with Apple/]) assert.match(privacy, fact);
  // No price is written on these pages: the app shows Apple's.
  for (const text of [support, terms, privacy]) assert.doesNotMatch(text, /[₹€£]\s?\d|\$\d+\.\d\d|\bRs\.?\s?\d/);
  const home = await (await render()).text();
  for (const path of Object.keys(pages)) assert.match(home, new RegExp(`<footer[\\s\\S]*href="${path}"`));
  const sitemap = await (await render("/sitemap.xml")).text();
  for (const path of Object.keys(pages)) assert.match(sitemap, new RegExp(`<loc>https://www\\.liftwithstack\\.com${path}</loc>`));
});
