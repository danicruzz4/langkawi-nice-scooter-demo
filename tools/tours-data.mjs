// Tour data for the detail pages (/tours/<slug>/).
// Source: the shop's leaflets and what the owner confirmed (brief of 15 Dec 2026).
// Anything marked tbc: true is "POR CONFIRMAR": the page shows a neutral text and an HTML comment.
// Option keys (o) are the same as window.NICE_PRICING.OPTIONS in index.html, so "Book online" opens the same flow.

export const BRAND = "Langkawi Nice Scooter and Car Rental";
export const SITE = "https://danicruzz4.github.io/langkawi-nice-scooter-demo/";
export const WA = "60194771755";

const T = (text, note) => ({ text, tbc: true, note: note || text });

export const OPTIONS = {
  mg2: { tour: "Mangrove Tour Package", label: "Package Basic · 2 hours", price: 350, unit: "boat", max: 10, online: true, page: "mangrove-basic-2h" },
  mg3: { tour: "Mangrove Tour Package", label: "Package Standard · 3 hours", price: 450, unit: "boat", max: 10, online: true, page: "mangrove-standard-3h" },
  mg4: { tour: "Mangrove Tour Package", label: "Package Premium · 4 hours", price: 500, unit: "boat", max: 10, online: true, page: "mangrove-premium-4h" },
  ms0: { tour: "Mangrove Sharing Boat", label: "Without food", price: 100, unit: "pp", online: true, page: "mangrove-sharing-boat" },
  ms1: { tour: "Mangrove Sharing Boat", label: "With fried rice", price: 120, unit: "pp", online: true, page: "mangrove-sharing-boat" },
  ms2: { tour: "Mangrove Sharing Boat", label: "With BBQ seafood", price: 150, unit: "pp", online: true, page: "mangrove-sharing-boat" },
  jaS: { tour: "JetSki Tour", label: "Package A · single jet ski", price: 650, unit: "jetski", online: true, page: "jetski-package-a" },
  jaD: { tour: "JetSki Tour", label: "Package A · double jet ski", price: 700, unit: "jetski", online: true, page: "jetski-package-a" },
  jbS: { tour: "JetSki Tour", label: "Package B · single jet ski", price: 750, unit: "jetski", online: true, page: "jetski-package-b" },
  jbD: { tour: "JetSki Tour", label: "Package B · double jet ski", price: 900, unit: "jetski", online: true, page: "jetski-package-b" },
  jc: { tour: "JetSki Tour", label: "Package C · single or double jet ski", price: 2200, unit: "jetski", online: true, page: "jetski-package-c" },
  // POR CONFIRMAR: passengers per ATV. Until then the ATV is booked on WhatsApp only (no online total).
  atA: { tour: "ATV Adventure", label: "Package A · 70–90 min", price: 300, unit: "atv", online: false, page: "atv-package-a" },
  atB: { tour: "ATV Adventure", label: "Package B · 50–70 min", price: 250, unit: "atv", online: false, page: "atv-package-b" },
  atC: { tour: "ATV Adventure", label: "Package C · 30–40 min", price: 200, unit: "atv", online: false, page: "atv-package-c" },
  ih: { tour: "Island Hopping", label: "Shared tour", price: 55, child: 35, unit: "pp", online: true, page: "island-hopping" },
  ihc: { tour: "Island Hopping", label: "Private charter boat (up to 8)", price: 350, unit: "boat", max: 8, online: true, page: "island-hopping" },
  // POR CONFIRMAR: kayak price per person
  kf: { tour: "Langkawi Mangrove Kayaking", label: "Fun kayaking", price: 200, unit: "pptbc", online: false, page: "mangrove-kayaking" },
  kp: { tour: "Langkawi Mangrove Kayaking", label: "Professional kayaking", price: 250, unit: "pptbc", online: false, page: "mangrove-kayaking" },
  fd: { tour: "Fishing Trip", label: "Day fishing", price: 550, unit: "boat", max: 5, online: true, page: "fishing-trip" },
  fn: { tour: "Fishing Trip", label: "Night fishing", price: 800, unit: "boat", max: 5, online: true, page: "fishing-trip" },
  ft: { tour: "Fishing Trip", label: "Trolling & fishing", price: 550, unit: "boat", max: 5, online: true, page: "fishing-trip" },
  fs: { tour: "Fishing Trip", label: "Deep sea fishing", price: 800, unit: "boat", max: 5, online: true, page: "fishing-trip" },
  // POR CONFIRMAR: cruise prices
  cs: { tour: "Cruise", label: "Sunset private cruise", ask: true, online: false, page: "sunset-private-cruise" },
  cd: { tour: "Cruise", label: "Sunset dinner cruise", ask: true, online: false, page: "sunset-dinner-cruise" },
  cp: { tour: "Cruise", label: "Island private drop", ask: true, online: false, page: "island-private-drop" }
};

export const UNITS = { boat: "per boat", pp: "per person", pptbc: "per person (to be confirmed)", jetski: "per jet ski", atv: "per ATV" };

const BRING = ["Swimwear", "A change of clothes", "Towel", "Sunscreen"];
const BRING_ATV = ["Clothes that can get dirty", "Closed shoes", "Sunscreen"];
const CANCEL = T("Online deposit: refundable up to 72 h before the start. Other terms confirmed on WhatsApp.", "tour cancellation policy");
const PICK_WA = T("Pickup time confirmed on WhatsApp", "pickup / start time");

const MANGROVES = "Mangroves are forests that grow in salt water, on the strip where the land meets the sea. Their roots stand above the mud like stilts, so the trees can breathe when the tide comes in. They hold the coast together and soften waves and storms, and fish, crabs, monkeys, otters and birds of prey shelter and feed among them. Kilim is part of the Langkawi UNESCO Global Geopark.";

// ---------- Mangrove Tour Package (private boat) ----------
const MG = {
  cruise: "Boat cruise", bat: "Bat Cave", fish: "Fish farm visit", eagle: "Eagle watching", andaman: "Andaman Sea view",
  croc: "Crocodile Cave", beras: "Beras Basah Island", dangli: "Dangli Island (fishing spot)", feed: "Feeding fish"
};
const MG_PKG = [
  { key: "basic", name: "Package Basic", dur: "2 hours", price: 350, o: "mg2", slug: "mangrove-basic-2h", route: "mgBasic",
    stops: [["bat"], ["fish"], ["eagle"], ["andaman"], ["croc"]] },
  { key: "standard", name: "Package Standard", dur: "3 hours", price: 450, o: "mg3", slug: "mangrove-standard-3h", route: "mgStandard",
    stops: [["bat"], ["fish"], ["eagle"], ["andaman"], ["croc"], ["beras", "stop"]] },
  { key: "premium", name: "Package Premium", dur: "4 hours", price: 500, o: "mg4", slug: "mangrove-premium-4h", route: "mgPremium",
    stops: [["cruise"], ["fish"], ["eagle"], ["andaman"], ["croc"], ["beras", "stop"], ["dangli", "stop"], ["feed", "optional"]] }
];
const MG_ROWS = ["cruise", "bat", "fish", "eagle", "andaman", "croc", "beras", "dangli", "feed"];
function mgMatrix() {
  return {
    cols: MG_PKG.map(p => ({ name: p.name.replace("Package ", ""), sub: p.dur, price: "RM " + p.price, unit: "per boat", href: "../" + p.slug + "/" })),
    rows: MG_ROWS.map(k => ({ label: MG[k], cells: MG_PKG.map(p => { const s = p.stops.find(x => x[0] === k); return s ? (s[1] || true) : false; }) }))
  };
}

// ---------- Jet ski ----------
const J = { preg: "Lake of Pregnant Maiden", eagle: "Eagle watching / feeding", beras: "Beras Basah Island", intan: "Intan Kecil Island (snorkelling)",
  tubah: "Tubah Island (mangrove)", square: "Eagle Square (Kuah)", six: "6 private islands", lime: "Limestone side view", eco: "Eco visit",
  dayang: "Dayang Bunting", mtour: "Mangrove tour", food: "Seafood restaurant" };
const J_PKG = [
  { key: "a", name: "Package A", dur: "3 hours", from: 650, opts: ["jaS", "jaD"], slug: "jetski-package-a", route: "jetA", photo: "jetski",
    stops: ["preg", "eagle", "beras", "intan"], prices: "RM 650 single · RM 700 double" },
  { key: "b", name: "Package B", dur: "4 hours", from: 750, opts: ["jbS", "jbD"], slug: "jetski-package-b", route: "jetB", photo: "portada", mangrove: true,
    stops: ["preg", "eagle", "beras", "tubah", "square", "six", "lime", "eco"], prices: "RM 750 single · RM 900 double" },
  { key: "c", name: "Package C", dur: "6 hours", from: 2200, opts: ["jc"], slug: "jetski-package-c", route: "jetB", photo: "jetski", mangrove: true,
    stops: ["preg", "eagle", "beras", "intan", "tubah", "dayang", "mtour", "food", "square"], prices: "RM 2,200 single or double" }
];
const J_ROWS = ["preg", "eagle", "beras", "intan", "tubah", "square", "six", "lime", "eco", "dayang", "mtour", "food"];
function jMatrix() {
  return {
    cols: J_PKG.map(p => ({ name: p.name.replace("Package ", ""), sub: p.dur, price: "RM " + p.from.toLocaleString("en-US"), unit: "from · per jet ski", href: "../" + p.slug + "/" })),
    rows: J_ROWS.map(k => ({ label: J[k], cells: J_PKG.map(p => p.stops.includes(k)) }))
  };
}

// ---------- ATV ----------
const A = { buffalo: "Buffalo farm (feed the buffaloes)", paddy: "Paddy field", dam: "Water dam", rubber: "Rubber tree farm", pine: "Pine tree plantation", fall: "Hidden waterfall" };
const A_PKG = [
  { key: "a", name: "Package A", dur: "70–90 min", price: 300, o: "atA", slug: "atv-package-a", stops: ["buffalo", "paddy", "dam", "rubber", "pine", "fall"] },
  { key: "b", name: "Package B", dur: "50–70 min", price: 250, o: "atB", slug: "atv-package-b", popular: true, stops: ["paddy", "dam", "rubber", "pine", "fall"] },
  { key: "c", name: "Package C", dur: "30–40 min", price: 200, o: "atC", slug: "atv-package-c", stops: ["paddy", "dam", "rubber"], rubberLabel: "Rubber tree plantation" }
];
function aMatrix() {
  return {
    cols: A_PKG.map(p => ({ name: p.name.replace("Package ", ""), sub: p.dur, price: "RM " + p.price, unit: "per ATV", href: "../" + p.slug + "/", badge: p.popular ? "Most popular" : "" })),
    rows: ["buffalo", "paddy", "dam", "rubber", "pine", "fall"].map(k => ({ label: k === "rubber" ? "Rubber tree farm / plantation" : A[k], cells: A_PKG.map(p => p.stops.includes(k)) }))
  };
}
const ATV_HOURS = "Daily 9:00 – 17:00 · Friday closed 12:00 – 14:00 (Friday prayers)";

// ---------- pages ----------
const pages = [];

pages.push({
  slug: "mangrove-tour", title: "Mangrove Tour Package", badge: "2 – 4 hours", group: "mangrove", photo: "mangrove",
  gallery: ["mangrove", "kayak", "portada", "island"],
  overview: "A private boat for your group through the Kilim mangroves, from the caves to the open Andaman Sea. Choose 2, 3 or 4 hours: every package keeps the main sights and the longer ones add island stops.",
  facts: { Duration: "2, 3 or 4 hours", "Tour type": "Private boat", "Group size": "1 – 10 people per boat", Pickup: PICK_WA, "Cancellation policy": CANCEL },
  mangroves: true, matrix: mgMatrix(), matrixTitle: "Compare the packages",
  list: MG_PKG.map(p => ({ name: p.name, sub: p.dur + " · RM " + p.price + " per boat", href: "../" + p.slug + "/" })),
  incl: ["Private boat for your group (1 – 10 people)", "Every stop of the package you choose"], inclTbc: true,
  start: [PICK_WA], bring: BRING,
  good: ["Stops marked “Stop” mean you get off the boat.", "Feeding fish is optional (Premium).", "Prefer a jet ski? Packages B and C of the JetSki Tour include the mangrove."],
  jetLink: true, routes: ["mgBasic", "mgStandard", "mgPremium"], opts: ["mg2", "mg3", "mg4"], def: "mg3",
  related: ["mangrove-sharing-boat", "mangrove-kayaking", "jetski-package-b"]
});
MG_PKG.forEach((p, i) => pages.push({
  slug: p.slug, title: "Mangrove Tour · " + p.name, short: p.name, badge: p.dur, group: "mangrove", photo: "mangrove",
  gallery: ["mangrove", "kayak", "portada", "island"],
  overview: [
    "Two hours by private boat through the Kilim mangroves: the Bat Cave, a floating fish farm, eagles overhead, the view out to the Andaman Sea and the Crocodile Cave.",
    "Three hours by private boat: everything in the Basic package plus a stop on Beras Basah Island, where you get off the boat.",
    "Four hours by private boat, the longest mangrove trip: the river cruise and main sights, a stop on Beras Basah Island and time at Dangli Island, a fishing spot where you can feed the fish."
  ][i] + " The price is for the whole boat, from 1 to 10 people.",
  facts: { Duration: p.dur, "Tour type": "Private boat", "Group size": "1 – 10 people per boat", Pickup: PICK_WA, "Cancellation policy": CANCEL },
  mangroves: true,
  itinerary: p.stops.map(s => ({ text: MG[s[0]], tag: s[1] === "stop" ? "Stop" : s[1] === "optional" ? "Optional" : "" })),
  matrix: mgMatrix(), matrixTitle: "What each package adds", current: i,
  incl: ["Private boat for your group (1 – 10 people)", "All the stops listed above"], inclTbc: true,
  start: [PICK_WA], bring: BRING,
  good: ["Stops marked “Stop” mean you get off the boat."].concat(p.key === "premium" ? ["Feeding fish is optional."] : []).concat(["Prefer a jet ski? Packages B and C of the JetSki Tour include the mangrove."]),
  jetLink: true, routes: [p.route], opts: ["mg2", "mg3", "mg4"], def: p.o,
  related: [MG_PKG[(i + 1) % 3].slug, "mangrove-sharing-boat", "mangrove-kayaking"]
}));

pages.push({
  slug: "mangrove-sharing-boat", title: "Mangrove Sharing Boat", badge: "Shared boat", group: "mangrove", photo: "mangrove",
  gallery: ["mangrove", "kayak", "island"],
  overview: "Join a shared boat through the Kilim mangroves and pay per person. Hotel pick-up and return, a guide and a lunch stop are included; choose the option without food, with fried rice or with BBQ seafood.",
  facts: { Duration: T("Confirmed on WhatsApp", "sharing boat duration"), "Tour type": "Sharing boat", "Group size": T("Shared boat, confirmed on WhatsApp", "sharing boat group size"), Pickup: "Hotel pick-up and return included", "Cancellation policy": CANCEL },
  mangroves: true,
  itineraryTitle: "Possible stops (from the leaflet)",
  itinerary: ["Mangrove river cruise", "Eagle feeding", "Monkey feeding", "Crocodile Cave", "Gorilla Mountain", "Bat Cave", "Kilim Geopark icon", "Andaman Sea cruise (view of Thailand)", "Shoes Island", "Dangli Island"].map(t => ({ text: t })),
  incl: ["Hotel pick-up and return", "Lunch stop (1.5 hours)", "Tour guide"], inclTbc: true,
  start: [PICK_WA], bring: BRING,
  good: ["Prices per person: RM 100 without food, RM 120 with fried rice, RM 150 with BBQ seafood.", "Prefer a jet ski? Packages B and C of the JetSki Tour include the mangrove."],
  jetLink: true, routes: ["mgPremium"], routeNote: "Line drawn for the main Kilim stops. The shared boat's exact route is confirmed on WhatsApp.", opts: ["ms0", "ms1", "ms2"], def: "ms1",
  related: ["mangrove-tour", "mangrove-kayaking", "island-hopping"]
});

pages.push({
  slug: "jetski-tour", title: "JetSki Tour", badge: "3 – 6 hours", group: "jetski", photo: "portada",
  gallery: ["portada", "jetski", "island", "mangrove"],
  overview: "Ride your own jet ski between the limestone islands south of Langkawi. Package A takes 3 hours with snorkelling, B and C add the mangrove of Tubah Island and Kuah, and C is the full 6-hour day with a seafood lunch.",
  facts: { Duration: "3, 4 or 6 hours", "Tour type": "Private jet ski", "Group size": "Single or double jet ski", Pickup: PICK_WA, "Cancellation policy": CANCEL },
  matrix: jMatrix(), matrixTitle: "Compare the packages",
  list: J_PKG.map(p => ({ name: p.name + (p.mangrove ? " · Includes mangrove" : ""), sub: p.dur + " · " + p.prices, href: "../" + p.slug + "/" })),
  incl: [], inclTbc: true, start: [PICK_WA], bring: BRING,
  good: ["The mangrove by jet ski is only part of packages B and C. There is no 2-hour jet ski mangrove trip."],
  routes: ["jetA", "jetB"], opts: ["jaS", "jaD", "jbS", "jbD", "jc"], def: "jaS",
  related: ["jetski-package-b", "island-hopping", "mangrove-tour"]
});
J_PKG.forEach((p, i) => pages.push({
  slug: p.slug, title: "JetSki Tour · " + p.name, short: p.name, badge: p.dur, group: "jetski", photo: p.photo, tags: p.mangrove ? ["Includes mangrove"] : [],
  gallery: [p.photo, p.photo === "jetski" ? "portada" : "jetski", "island"].concat(p.mangrove ? ["mangrove"] : []),
  overview: [
    "Three hours on your own jet ski: the Lake of Pregnant Maiden, eagles, Beras Basah Island and snorkelling at Intan Kecil Island.",
    "Four hours on your own jet ski, out to the mangrove of Tubah Island, Eagle Square in Kuah and six private islands along the limestone coast.",
    "The full six-hour day on your own jet ski: islands, snorkelling, the mangrove, Dayang Bunting and a stop at a seafood restaurant before Eagle Square in Kuah."
  ][i] + " Prices: " + p.prices + ".",
  facts: { Duration: p.dur, "Tour type": "Private jet ski", "Group size": "Single or double jet ski", Pickup: PICK_WA, "Cancellation policy": CANCEL },
  itinerary: p.stops.map(k => ({ text: J[k] })),
  matrix: jMatrix(), matrixTitle: "What each package adds", current: i,
  incl: [], inclTbc: true, start: [PICK_WA], bring: BRING,
  good: p.mangrove ? ["This package includes the mangrove (Tubah Island)."] : ["Want the mangrove too? Packages B and C include it."],
  routes: [p.route], opts: ["jaS", "jaD", "jbS", "jbD", "jc"], def: p.opts[0],
  related: [J_PKG[(i + 1) % 3].slug, "island-hopping", "mangrove-tour"]
}));

const ATV_NOTE = "Meeting point confirmed on WhatsApp. The map shows the shop.";
pages.push({
  slug: "atv-adventure", title: "ATV Adventure", badge: "30 – 90 min", group: "atv", photo: "atv",
  gallery: ["atv", "atv2"],
  overview: "Ride an automatic ATV with a guide through paddy fields, a water dam and rubber and pine plantations. The longer packages reach a hidden waterfall, and Package A adds a buffalo farm where you feed the buffaloes.",
  facts: { Duration: "30 – 90 min", "Tour type": "Guided ATV ride", "Group size": T("Passengers per ATV confirmed on WhatsApp", "passengers per ATV"), Pickup: T("Pickup and meeting point confirmed on WhatsApp", "ATV pickup and meeting point"), "Cancellation policy": CANCEL },
  risk: true, matrix: aMatrix(), matrixTitle: "Compare the packages",
  list: A_PKG.map(p => ({ name: p.name + (p.popular ? " · Most popular" : ""), sub: p.dur + " · RM " + p.price + " per ATV", href: "../" + p.slug + "/" })),
  incl: ["Helmet", "Drinking water", "Guide", "Automatic ATV"], inclTbc: true,
  start: [ATV_HOURS, T("Pickup and meeting point confirmed on WhatsApp", "ATV pickup and meeting point")], bring: BRING_ATV,
  good: ["Ride at your own risk.", ATV_HOURS + ".", "Price per ATV.", T("Minimum age confirmed on WhatsApp", "ATV minimum age")],
  routes: [], routeNote: ATV_NOTE, opts: ["atA", "atB", "atC"], def: "atB",
  related: ["atv-package-b", "jetski-package-a", "island-hopping"]
});
A_PKG.forEach((p, i) => pages.push({
  slug: p.slug, title: "ATV Adventure · " + p.name, short: p.name, badge: p.dur, group: "atv", photo: i === 1 ? "atv2" : "atv", tags: p.popular ? ["Most popular"] : [],
  gallery: i === 1 ? ["atv2", "atv"] : ["atv", "atv2"],
  overview: [
    "The longest ATV ride, 70 to 90 minutes: a buffalo farm where you feed the buffaloes, then paddy fields, a water dam, rubber and pine plantations and a hidden waterfall.",
    "Our most popular ride, 50 to 70 minutes: paddy fields, a water dam, rubber and pine plantations and a hidden waterfall.",
    "A short first ride of 30 to 40 minutes through paddy fields, past a water dam and into a rubber tree plantation."
  ][i] + " Automatic ATV with helmet, water and a guide. RM " + p.price + " per ATV.",
  facts: { Duration: p.dur, "Tour type": "Guided ATV ride", "Group size": T("Passengers per ATV confirmed on WhatsApp", "passengers per ATV"), Pickup: T("Pickup and meeting point confirmed on WhatsApp", "ATV pickup and meeting point"), "Cancellation policy": CANCEL },
  risk: true,
  itinerary: p.stops.map(k => ({ text: k === "rubber" && p.rubberLabel ? p.rubberLabel : A[k] })),
  matrix: aMatrix(), matrixTitle: "What each package adds", current: i,
  incl: ["Helmet", "Drinking water", "Guide", "Automatic ATV"], inclTbc: true,
  start: [ATV_HOURS, T("Pickup and meeting point confirmed on WhatsApp", "ATV pickup and meeting point")], bring: BRING_ATV,
  good: ["Ride at your own risk.", ATV_HOURS + ".", "Price per ATV.", T("Minimum age confirmed on WhatsApp", "ATV minimum age")],
  routes: [], routeNote: ATV_NOTE, opts: ["atA", "atB", "atC"], def: p.o,
  related: [A_PKG[(i + 1) % 3].slug, "jetski-package-a", "island-hopping"]
}));

pages.push({
  slug: "island-hopping", title: "Island Hopping", badge: "4 hours", group: "island", photo: "island",
  gallery: ["island", "cruiseDay", "jetski"],
  overview: "Three islands in one morning or afternoon: the freshwater lake of Pulau Dayang Bunting, Pulau Singa Besar and the white beach of Pulau Beras Basah. Join the shared boat per person or charter a private boat for up to 8.",
  facts: { Duration: "9:00 – 13:00 or 14:00 – 18:00", "Tour type": "Shared tour or private charter", "Group size": "Charter boat up to 8 people", Pickup: "Free transport from hotels in the Cenang area", "Cancellation policy": CANCEL },
  itinerary: [{ text: "Pulau Dayang Bunting (Lake of Pregnant Maiden)" }, { text: "Pulau Singa Besar" }, { text: "Pulau Beras Basah" }],
  incl: ["Free transport from hotels and resorts in the Cenang area"], inclTbc: true, notIncl: ["Dayang Bunting entrance fee, paid on the day"],
  start: ["Morning departure 9:00 – 13:00", "Afternoon departure 14:00 – 18:00", PICK_WA], bring: BRING,
  good: [T("Dayang Bunting entrance fee: RM 6 foreigners, RM 3 Malaysians (to be confirmed)", "Dayang Bunting entrance fee"), "Adult RM 55 · child RM 35 · private charter boat RM 350 (up to 8 people)."],
  routes: ["island"], opts: ["ih", "ihc"], def: "ih", kids: true,
  related: ["jetski-package-a", "sunset-private-cruise", "mangrove-tour"]
});

pages.push({
  slug: "mangrove-kayaking", title: "Langkawi Mangrove Kayaking", badge: "Guided", group: "kayak", photo: "kayak",
  gallery: ["kayak", "mangrove", "island"],
  overview: "Paddle a kayak through the mangrove channels with a professional guide, then stop for lunch at a floating fish farm restaurant and a swim. Choose fun kayaking or the professional tour.",
  facts: { Duration: T("Confirmed on WhatsApp", "kayak duration"), "Tour type": "Guided kayak tour", "Group size": T("Confirmed on WhatsApp", "kayak group size"), Pickup: "Pick-up included", "Cancellation policy": CANCEL },
  mangroves: true,
  itinerary: [{ text: "Guided paddle through the mangrove channels" }, { text: "Lunch at a floating fish farm restaurant" }, { text: "Swim break" }],
  incl: ["Pick-up", "Safety arrangements", "Drinking water", "Professional guide", "Lunch at a floating fish farm restaurant"], inclTbc: true,
  start: [PICK_WA], bring: BRING,
  good: [T("Price per person to be confirmed on WhatsApp", "kayak price per person"), T("Meeting point confirmed on WhatsApp", "kayak location")],
  routes: [], routeNote: "Kayak start point confirmed on WhatsApp. The map shows the shop.", opts: ["kf", "kp"], def: "kf",
  related: ["mangrove-tour", "mangrove-sharing-boat", "island-hopping"]
});

pages.push({
  slug: "fishing-trip", title: "Fishing Trip", badge: "4 hours", group: "fishing", photo: "fishing",
  gallery: ["fishing", "cruiseSun", "island"],
  overview: "Four hours at sea on your own boat with a boatman, by day or by night, with trolling and deep-sea options. Up to 5 people per boat; you choose the starting point.",
  facts: { Duration: "4 hours", "Tour type": "Private boat", "Group size": "Up to 5 people per boat", Pickup: "Starting point of your choice", "Cancellation policy": CANCEL },
  itinerary: [{ text: "Departure from the starting point you choose" }, { text: "4 hours fishing: day, night, trolling or deep sea" }],
  incl: ["Boat and boatman", "Fishing line", "Bait"], inclTbc: true,
  start: ["Daily, by arrangement", PICK_WA], bring: BRING,
  good: ["Day RM 550 · Night RM 800 · Trolling & fishing RM 550 · Deep sea fishing RM 800 (per boat)."],
  routes: [], routeNote: "Starting point of your choice. The map shows the shop.", opts: ["fd", "fn", "ft", "fs"], def: "fd",
  related: ["island-hopping", "sunset-private-cruise", "jetski-package-a"]
});

[["sunset-private-cruise", "Sunset Private Cruise", "cs", "cruiseSun", "A private cruise at sunset for your group."],
 ["sunset-dinner-cruise", "Sunset Dinner Cruise", "cd", "cruiseSun", "Dinner on board while the sun goes down over the islands."],
 ["island-private-drop", "Island Private Drop", "cp", "cruiseDay", "A private boat that drops your group on an island."]].forEach(c => pages.push({
  slug: c[0], title: c[1], badge: "Cruise", group: "cruise", photo: c[3],
  gallery: [c[3], c[3] === "cruiseSun" ? "cruiseDay" : "cruiseSun", "island"],
  overview: c[4] + " Ask the shop on WhatsApp for the price, the times and what is included.",
  facts: { Duration: T("Confirmed on WhatsApp", "cruise duration"), "Tour type": "Private cruise", "Group size": T("Confirmed on WhatsApp", "cruise group size"), Pickup: PICK_WA, "Cancellation policy": CANCEL },
  itinerary: [T("Route confirmed on WhatsApp", "cruise route")].map(x => x),
  incl: [], inclTbc: true, start: [PICK_WA], bring: BRING,
  good: [T("Price on request: ask on WhatsApp", "cruise price")],
  routes: [], routeNote: "Route confirmed on WhatsApp. The map shows the shop.", opts: [c[2]], def: c[2],
  related: ["sunset-private-cruise", "sunset-dinner-cruise", "island-private-drop"].filter(x => x !== c[0]).concat(["island-hopping"]).slice(0, 3)
}));

export const PAGES = pages;
export const MANGROVES_TEXT = MANGROVES;

// ---------- longer texts (added 15 Dec 2026). Descriptive only: no prices, times or policies here. ----------
export const STOP_DESC = {
  "Boat cruise": "A slow ride along the Kilim river, between limestone cliffs and walls of mangrove trees.",
  "Bat Cave": "A cave inside a limestone hill by the river where bats roost during the day. You walk through it on a short boardwalk.",
  "Fish farm visit": "A floating fish farm on the river, where fish are raised in net pens and you can see them up close.",
  "Eagle watching": "Eagles and kites circle above the river. Langkawi is known for its birds of prey.",
  "Eagle watching / feeding": "Eagles and kites circle and dive close to the water. Langkawi is known for its birds of prey.",
  "Eagle feeding": "Eagles and kites dive close to the boat. Langkawi is known for its birds of prey.",
  "Andaman Sea view": "Where the river meets the open sea: the Andaman Sea and, on clear days, the islands to the north.",
  "Andaman Sea": "Where the river meets the open sea: the Andaman Sea and, on clear days, the islands to the north.",
  "Andaman Sea cruise (view of Thailand)": "Out of the river mouth onto the open sea, with a view towards the islands of Thailand.",
  "Crocodile Cave": "A low cave in the limestone near the river mouth. Whether the boat goes through depends on the tide.",
  "Beras Basah Island": "A small island with a white sand beach and clear water. You get off the boat here.",
  "Dangli Island (fishing spot)": "A small island used as a fishing spot. You get off the boat here.",
  "Dangli Island": "A small island off the north coast, used as a fishing spot.",
  "Feeding fish": "If you want, you can feed the fish from the boat.",
  "Mangrove river cruise": "A ride along the Kilim river between limestone cliffs and mangrove forest.",
  "Monkey feeding": "Macaques live along the riverbanks and often come close to the boats.",
  "Gorilla Mountain": "A limestone hill whose outline looks like a gorilla's face.",
  "Kilim Geopark icon": "A photo stop at the Kilim Geoforest Park sign and landmark.",
  "Shoes Island": "A small rocky island known for its shape.",
  "Lake of Pregnant Maiden": "A freshwater lake on Pulau Dayang Bunting, just behind a thin limestone ridge from the sea. Time to swim.",
  "Intan Kecil Island (snorkelling)": "A small island with clear water. Snorkelling stop.",
  "Tubah Island (mangrove)": "Mangrove channels around Pulau Tuba, ridden slowly on the jet ski.",
  "Eagle Square (Kuah)": "The big eagle statue on the Kuah waterfront, Langkawi's best-known landmark.",
  "6 private islands": "A run past six small islands of the southern archipelago.",
  "Limestone side view": "The limestone cliffs of the islands seen from the water.",
  "Eco visit": "A nature stop along the way.",
  "Dayang Bunting": "The largest island south of Langkawi, home of the Lake of Pregnant Maiden.",
  "Mangrove tour": "A ride through the mangrove channels.",
  "Seafood restaurant": "A stop at a seafood restaurant on the way.",
  "Buffalo farm (feed the buffaloes)": "A farm with water buffaloes. You stop and feed them.",
  "Paddy field": "The trail runs along green rice fields, typical of inland Langkawi.",
  "Water dam": "A stop by a dam and its reservoir.",
  "Rubber tree farm": "Rows of rubber trees. The bark is cut to collect the white latex.",
  "Rubber tree plantation": "Rows of rubber trees. The bark is cut to collect the white latex.",
  "Pine tree plantation": "A shaded stretch of trail under pine trees.",
  "Hidden waterfall": "A small waterfall in the forest at the far end of the trail.",
  "Pulau Dayang Bunting (Lake of Pregnant Maiden)": "A short walk from the jetty to a freshwater lake inside the island. Swimming is allowed in the lake.",
  "Pulau Singa Besar": "A large forested island south of Langkawi, known for eagle sightings.",
  "Pulau Beras Basah": "A small island with a white sand beach and clear, shallow water. Time to swim and relax.",
  "Guided paddle through the mangrove channels": "Your guide leads the way through narrow channels where the boats can't go.",
  "Lunch at a floating fish farm restaurant": "Lunch on a restaurant built on a floating fish farm.",
  "Swim break": "Time to cool off in the water before heading back.",
  "Departure from the starting point you choose": "Tell the shop where you want to start when you book.",
  "4 hours fishing: day, night, trolling or deep sea": "The boatman takes you to the fishing spots for the option you choose."
};

export const ABOUT = {
  mangrove: [
    "Kilim Geoforest Park is a river and mangrove forest on the north-east of Langkawi, closed in by limestone cliffs that are millions of years old. The best way to see it is from a small boat, slowly, stopping wherever there is something to look at.",
    "With a private package the boat is only for your group, from 1 to 10 people, and the price is per boat. The longer the package, the more stops: the 3- and 4-hour packages add islands where you get off the boat."
  ],
  sharing: [
    "The sharing boat is the budget way to see the Kilim mangroves: you pay per person and share the boat with other travellers.",
    "Hotel pick-up and return, a guide and a lunch stop are part of the trip. The three prices only change what you eat at lunch: without food, with fried rice or with BBQ seafood."
  ],
  jetski: [
    "The jet ski tours leave the coast behind and ride between the limestone islands south of Langkawi. Each rider drives their own jet ski, single or double.",
    "Package A is the short version with snorkelling. Packages B and C go further, through the mangrove of Tubah Island to Eagle Square in Kuah. Package C is the full day, with Dayang Bunting and a seafood stop."
  ],
  atv: [
    "The ATV rides go inland, away from the beaches: rice fields, a dam, rubber and pine plantations and, on the longer packages, a waterfall in the forest.",
    "The ATVs are automatic, so you don't need experience with gears. A guide rides with you and you get a helmet and water."
  ],
  island: [
    "Island hopping is the classic Langkawi half-day by boat. You visit three islands in the archipelago south of the main island: a freshwater lake, an island known for eagles and a white sand beach.",
    "There are two departures a day, morning and afternoon. Join the shared boat and pay per person, or charter a private boat for your group of up to 8."
  ],
  kayak: [
    "Kayaking is the quiet way into the mangroves: no engine, so you hear the birds and can enter channels the boats can't reach.",
    "A professional guide leads the group, and the trip includes pick-up, safety arrangements, water and lunch on a floating fish farm restaurant, with time for a swim."
  ],
  fishing: [
    "The fishing trip is a private boat with a boatman for up to 5 people, for 4 hours. Choose day or night fishing, trolling or deep sea fishing.",
    "Line and bait are included, and you decide where the trip starts."
  ],
  cruise: [
    "The cruises are private trips on the water around Langkawi. The shop arranges the boat and the route for your group.",
    "Ask on WhatsApp for the price, the times and what is included."
  ]
};

export const WHICH = {
  mangrove: "Short on time? Basic covers the main sights in 2 hours. Want a swim stop? Standard adds Beras Basah Island. Want the longest trip with fishing at Dangli Island? Take Premium.",
  jetski: "First time on a jet ski or short on time? Package A. Want the mangrove too? Package B. Want the whole day with lunch? Package C.",
  atv: "First ride or with children? Package C, 30 to 40 minutes. Want the waterfall? Package B, our most popular. Want the buffaloes too? Package A."
};

// Practical tips per group. General advice only: no prices, times or policies.
export const TIPS = {
  mangrove: [
    "Morning trips are usually cooler and the light on the cliffs is softer for photos.",
    "Keep bags closed near the riverbanks: the macaques are used to boats and grab food.",
    "Bring a dry bag or a zip bag for your phone. The boats are open and spray reaches you on the sea stretch.",
    "On the island stops you walk on sand and rocks: sandals that can get wet are easier than trainers."
  ],
  sharing: [
    "Be ready at your hotel lobby a few minutes before the pick-up time the shop sends you.",
    "Tell the shop when you book if anyone in your group has a food allergy, so lunch can be checked.",
    "Keep bags closed near the riverbanks: the macaques are used to boats and grab food.",
    "Bring a dry bag or a zip bag for your phone."
  ],
  jetski: [
    "Wear sunscreen that resists water and a top with sleeves: you spend hours in the sun with no shade.",
    "Sunglasses with a strap stay on at speed. Loose hats don't.",
    "Leave valuables at the hotel and carry your phone in a waterproof pouch.",
    "If you are not sure about driving, a double jet ski lets one person drive while the other rides."
  ],
  atv: [
    "You will get dusty or muddy depending on the weather: wear clothes you don't mind washing.",
    "Closed shoes protect your feet from stones and from the hot engine.",
    "Drink the water you are given, especially on the longer packages in the middle of the day.",
    "Remember the Friday break from 12:00 to 14:00 when you choose your time."
  ],
  island: [
    "Bring swimwear under your clothes: there is time to swim at the lake and on the beach.",
    "At the lake, keep food and plastic bags out of sight. Macaques live around the path.",
    "The walk from the jetty to the lake has steps: sandals with a strap are better than flip-flops.",
    "Morning departures usually have calmer sea; afternoon departures end closer to sunset."
  ],
  kayak: [
    "Wear clothes that can get wet and dry quickly. You will splash yourself paddling.",
    "A hat and sunscreen help: the channels are shaded but the open stretches are not.",
    "No experience needed: the guide shows you how to paddle before you start.",
    "Bring a dry bag or a zip bag for your phone."
  ],
  fishing: [
    "If you get seasick, take your remedy before the boat leaves, not once you feel unwell.",
    "Bring a cap, sunscreen and water for day trips, and a light jacket for night fishing.",
    "Bring a cooler bag if you plan to take fish back."
  ],
  cruise: [
    "Tell the shop the size of your group and the date first, so they can check boats and times.",
    "For sunset trips, ask what time the boat leaves: sunset time in Langkawi changes little through the year.",
    "Bring a light layer: on the water the evening breeze feels cooler than on land."
  ]
};

// FAQ per group. Every answer comes from confirmed data; unknowns point to WhatsApp.
export const FAQ = {
  mangrove: [
    ["How many people fit on the boat?", "From 1 to 10 people. The price is for the whole boat, so it is the same for 2 people or for 10."],
    ["Do we share the boat with other people?", "No. The Basic, Standard and Premium packages are private. If you prefer to pay per person and share, see the Mangrove Sharing Boat."],
    ["What is the difference between the packages?", "Length and stops. Basic is 2 hours, Standard adds Beras Basah Island in 3 hours, Premium is 4 hours and adds Dangli Island and fish feeding."],
    ["Are park fees included?", "Park entrance fees are paid on the day. The shop tells you the amount on WhatsApp."],
    ["Can I book online?", "Yes. You pay a 10% deposit online, refundable up to 72 hours before the start. The rest is paid at the shop on the day."],
    ["What happens if the weather is bad?", "If the shop cancels for weather, sea conditions or safety, the deposit is refunded in full."]
  ],
  sharing: [
    ["What is included?", "Hotel pick-up and return, the boat trip with a guide and a lunch stop. The price depends on the lunch: without food RM 100, fried rice RM 120 or BBQ seafood RM 150 per person."],
    ["How long does it last?", "The shop confirms the duration and pick-up time on WhatsApp."],
    ["Can I book online?", "Yes. You pay a 10% deposit online, refundable up to 72 hours before the start."]
  ],
  jetski: [
    ["What is a single or double jet ski?", "Single is one person on the jet ski. Double is two people on the same jet ski, and the price is per jet ski."],
    ["Which packages include the mangrove?", "Packages B and C. Package A is the short trip with snorkelling."],
    ["Can I book online?", "Yes. You pay a 10% deposit online, refundable up to 72 hours before the start. The rest is paid at the shop on the day."],
    ["What happens if the sea is rough?", "If the shop cancels for weather, sea conditions or safety, the deposit is refunded in full."]
  ],
  atv: [
    ["What are the opening hours?", "Every day from 9:00 to 17:00. On Friday the ATVs stop from 12:00 to 14:00."],
    ["How many people per ATV?", "The shop confirms it on WhatsApp. The price is per ATV."],
    ["Do I need experience?", "The ATVs are automatic, so there are no gears to change. You ride at your own risk."],
    ["Can I book online?", "Not yet. Send your date and package on WhatsApp and the shop confirms it."]
  ],
  island: [
    ["How much does it cost?", "On the shared boat, RM 55 per adult and RM 35 per child. A private charter boat for up to 8 people is RM 350."],
    ["Is hotel transport included?", "Transport from hotels in Pantai Cenang is free. For other areas, ask on WhatsApp."],
    ["Is there an entry fee at Dayang Bunting?", "The shop confirms the amount on WhatsApp. It is paid on the day."],
    ["Can I book online?", "Yes. You pay a 10% deposit online, refundable up to 72 hours before the start."]
  ],
  kayak: [
    ["Is the price per person?", "The shop is confirming whether the price is per person. Ask on WhatsApp before you book."],
    ["What is the difference between Fun and Professional?", "Both are guided trips in the mangrove. The shop explains the difference in route and length on WhatsApp."],
    ["Can I book online?", "Not yet. Book on WhatsApp or at the counter."]
  ],
  fishing: [
    ["How many people fit on the boat?", "Up to 5 people. The price is for the whole boat."],
    ["What is included?", "The boatman, the boat, line and bait for 4 hours."],
    ["Can I book online?", "Yes. You pay a 10% deposit online, refundable up to 72 hours before the start."]
  ],
  cruise: [
    ["How much does a cruise cost?", "The shop gives the price on WhatsApp, depending on the cruise, the date and the size of your group."],
    ["Can I book online?", "Not yet. Send your date and group size on WhatsApp."]
  ]
};
