// Builds the static tour detail pages: node tools/build-tours.mjs
// Output: tours/<slug>/index.html and tours/index.html. Edit tools/tours-data.mjs, then run this again.
import { mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PAGES, OPTIONS, UNITS, BRAND, SITE, WA, MANGROVES_TEXT, STOP_DESC, ABOUT, WHICH, TIPS, FAQ } from "./tours-data.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "tours");
const IMG = { fishing2: "fishing2", fishing3: "fishing3", mangrove: "mangrove", mangrove2: "mangrove2", mangrove3: "mangrove3", mangrove4: "mangrove4", kayak: "kayak", portada: "portada", island: "island", jetski: "jetski", fishing: "fishing", cruiseSun: "cruiseSun", cruiseDay: "cruiseDay", atv: "atv", atv2: "atv2" };
const ALT = {
  mangrove: "Tour boat on a mangrove river between limestone cliffs, eagle overhead",
  mangrove2: "Boats on the Kilim river between forested hills (Unsplash photo by Oliver)",
  mangrove3: "Kilim Geoforest Park sign on a limestone cliff by the river (Unsplash photo by Abdulrhman Alkhnaifer)",
  mangrove4: "Mangrove trees standing in the water with boats behind (Unsplash photo by Rajesh Ram)",
  fishing2: "Fishing rods lined up on a boat (Unsplash photo by Richard R)",
  fishing3: "Fishing line cast over a calm sea (Unsplash photo by alicharmant)",
  kayak: "Kayakers paddling through a mangrove channel",
  portada: "Jet ski between limestone islands in Langkawi at sunset",
  island: "Long-tail boats on a white beach with turquoise water",
  jetski: "Two jet skis on turquoise sea near limestone islands",
  fishing: "Angler holding a grouper on a fishing boat at sea",
  cruiseSun: "Catamaran in a bay at sunset",
  cruiseDay: "Catamaran in a turquoise bay at midday",
  atv: "Rider on a red ATV on a muddy dirt trail (Unsplash photo by Manny Moreno)",
  atv2: "ATV parked on a hill above a valley (Unsplash photo by Matthew Smith)"
};
const bySlug = Object.fromEntries(PAGES.map(p => [p.slug, p]));

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rm = n => "RM " + Number(n).toLocaleString("en-US");
// a value is a string or { text, tbc, note }. tbc -> HTML comment + neutral text on screen
function val(v) {
  if (v == null) return "";
  if (typeof v === "string") return esc(v);
  return (v.tbc ? "<!-- POR CONFIRMAR: " + esc(v.note) + " -->" : "") + '<span class="tbc">' + esc(v.text) + "</span>";
}
const plain = v => (typeof v === "string" ? v : v.text);
const icon = id => '<svg class="icon"><use href="#i-' + id + '"/></svg>';

function priceFrom(p) {
  if (!p.list) { const o = OPTIONS[p.def]; return o.ask ? { txt: "Ask for price", unit: "" } : { txt: rm(o.price), unit: UNITS[o.unit] || "" }; }
  const os = p.opts.map(k => OPTIONS[k]);
  if (os.every(o => o.ask)) return { txt: "Ask for price", unit: "" };
  const min = os.filter(o => !o.ask).sort((a, b) => a.price - b.price)[0];
  return { txt: (os.length > 1 ? "from " : "") + rm(min.price), unit: UNITS[min.unit] || "" };
}

function matrix(m, cur) {
  const head = m.cols.map((c, i) => '<th scope="col"' + (i === cur ? ' class="cur"' : "") + "><a href=\"" + c.href + '">' + esc(c.name) + "</a><small>" + esc(c.sub) + "</small>" + (c.badge ? '<em class="mbadge">' + esc(c.badge) + "</em>" : "") + "</th>").join("");
  const body = m.rows.map(r => "<tr><th scope=\"row\">" + esc(r.label) + "</th>" + r.cells.map((c, i) => "<td" + (i === cur ? ' class="cur"' : "") + ">" +
    (c === false ? '<span class="no" aria-label="Not included">–</span>' : '<span class="yes" aria-label="Included">✓</span>' + (c === "stop" ? '<span class="tag">Stop</span>' : c === "optional" ? '<span class="tag opt">Optional</span>' : "")) + "</td>").join("") + "</tr>").join("");
  const foot = "<tr class=\"pr\"><th scope=\"row\">Price</th>" + m.cols.map((c, i) => "<td" + (i === cur ? ' class="cur"' : "") + "><b>" + esc(c.price) + "</b><small>" + esc(c.unit) + "</small></td>").join("") + "</tr>";
  return '<div class="mx-scroll"><table class="mx"><thead><tr><th></th>' + head + "</tr></thead><tbody>" + body + foot + "</tbody></table></div>";
}

function card(slug) {
  const p = bySlug[slug]; const pr = priceFrom(p);
  return '<a class="rcard" href="../' + p.slug + '/"><span class="ph"><img src="../../assets/' + IMG[p.photo] + '.webp" alt="' + esc(ALT[p.photo]) + '" loading="lazy"><em>' + esc(p.badge) + "</em></span><span class=\"rb\"><b>" + esc(p.title) + "</b><small>" + esc(pr.txt) + (pr.unit ? " " + esc(pr.unit) : "") + "</small></span></a>";
}

function page(p) {
  const pr = priceFrom(p);
  const url = SITE + "tours/" + p.slug + "/";
  const desc = p.overview.split(". ").slice(0, 2).join(". ").replace(/\.?$/, ".");
  const og = SITE + "assets/og/" + IMG[p.photo] + ".jpg";
  const gal = p.gallery.map((g, i) => '<button type="button" class="gi' + (i === 0 ? " big" : "") + '" data-lb="' + i + '"><img src="../../assets/' + IMG[g] + '.webp" alt="' + esc(ALT[g]) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + "></button>").join("");
  const facts = Object.entries(p.facts).map(([k, v]) => "<div><dt>" + esc(k) + "</dt><dd>" + val(v) + "</dd></div>").join("");
  const S = [];
  S.push('<section class="blk" id="overview"><h2>Overview</h2><p>' + esc(p.overview) + "</p>" + (p.risk ? '<p class="risk">' + icon("shield") + "<b>Ride at your own risk.</b></p>" : "") + '<dl class="facts">' + facts + "</dl></section>");
  const ab = ABOUT[p.slug === "mangrove-sharing-boat" ? "sharing" : p.group];
  if (ab) S.push('<section class="blk" id="about"><h2>About this tour</h2>' + ab.map(x => "<p>" + esc(x) + "</p>").join("") + (WHICH[p.group] && p.matrix ? '<p class="which"><b>Which package?</b> ' + esc(WHICH[p.group]) + "</p>" : "") + "</section>");
  if (p.mangroves) S.push('<section class="blk" id="mangroves"><h2>What are mangroves?</h2><p>' + esc(MANGROVES_TEXT) + "</p></section>");
  let it = "";
  if (p.itinerary) it += '<ol class="itin">' + p.itinerary.map(s => "<li><span>" + (s.tbc ? val(s) : "<b>" + esc(s.text) + "</b>" + (STOP_DESC[s.text] ? "<small>" + esc(STOP_DESC[s.text]) + "</small>" : "")) + "</span>" + (s.tag ? '<span class="tag' + (s.tag === "Optional" ? " opt" : "") + '">' + esc(s.tag) + "</span>" : "") + "</li>").join("") + "</ol>";
  if (p.list) it += '<ul class="plist">' + p.list.map(x => '<li><a href="' + x.href + '"><b>' + esc(x.name) + "</b><small>" + esc(x.sub) + "</small><span>View package ›</span></a></li>").join("") + "</ul>";
  if (p.matrix) it += "<h3>" + esc(p.matrixTitle) + "</h3>" + matrix(p.matrix, p.current);
  if (p.jetLink) it += '<p class="jet"><a href="../jetski-tour/">Prefer a jet ski? See packages B and C ›</a></p>';
  S.push('<section class="blk" id="itinerary"><h2>' + esc(p.itineraryTitle || (p.list ? "Packages" : "Itinerary · Places you visit")) + "</h2>" + it + "</section>");
  const inc = p.incl.map(x => "<li>" + icon("check") + "<span>" + val(x) + "</span></li>").join("") +
    (p.inclTbc ? "<li>" + icon("check") + "<span>" + val({ text: p.incl.length ? "Anything else: confirmed on WhatsApp" : "Confirmed on WhatsApp", tbc: true, note: "rest of what is included" }) + "</span></li>" : "");
  const notInc = (p.notIncl || []).map(x => "<li><span>" + val(x) + "</span></li>").join("") + "<li><span>" + val({ text: "Confirmed on WhatsApp", tbc: true, note: "what is not included" }) + "</span></li>";
  S.push('<section class="blk two" id="included"><div><h2>What\'s included</h2><ul class="inc">' + inc + '</ul></div><div><h2>Not included</h2><ul class="exc">' + notInc + "</ul></div></section>");
  S.push('<section class="blk" id="start"><h2>Start time &amp; pickup</h2><ul class="dots">' + p.start.map(x => "<li>" + val(x) + "</li>").join("") + "</ul></section>");
  S.push('<section class="blk" id="bring"><h2>What to bring</h2><ul class="chips">' + p.bring.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul></section>");
  S.push('<section class="blk" id="good"><h2>Good to know</h2><ul class="dots">' + p.good.map(x => "<li>" + val(x) + "</li>").join("") + "<li>" + val(p.facts["Cancellation policy"]) + "</li></ul></section>");
  const gk = p.slug === "mangrove-sharing-boat" ? "sharing" : p.group;
  if (TIPS[gk]) S.push('<section class="blk" id="tips"><h2>Tips for the day</h2><ul class="dots">' + TIPS[gk].map(x => "<li>" + esc(x) + "</li>").join("") + "</ul></section>");
  if (FAQ[gk]) S.push('<section class="blk" id="faq"><h2>Questions</h2><div class="faq">' + FAQ[gk].map(q => "<details><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>").join("") + "</div></section>");
  S.push('<section class="blk" id="route"><h2>Map</h2><div class="tmap" id="tmap" data-routes="' + esc(p.routes.join(",")) + '"><p class="tmap-load">Loading map…</p></div><p class="tmap-note">' +
    esc(p.routeNote || "Boat routes are drawn as approximate lines between the stops. Coordinates from Google Maps; points marked “approximate” are areas.") + "</p></section>");
  const tabs = [["overview", "Overview"], ["about", "About"]].concat(p.mangroves ? [["mangroves", "Mangroves"]] : []).concat([["itinerary", p.list ? "Packages" : "Itinerary"], ["included", "Included"], ["start", "Pickup"], ["good", "Good to know"], ["faq", "FAQ"], ["route", "Map"]]);
  const data = { slug: p.slug, title: p.title, opts: p.opts.map(k => Object.assign({ k }, OPTIONS[k])), def: p.def, kids: !!p.kids, units: UNITS, wa: WA, brand: BRAND };
  const sel = p.opts.map(k => { const o = OPTIONS[k]; return '<option value="' + k + '"' + (k === p.def ? " selected" : "") + ">" + esc(o.label + (o.ask ? " · ask price" : " · " + rm(o.price))) + "</option>"; }).join("");
  const book = '<aside class="bk" id="book" aria-label="Booking"><div class="bk-in"><p class="bk-from">' + esc(pr.txt.startsWith("from") ? "From" : pr.txt === "Ask for price" ? "" : "Price") + '</p><p class="bk-price" id="bk-price">' + esc(pr.txt.replace(/^from /, "")) + '</p><p class="bk-unit" id="bk-unit">' + esc(pr.unit) + "</p>" +
    '<label>Package / option<select id="bk-opt">' + sel + "</select></label>" +
    '<label>Date<input type="date" id="bk-date"></label>' +
    '<div class="bk-row"><label>Adults<input type="number" id="bk-ad" min="1" max="30" value="2" inputmode="numeric"></label><label>Children<input type="number" id="bk-ch" min="0" max="30" value="0" inputmode="numeric"></label></div>' +
    '<p class="bk-est" id="bk-est" aria-live="polite"></p><p class="bk-other" id="bk-other"></p>' +
    '<button class="btn btn--wa" type="button" id="bk-wa">' + '<svg><use href="#i-wa"/></svg><span>Book on WhatsApp</span></button>' +
    '<a class="btn btn--dark" id="bk-online" href="../../#planner">Book online</a><p class="bk-note" id="bk-note"></p>' +
    '<p class="bk-small">10% deposit online, the rest on the day. Times are Langkawi time (UTC+8).</p></div></aside>';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)} · ${esc(BRAND)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${SITE}tours/${p.slug}/">
<meta name="theme-color" content="#071a22">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(BRAND)}">
<meta property="og:title" content="${esc(p.title)} · ${esc(BRAND)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="../../assets/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../../assets/tour.css">
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-wa" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></symbol>
</svg>
<header class="hd"><div class="wrap hd-in">
  <a class="logo" href="../../"><span class="logo-mark">N</span><span class="logo-tx"><b>Langkawi Nice</b><span>Scooter and Car Rental</span></span></a>
  <nav class="nav" aria-label="Main"><a href="../../#tours">Tours</a><a href="../../#map">Tour map</a><a href="../../#book">Rent a scooter</a></nav>
  <a class="btn btn--wa btn--sm hd-wa" href="https://wa.me/${WA}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg><span>WhatsApp</span></a>
</div></header>
<main class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../../">Home</a><span>›</span><a href="../../#tours">Tours</a><span>›</span><span aria-current="page">${esc(p.title)}</span></nav>
  <div class="ttl"><h1>${esc(p.title)}</h1><span class="dbadge">${esc(p.badge)}</span>${(p.tags || []).map(t => '<span class="dbadge alt">' + esc(t) + "</span>").join("")}</div>
  <div class="gal" id="gal" style="--n:${Math.max(1, p.gallery.length - 1)}">${gal}</div>
  <nav class="ttabs" aria-label="Sections">${tabs.map(t => '<a href="#' + t[0] + '">' + esc(t[1]) + "</a>").join("")}</nav>
  <div class="lay">
    <div class="main">
${S.join("\n")}
    </div>
    ${book}
  </div>
  <section class="blk rel"><h2>Related tours</h2><div class="rgrid">${p.related.map(card).join("")}</div></section>
</main>
<div class="mbar" id="mbar"><div><small id="mbar-from">${esc(pr.txt.startsWith("from") ? "From" : "")}</small><b id="mbar-price">${esc(pr.txt.replace(/^from /, ""))}</b><small id="mbar-unit">${esc(pr.unit)}</small></div><a class="btn" href="#book">Book</a></div>
<footer class="ft"><div class="wrap ft-in"><a class="logo" href="../../"><span class="logo-mark">N</span><span class="logo-tx"><b>Langkawi Nice</b><span>Scooter and Car Rental</span></span></a><span>No 116, Kg Padang Puteh, Jalan Pantai Tengah, 07000 Langkawi · WhatsApp <a href="https://wa.me/${WA}" dir="ltr">+60 19-477 1755</a></span></div>
</footer>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo"><img alt=""><p></p><button class="x" type="button" aria-label="Close">×</button><button class="pv" type="button" aria-label="Previous">‹</button><button class="nx" type="button" aria-label="Next">›</button></div>
<script type="application/json" id="tour-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
<script src="../../assets/tour.js" defer></script>
</body>
</html>
`;
}

function index() {
  const groups = [["Mangrove", ["mangrove-tour", "mangrove-basic-2h", "mangrove-standard-3h", "mangrove-premium-4h", "mangrove-sharing-boat", "mangrove-kayaking"]],
    ["Jet ski", ["jetski-tour", "jetski-package-a", "jetski-package-b", "jetski-package-c"]], ["ATV", ["atv-adventure", "atv-package-a", "atv-package-b", "atv-package-c"]],
    ["Islands, fishing and cruises", ["island-hopping", "fishing-trip", "sunset-private-cruise", "sunset-dinner-cruise", "island-private-drop"]]];
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Tours · ${esc(BRAND)}</title><meta name="description" content="Tours and activities from ${esc(BRAND)}, Pantai Tengah, Langkawi.">
<meta name="robots" content="index, follow"><link rel="canonical" href="${SITE}tours/"><meta name="theme-color" content="#071a22">
<meta property="og:title" content="Tours · ${esc(BRAND)}"><meta property="og:image" content="${SITE}assets/og/portada.jpg"><meta property="og:url" content="${SITE}tours/">
<link rel="stylesheet" href="../assets/tour.css"></head><body class="tidx">
<header class="hd"><div class="wrap hd-in"><a class="logo" href="../"><span class="logo-mark">N</span><span class="logo-tx"><b>Langkawi Nice</b><span>Scooter and Car Rental</span></span></a>
<nav class="nav" aria-label="Main"><a href="../#tours">Tours</a><a href="../#map">Tour map</a><a href="../#book">Rent a scooter</a></nav></div></header>
<main class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="../">Home</a><span>›</span><span aria-current="page">Tours</span></nav><div class="ttl"><h1>All tours</h1></div>
${groups.map(g => '<section class="blk rel"><h2>' + esc(g[0]) + '</h2><div class="rgrid">' + g[1].map(s => card(s).replace(/href="\.\.\//, 'href="').replace(/\.\.\/\.\.\/assets/g, "../assets")).join("") + "</div></section>").join("\n")}
</main>
<footer class="ft"><div class="wrap ft-in"><span>${esc(BRAND)} · No 116, Kg Padang Puteh, Jalan Pantai Tengah, 07000 Langkawi</span></div></footer>
</body></html>
`;
}

if (existsSync(OUT)) rmSync(OUT, { recursive: true });
for (const p of PAGES) { const d = join(OUT, p.slug); mkdirSync(d, { recursive: true }); writeFileSync(join(d, "index.html"), page(p)); }
writeFileSync(join(OUT, "index.html"), index());
writeFileSync(join(ROOT, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ["", "tours/"].concat(PAGES.map(p => "tours/" + p.slug + "/")).map(u => "  <url><loc>" + SITE + u + "</loc></url>").join("\n") + "\n</urlset>\n");
writeFileSync(join(ROOT, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "sitemap.xml\n");
console.log(PAGES.length + " pages + index");
