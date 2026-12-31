// Writes the static pages that ads, posts and bios link to:
//   /wide-awake  /kind-regards  /orbit-depot   from PAGES below
//   /links                                     the one link for social bios
// and refreshes the "what next" block in the two hand-made pages, /jump-shop and /mendwell.
// Run by hand after changing this file or public/js/apps.js:  node tools/landings.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { APPS, icon, storeUrl, dropUrl } from "../public/js/apps.js";

const PUB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public");
const SITE = "https://play.mellovibes.io";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const app = (slug) => APPS.find((a) => a.slug === slug);

const PAGES = [
  {
    slug: "wide-awake", title: "Wide Awake: Coffee Tycoon",
    theme: { bg: "#2a2470", fg: "#fbf8ff", soft: "#c9c3f2", accent: "#ffd21f", on: "#1f1a5c", panel: "#38318a", scheme: "dark" },
    h1: "A coffee chain for a city that won’t get up.",
    lede: "The whole city is asleep, printed in one purple ink. Every cup you sell wakes the streets around you, and they come up in colour.",
    facts: ["Pick your corners, hire your people and invent your own drinks.", "Take on three rival chains across eight real cities, starting in Detroit.", "A working day takes about a minute. Works offline."],
    price: "Free on iPhone and iPad, with adverts and optional purchases.",
    hero: 1, heroAlt: "Wide Awake: streets waking up in colour around a coffee shop",
    shots: [[2, "Running the shop"], [3, "Mixing a drink in the Drink Lab"], [4, "The New York map"], [5, "The world map"], [6, "Waking the city block by block"]],
    support: "https://wide-awake-game.vercel.app/support", privacy: "https://wide-awake-game.vercel.app/privacy",
  },
  {
    slug: "kind-regards", title: "Kind Regards: IT Help Desk",
    theme: { bg: "#f1efe6", fg: "#1b2230", soft: "#535c6e", accent: "#2b4a9b", on: "#ffffff", panel: "#e3dfd0", scheme: "light" },
    h1: "“Computer is broken. URGENT.”",
    lede: "It’s never what the ticket says. You’re the only IT person in the town of Upper Fettle. Go and look, find the funny truth, and fix it with your own hands.",
    facts: ["72 tickets, each a small mystery with its own repair.", "No timers, no failing, and hints are always free.", "You can play every ticket without paying."],
    price: "Free on iPhone and iPad, with some adverts and optional purchases.",
    hero: 1, heroAlt: "Kind Regards: a ticket about a keyboard that types on its own",
    shots: [[2, "What was really wrong: a cat asleep on the keyboard"], [3, "Pulling confetti out of a computer"], [4, "Choosing how to sign off"], [5, "The town of Upper Fettle"], [6, "A ticket from the Regal cinema"]],
    support: "https://kind-regards-game.vercel.app/support", privacy: "https://kind-regards-game.vercel.app/privacy",
  },
  {
    slug: "orbit-depot", title: "Orbit Depot: Space Warehouse",
    theme: { bg: "#0a1130", fg: "#f3f6ff", soft: "#b3bfe4", accent: "#ffd24a", on: "#141b3a", panel: "#16204a", scheme: "dark" },
    h1: "Run the busiest depot in orbit.",
    lede: "Space trucks dock and unload. You stack, pick, pack and ship. Every box that leaves the dock pays, and every payday grows your depot.",
    facts: ["One thumb: drag to walk, stand at a station to work it.", "Hire a crew that keeps shipping while you’re away.", "Plays offline. No account needed."],
    price: "Free on iPhone and iPad. Optional videos and purchases.",
    hero: 1, heroAlt: "Orbit Depot: a busy warehouse floor on a space station",
    shots: [[2, "Picking, packing and shipping an order"], [3, "The crew at work"], [4, "The daily reward"], [5, "The Mars hub"]],
    play: "https://orbitdepot.vercel.app", playId: "orbitdepot",
    support: `${SITE}`, privacy: `${SITE}/privacy`,
  },
];

const NEXT_CSS = `
  .mv-qr { display: none; }
  @media (min-width: 820px) and (hover: hover) {
    .mv-qr { display: flex; align-items: center; gap: 14px; margin-top: 22px; font-size: 15px; }
    .mv-qr img { width: 104px; height: 104px; padding: 8px; background: #fff; border-radius: 10px; image-rendering: pixelated; }
  }
  .mv-next { margin-top: 56px; }
  .mv-next h2 { margin: 0 0 16px; }
  .mv-games { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; margin: 0; padding: 0; list-style: none; }
  .mv-games a { display: flex; align-items: center; gap: 12px; min-height: 64px; color: inherit; text-decoration: none; }
  .mv-games img { width: 52px; height: 52px; border-radius: 12px; flex: none; }
  .mv-games b { display: block; line-height: 1.25; }
  .mv-games span span { font-size: 15px; opacity: .8; }
  .mv-drop { margin: 28px 0 0; }
  .mv-next a:focus-visible, .mv-drop a:focus-visible { outline: 3px solid currentColor; outline-offset: 3px; border-radius: 6px; }
  .mv-drop a { color: inherit; font-weight: 700; }`;

const qr = (slug) => `<div class="mv-qr"><img src="/${slug}/img/qr.png" alt="QR code for ${esc(app(slug).name)} on the App Store" width="104" height="104"><span>On a computer? Point your iPhone camera here.</span></div>`;

const next = (slug) => `<section class="mv-next">
    <h2>More games from the same maker</h2>
    <ul class="mv-games" data-place="more_games">
${APPS.filter((a) => a.slug !== slug).map((a) => `      <li><a href="/${a.slug}" data-page="${a.slug}"><img src="${icon(a)}" alt="" width="52" height="52" loading="lazy"><span><b>${esc(a.name)}</b><span>${esc(a.kind)}</span></span></a></li>`).join("\n")}
    </ul>
    <p class="mv-drop" data-place="landing">I also write The Weekly Drop: five gaming stories in five minutes, once a week. <a href="${dropUrl("landing")}">Get it free</a></p>
  </section>`;

const head = ({ title, desc, url, image, color, appId }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="${color}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">${appId ? `\n<meta name="apple-itunes-app" content="app-id=${appId}">` : ""}`;

function landing(p) {
  const a = app(p.slug), t = p.theme;
  const store = (place) => `<a class="store" data-place="${place}" href="${storeUrl(a, "landing")}">Download on the App Store</a>`;
  return `${head({ title: `${p.title} · Free on iPhone`, desc: p.lede, url: `${SITE}/${p.slug}`, image: `${SITE}/${p.slug}/img/og.jpg`, color: t.bg, appId: a.id })}
<link rel="icon" href="${icon(a)}">
<link rel="apple-touch-icon" href="${icon(a)}">
<style>
  * { box-sizing: border-box; }
  html { color-scheme: ${t.scheme}; -webkit-text-size-adjust: 100%; }
  body { margin: 0; background: ${t.bg}; color: ${t.fg}; font: 17px/1.55 -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif; overflow-wrap: break-word; }
  main { max-width: 1000px; margin: 0 auto; padding: 24px 20px 48px; }
  header { display: flex; align-items: center; gap: 14px; font-size: 22px; font-weight: 800; }
  header img { width: 60px; height: 60px; border-radius: 14px; }
  .hero { display: grid; gap: 32px; margin-top: 28px; align-items: center; }
  @media (min-width: 820px) { .hero { grid-template-columns: 1.15fr .85fr; gap: 56px; } }
  h1 { font-size: clamp(34px, 6.4vw, 56px); line-height: 1.06; letter-spacing: -.02em; margin: 0 0 16px; text-wrap: balance; }
  h2 { font-size: 24px; line-height: 1.2; margin: 56px 0 16px; }
  .lede { font-size: 19px; color: ${t.soft}; margin: 0 0 20px; max-width: 34em; }
  .facts { margin: 0 0 26px; padding-left: 1.2em; }
  .facts li { padding: 4px 0; }
  .facts li::marker { color: ${t.accent}; }
  .store { display: inline-block; background: ${t.accent}; color: ${t.on}; text-decoration: none; font-weight: 750; font-size: 19px; padding: 16px 28px; border-radius: 14px; }
  .store:active { transform: translateY(1px); }
  a:focus-visible { outline: 3px solid ${t.fg}; outline-offset: 3px; }
  .price { margin: 12px 0 0; font-size: 15px; color: ${t.soft}; }
  .alt { margin: 10px 0 0; } .alt a { color: inherit; display: inline-block; padding: 6px 0; }
  .phone { justify-self: center; width: min(320px, 78vw); height: auto; border-radius: 22px; display: block; }
  .shots { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(180px, 1fr); gap: 14px; overflow-x: auto; margin: 0 -20px; padding: 0 20px 10px; scroll-snap-type: x proximity; scroll-padding: 20px; }
  .shots img { width: 100%; height: auto; display: block; border-radius: 14px; scroll-snap-align: start; }
  .end { margin-top: 48px; padding: 32px 20px; background: ${t.panel}; border-radius: 18px; text-align: center; }
  footer { margin-top: 44px; font-size: 14px; color: ${t.soft}; } footer a { color: inherit; display: inline-block; padding: 8px 14px 8px 0; }
${NEXT_CSS}
</style>
</head>
<body>
<main>
  <header><img src="${icon(a)}" alt="" width="60" height="60"><span>${esc(a.name)}</span></header>
  <section class="hero">
    <div>
      <h1>${esc(p.h1)}</h1>
      <p class="lede">${esc(p.lede)}</p>
      <ul class="facts">
${p.facts.map((f) => `        <li>${esc(f)}</li>`).join("\n")}
      </ul>
      ${store("hero")}
      <p class="price">${esc(p.price)}</p>${p.play ? `\n      <p class="alt" data-place="hero"><a href="${p.play}" data-game="${p.playId}">No iPhone? Play it in your browser</a></p>` : ""}
      ${qr(p.slug)}
    </div>
    <img class="phone" src="/${p.slug}/img/${p.hero}.jpg" alt="${esc(p.heroAlt)}" width="598" height="1300">
  </section>

  <h2>In the game</h2>
  <div class="shots" tabindex="0" role="group" aria-label="Screenshots">
${p.shots.map(([n, alt]) => `    <img src="/${p.slug}/img/${n}.jpg" alt="${esc(alt)}" width="598" height="1300" loading="lazy">`).join("\n")}
  </div>

  <div class="end">${store("end")}<p class="price">${esc(p.price)}</p></div>

  ${next(p.slug)}

  <footer><a href="${p.support}">Support</a><a href="${p.privacy}">Privacy</a><a href="/">All games</a></footer>
</main>
<script src="/js/funnel.js"></script>
</body>
</html>
`;
}

function links() {
  return `${head({ title: "Mello Vibes: games and links", desc: "Free iPhone games, browser games and a weekly gaming newsletter.", url: `${SITE}/links`, image: `${SITE}/og.png`, color: "#07060f" })}
<link rel="icon" href="/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="/icon-192.png">
<style>
  * { box-sizing: border-box; }
  html { color-scheme: dark; -webkit-text-size-adjust: 100%; }
  body { margin: 0; background: #07060f; color: #f5f2ff; font: 17px/1.45 -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif; }
  main { max-width: 520px; margin: 0 auto; padding: 32px 18px 48px; }
  header { display: flex; align-items: center; gap: 14px; margin-bottom: 26px; }
  header img { border-radius: 14px; }
  h1 { font-size: 25px; line-height: 1.15; margin: 0; } header p { margin: 3px 0 0; color: #b9b2d3; font-size: 16px; }
  h2 { font-size: 16px; margin: 32px 0 10px; color: #b9b2d3; font-weight: 600; }
  ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
  li { display: grid; grid-template-columns: 1fr auto; background: #171329; border-radius: 16px; overflow: hidden; }
  a { color: inherit; } a:focus-visible { outline: 3px solid #fff; outline-offset: -3px; border-radius: 16px; }
  .game { display: flex; align-items: center; gap: 14px; padding: 12px 6px 12px 12px; text-decoration: none; min-width: 0; }
  .game img { border-radius: 13px; flex: none; }
  .game b { display: block; font-size: 18px; } .game span span { color: #b9b2d3; font-size: 15px; line-height: 1.35; display: block; }
  .get { align-self: center; margin-right: 12px; padding: 11px 18px; border-radius: 999px; background: var(--c); color: #120d02; font-weight: 750; text-decoration: none; }
  .wide { display: block; padding: 16px; background: #171329; border-radius: 16px; text-decoration: none; }
  .wide b { display: block; font-size: 18px; } .wide span { color: #b9b2d3; font-size: 15px; }
  footer { margin-top: 32px; font-size: 14px; color: #b9b2d3; }
</style>
</head>
<body>
<main>
  <header><img src="/icon-192.png" alt="" width="60" height="60"><div><h1>Mello Vibes</h1><p>I make games in Detroit. They’re free to start.</p></div></header>
  <h2>On iPhone</h2>
  <ul data-place="links">
${APPS.map((a) => `    <li style="--c:${a.color}"><a class="game" href="/${a.slug}" data-page="${a.slug}"><img src="${icon(a)}" alt="" width="60" height="60"><span><b>${esc(a.name)}</b><span>${esc(a.line)}</span></span></a><a class="get" href="${storeUrl(a, "links")}" aria-label="Get ${esc(a.name)} on the App Store">Get</a></li>`).join("\n")}
  </ul>
  <h2>In your browser</h2>
  <a class="wide" href="/#games"><b>Play 14 games, no download</b><span>Karts, brawls, city races and more, on any phone or computer.</span></a>
  <h2>In your inbox</h2>
  <a class="wide" data-place="links" href="${dropUrl("links")}"><b>The Weekly Drop</b><span>Five gaming stories in five minutes, once a week. Free.</span></a>
  <footer><a href="/privacy">Privacy</a></footer>
</main>
<script src="/js/funnel.js"></script>
</body>
</html>
`;
}

const write = (file, html) => { fs.mkdirSync(path.dirname(path.join(PUB, file)), { recursive: true }); fs.writeFileSync(path.join(PUB, file), html); console.log("wrote", file); };
for (const p of PAGES) write(`${p.slug}/index.html`, landing(p));
write("links/index.html", links());

// The hand-made pages keep their own design. Only what sits between the markers is replaced.
for (const slug of ["jump-shop", "mendwell"]) {
  const file = `${slug}/index.html`;
  let html = fs.readFileSync(path.join(PUB, file), "utf8");
  const fill = (name, open, close, body) => {
    const from = html.indexOf(`${open}${name}${close}`), end = `${open}/${name}${close}`, to = html.indexOf(end);
    if (from < 0 || to < 0) throw new Error(`${file}: markers for ${name} are missing`);
    html = html.slice(0, from) + `${open}${name}${close}\n${body}\n  ` + html.slice(to);
  };
  fill("next-css", "/*", "*/", NEXT_CSS.slice(1));
  fill("qr", "<!--", "-->", `      ${qr(slug)}`);
  fill("next", "<!--", "-->", `  ${next(slug)}`);
  write(file, html);
}
