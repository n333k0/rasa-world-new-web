// The page's content, kept in one place so copy changes don't need to touch the layout.
// Copy follows the client's "Website Copy" doc (tab "Neeko 4.0" and Chloe's comments of 2026-12-02).

// every image is the site's own copy (12-15): rasaworld.com will point at this site, so nothing may load from it
const R = `${import.meta.env.BASE_URL}assets/img/rw`;
/** Where the site lives ("./": works at a domain's root and in a sub-folder, e.g. GitHub Pages). */
export const B = import.meta.env.BASE_URL;
/** /final-v3/ (Ahmad, call of 12-28): the slimmed-down version that goes live first. One network of people, places and
 *  experiences, our own technology underneath; no "events", "production", "entertainment" or "venues" in the copy. */
export const V3 = import.meta.env.VITE_VARIANT === "v3";
const F = `${B}assets/img/final`;

export const NAV = [
  { n: "/01", label: "What we do", href: "#ecosystem" },
  { n: "/02", label: "IPs", href: "#universes" },
  { n: "/03", label: "Technology", href: "#tabulah" },
  { n: "/04", label: "Moments", href: "#moments" },
  { n: "/05", label: "Work", href: "#work" },
  { n: "/06", label: "News", href: `${B}pages/press.html` },
];

// the inner pages, listed under the sections in the phone menu (owner, 2026-12-09: "where could I see the Tabulah sections?")
export const PAGES = [
  { label: "Atelier", href: `${B}pages/atelier.html` },
  { label: "Tabulah", href: `${B}pages/tabulah.html` },
  { label: "Case studies", href: `${B}pages/case-studies.html` },
  { label: "About", href: `${B}pages/our-story.html` },
  { label: "Press", href: `${B}pages/press.html` },
  { label: "Calendar", href: `${B}pages/event-calendar.html` },
];

/** V3: Home first; no Tabulah (software off for now) and no About until it is rewritten (Ahmad, 12-29). */
export const NAV_PAGES = V3 ? [{ label: "Home", href: "#top" }, ...PAGES.filter((p) => p.label !== "Tabulah" && p.label !== "About")] : PAGES;

/** V3: one button for everyone who wants in, then a door for people, brands and places. */
export const ACCESS = [
  { k: "People", t: "Join the community", d: "Experiences, friends and the places that bring them together.", href: "https://www.rasa.fyi", ext: true },
  { k: "Brands", t: "Work with us", d: "Reach our community, or create a new experience together.", href: `${B}pages/start-your-event.html` },
  { k: "Places", t: "Partner your space", d: "Bring our network to your space.", href: `${B}pages/contact.html` },
];

export const EVENT = V3
  /* V3 (12-29): the next show, from RASA's own press page and the ticket page on rasa.fyi */
  ? { name: "Pier Play San Diego", where: "Broadway Pier", when: "Jan 23, 2027", href: "https://www.rasa.fyi/events" }
  : { name: "Nights of Wonder", where: "Transamerica Pyramid", when: "Dec 10–27", href: "#monuments" };

export const HERO = {
  // served from the site itself (owner, 2026-12-09: the film went missing on a phone); same files as rasaworld.com
  video: `${B}assets/img/final/hero-atelier-hd.mp4`,
  videoM: `${B}assets/img/final/hero-atelier-m.mp4`,
  bg: `${B}assets/img/final/hero-atelier-bg.mp4`,
  poster: `${B}assets/img/final/hero-atelier-poster.webp`,
};

/** The three names on the particle world (hero). ll = the point on the globe each line goes to (lon,lat). */
export const HUD = [
  { k: "/01", t: "RASA Creates", d: "Original entertainment built to travel.", href: "#universes", ll: "-118.24,34.05", pos: "a" },
  { k: "/02", t: "Atelier by RASA", d: "Brand strategy and live production.", href: `${B}pages/atelier.html`, ll: "-0.13,51.51", pos: "b" },
  { k: "/03", t: "Tabulah", d: "The technology behind every RASA experience.", href: "#tabulah", ll: "-46.63,-23.55", pos: "c" },
];

/** V3: the three dimensions on the world; experiences are where they meet, our technology connects them. */
export const HUD_V3 = [
  { k: "/01", t: "People", d: "A global community that brings its friends.", href: "#moments", ll: "-118.24,34.05", pos: "a" },
  { k: "/02", t: "Places", d: "The world's most iconic places.", href: "#footprint", ll: "-0.13,51.51", pos: "b" },
  { k: "/03", t: "Experiences", d: "Curated around the world, powered by our own technology.", href: "#universes", ll: "-46.63,-23.55", pos: "c" },
];

/** The intro block: one card, three lines that slide on their own (Atlas Card reference). */
export const SLIDES = [
  { k: "Launch", n: "RASA Creates", t: "Launch experiences.", d: "Original entertainment built to travel.", img: `${R}/monuments-slide-02-BZnP82WB.jpg`, cap: "Monuments · Palace of Fine Arts, San Francisco", href: "#universes" },
  { k: "Scale", n: "Atelier by RASA", t: "Scale communities.", d: "Brand strategy and live production.", img: `${F}/carousel/pier-play-day2-4.webp`, cap: "Pier Play · Santa Monica Pier", href: `${B}pages/atelier.html` },
  { k: "Automate", n: "Tabulah", t: "Automate operations.", d: "The technology behind every RASA experience.", img: `${F}/tabulah-mockup.webp`, cap: "Tabulah · check-in, guest data and the event dashboard", href: "#tabulah", ui: true },
];

/** Tabula rasa: photos around the line. depth = how fast each drifts with the scroll. */
export const SLATE = [
  { src: `${F}/carousel/rasa-09-carles.webp`, cls: "s1", depth: 0.12 },
  { src: `${F}/carousel/main9.webp`, cls: "s2", depth: 0.2 },
  { src: `${F}/carousel/thrill-city-6662-b.webp`, cls: "s3", depth: 0.1 },
  { src: `${F}/carousel/finca-delica-73.webp`, cls: "s4", depth: 0.24 },
  { src: `${F}/carousel/blondish-eiffel.webp`, cls: "s5", depth: 0.14 },
  { src: `${F}/carousel/pier-play-andrew-5.webp`, cls: "s6", depth: 0.22 },
  { src: `${F}/carousel/dsc07807.webp`, cls: "s7", depth: 0.3 },
  { src: `${F}/carousel/comic-con.webp`, cls: "s8", depth: 0.08 },
  { src: `${F}/carousel/398a8900.webp`, cls: "s9", depth: 0.08 },
  { src: `${F}/carousel/rasa-afters-2279.webp`, cls: "s10", depth: 0.26 },
  { src: `${F}/carousel/google-esf-380.webp`, cls: "s11", depth: 0.16 },
  { src: `${F}/carousel/finca-delica-60.webp`, cls: "s12", depth: 0.28 },
  { src: `${F}/carousel/pier-play-8104.webp`, cls: "s13", depth: 0.12 },
  { src: `${F}/carousel/rasa-23-carles.webp`, cls: "s14", depth: 0.18 },
  { src: `${F}/carousel/thrill-city-6294.webp`, cls: "s15", depth: 0.34 },
];

export const VENUES = [
  { src: `${F}/venues/palace-of-fine-arts.webp`, t: "Palace of Fine Arts", p: "San Francisco" },
  { src: `${F}/venues/img-5144.webp`, t: "Eiffel Tower", p: "Paris" },
  { src: `${F}/venues/transamerica-pyramid.webp`, t: "Transamerica Pyramid", p: "San Francisco" },
  { src: `${F}/venues/pier-play-la-9.webp`, t: "Santa Monica Pier", p: "Los Angeles" },
  { src: `${F}/venues/finca-delica.webp`, t: "Finca Delica", p: "Ibiza" },
  { src: `${F}/venues/cove-beach-2.webp`, t: "Cove Beach", p: "Dubai" },
  { src: `${F}/venues/seaspice.webp`, t: "Seaspice", p: "Miami" },
  { src: `${F}/venues/rasa-075-carles.webp`, t: "Villa sunset", p: "Ibiza" },
  { src: `${F}/venues/six-flags-magic-mountain.webp`, t: "Six Flags Magic Mountain", p: "Los Angeles" },
  { src: `${F}/venues/w-hotel-hollywood.webp`, t: "W Hotel Hollywood", p: "Los Angeles" },
  { src: `${F}/venues/bob-hope-hall.webp`, t: "Bob Hope Patriotic Hall", p: "Los Angeles" },
  { src: `${F}/venues/google-campus.webp`, t: "Google Campus", p: "Mountain View" },
  { src: `${F}/venues/nightingale.webp`, t: "Nightingale", p: "Los Angeles" },
  { src: `${F}/venues/h-lorenzo.webp`, t: "H. Lorenzo", p: "Los Angeles" },
];

// client round (12-24): shorter headers, the Tabulah card shows the product photo with the partner logos (Drive, cut out),
// and a fourth card for the venues
export const PILLARS = [
  { n: "/01 RASA Creates", t: "Original entertainment.", d: "We create original festivals and live entertainment brands, with formats built to grow across cities.", go: "See the IPs", href: "#universes", img: `${R}/pier-play-crowd.webp` },
  { n: "/02 Atelier by RASA", t: "Strategy and production.", d: "We design and produce experiences for brands, using the creative expertise, technology and production capabilities behind our own events.", go: "About Atelier", href: `${B}pages/atelier.html`, img: `${R}/stats-google-hd-t8VwnFEH.webp` },
  { n: "/03 Tabulah", t: "Technology that scales.", d: "Tabulah brings ticketing, CRM, guest lists and marketing into one platform. We built it to run our own experiences, automate operations and grow our communities across cities.", go: "About Tabulah", href: `${B}pages/tabulah.html`, img: `${F}/tabulah/phones-logos.webp`, contain: true },
  { n: "/04 Venues", t: "Iconic venues.", d: "From the Transamerica Pyramid Center and the Santa Monica Pier to Six Flags Magic Mountain and Cove Beach in Dubai, we bring experiences to landmark places.", go: "See the venues", href: "#footprint", img: `${F}/cases/transamerica/01-transamerica-pyramid.webp` },
];

export const PILLARS_V3 = [
  { n: "/01 Experiences", t: "A global network of experiences.", d: "We create and curate a global network of experiences around the world, in the places people want to be.", go: "See the experiences", href: "#universes", img: `${R}/pier-play-crowd.webp` },
  { n: "/02 Brands", t: "The most exciting brands.", d: "We work with the most exciting brands in the world, to bring our people to them or to build new experiences together.", go: "About Atelier", href: `${B}pages/atelier.html`, img: `${R}/clickup-2-B3KglfsG.webp` },
  { n: "/03 Technology", t: "Built for our people.", d: "We build our own technology, so we can serve our community and our brands better than anyone out there.", img: `${F}/tabulah/phones-logos.webp`, contain: true },
  { n: "/04 Places", t: "Iconic places.", d: "From the Transamerica Pyramid Center and the Santa Monica Pier to Six Flags Magic Mountain and Cove Beach in Dubai, we bring our community to landmark places.", go: "See the places", href: "#footprint", img: `${F}/cases/transamerica/01-transamerica-pyramid.webp` },
] as { n: string; t: string; d: string; go?: string; href?: string; img: string; contain?: boolean }[];

export const NUMBERS = [
  { v: 200, s: "+", k: "Experiences" },   // client round (12-24): was "Events delivered"
  { v: 12, s: "+", k: "Cities across three regions" },
  { v: 137, s: "K+", k: "Community members" },
  { v: 1, s: "B+", k: "Social reach and impressions" },
  { v: 1, s: "M+", k: "Square feet activated" },
];

export type World = { id?: string; name: string; place: string; d: string; stats: [string, string][]; img?: string; video?: string; poster?: string; href?: string };
export const WORLDS: World[] = [
  { name: "Thrill City", place: "Six Flags · Los Angeles", d: "RASA created Thrill City with Six Flags to bring a music festival inside one of the world's most recognizable theme parks.", stats: [["3.7M", "impressions"], ["2", "sell-out events"], ["6.5K", "attendees"]], img: `${R}/gallery-sixflags-BDv-u1_z.webp`, href: `${B}pages/case-thrill-city.html` },
  { name: "Pier Play", place: "Los Angeles · San Francisco · San Diego", d: "Pier Play is RASA's signature waterfront music festival, turning piers into open-air playgrounds with immersive art and premium hospitality.", stats: [["6", "consecutive sell-outs"], ["800%", "growth"], ["7.5M+", "social impressions"]], video: `${R}/pierplay-bg.mp4`, poster: `${R}/pier-play-crowd.webp`, href: `${B}pages/case-pier-play.html` },
  { name: "Portalverse", place: "L.A. Convention Center", d: "An entertainment experience built around the imagination of fan culture. Portalverse brings live music, creative production and cosplay together as L.A. Comic Con's official afterparty.", stats: [["150K", "attendees at Comic Con"], ["2", "years running strong"], ["95%", "want to come back"]], img: `${R}/portalverse.webp`, href: `${B}pages/case-portalverse.html` },
  { id: "monuments", name: "Monuments", place: "Palace of Fine Arts · Eiffel Tower · Transamerica Pyramid", d: "A global series transforming iconic landmarks into one-night-only, deeply sensory experiences. Bringing live entertainment, immersive production and art into the world's most remarkable spaces.", stats: [["6.7K", "people at the sold-out debut"], ["3+", "landmarks"]], img: `${R}/monuments-slide-02-BZnP82WB.jpg` },
];

export const WORLDS_V3: World[] = WORLDS.map((w) =>
  w.name === "Pier Play" ? { ...w, video: undefined, poster: undefined, img: `${F}/carousel/pier-play-8104.webp`, d: "Pier Play is RASA's signature waterfront music festival, turning piers into open-air playgrounds with immersive art and hospitality." }
  : w.name === "Portalverse" ? { ...w, d: "An experience built around the imagination of fan culture. Portalverse brings live music, art and cosplay together as L.A. Comic Con's official afterparty." }
  : w.name === "Monuments" ? { ...w, d: "A global series turning iconic landmarks into one-night-only, deeply sensory experiences, with live music and immersive art in the world's most remarkable spaces." }
  : w);

export const CASES = [
  { slug: "hawkefest-2026", k: "Santa Monica Pier, CA", t: "Hawkefest 2026: a Renaissance takeover of the Santa Monica Pier", img: `${R}/hawkefest-card.webp` },
  { slug: "hlorenzo-mowalola-miss-sixty", k: "H. Lorenzo, Los Angeles", t: "H. Lorenzo: Mowalola × Miss Sixty launch", img: `${R}/hlorenzo-mowalola-cover.webp` },
  { slug: "google-visitor-experience", k: "Mountain View", t: "Google Visitor Experience: Endless Summer Festival", img: `${R}/case-google--RZdNVEq.webp` },
  { slug: "portalverse", k: "Los Angeles", t: "Portalverse: L.A. Comic Con's official closing", img: `${R}/case-portalverse-Bd66J1Ry.webp` },
  { slug: "delta", k: "Miami", t: "Delta: celebrating 80 years of service in Miami", img: `${R}/delta-hero-collage.webp` },
  { slug: "honey-birdette", k: "Los Angeles", t: "Honey Birdette × Playboy's 'Club Honey'", img: `${R}/case-honeybirdette-Cv8kaL8w.webp` },
  { slug: "rivian", k: "Los Angeles, CA", t: "Rivian during Frieze Los Angeles", img: `${R}/frieze-live-painting.webp` },
  { slug: "aston-martin", k: "Six Flags Magic Mountain", t: "Aston Martin Galpin", img: `${R}/astonmartin-3-BaHCbhlY.webp` },
  { slug: "pier-play", k: "Santa Monica Pier", t: "Pier Play at the Santa Monica Pier", img: `${R}/case-pierplay-BB06VCA4.webp` },
  { slug: "thrill-city", k: "Six Flags Magic Mountain", t: "Thrill City at Six Flags Magic Mountain", img: `${R}/case-sixflags-DLY0lQ8i.webp` },
  { slug: "lafw", k: "W Hotel Hollywood", t: "LA Fashion Week 2025: the official afterparty", img: `${R}/case-lafw-C8hyXqqN.webp` },
  { slug: "clickup", k: "Nightingale, Los Angeles", t: "ClickUp at the LA Tech Week closing party", img: `${R}/clickup-3-BnDIYDXu.webp` },
];

/** V3: every case card is a clean photo, no logo collage (Ahmad: "just a really good picture"). */
const CASE_PHOTO: Record<string, string> = {
  "hawkefest-2026": "hawkefest-knights.webp", "hlorenzo-mowalola-miss-sixty": "hlorenzo-Mowalola_6.webp", "google-visitor-experience": "google-1-C3mwkoBj.webp",
  portalverse: "portalverse-1-uBt7Lbkn.webp", delta: "delta-3.webp", "honey-birdette": "honeybirdette-3-6931LT7F.webp", rivian: "rivian-3-CYfx55qM.webp",
  "aston-martin": "astonmartin-1-BG9StIsc.webp", "pier-play": "pierplay-1-Cyg1Hpis.webp", "thrill-city": "thrillcity-3-Bvi9qofL.webp",
  lafw: "lafw-4-ByLqIkyz.webp", clickup: "clickup-1-shk3Q79V.webp",
};
export const CASES_V3 = CASES.map((c) => ({ ...c, img: `${R}/${CASE_PHOTO[c.slug] || ""}` }));

export const FOOT_COLS_V3 = [
  { k: "RASA World", links: [["Home", "#top"], ["Experiences", "#universes"], ["Iconic places", "#footprint"], ["For brands: Atelier by RASA", `${B}pages/atelier.html`]] },
  { k: "Work", links: [["Case studies", `${B}pages/case-studies.html`], ["Press", `${B}pages/press.html`], ["Calendar", `${B}pages/event-calendar.html`]] },
  { k: "Get in touch", links: [["Join the community", "https://www.rasa.fyi"], ["Work with us", `${B}pages/start-your-event.html`], ["Contact", `${B}pages/contact.html`], ["Instagram", "https://www.instagram.com/rasa.us/"], ["LinkedIn", "https://www.linkedin.com/company/rasa-group-us/"]] },
] as { k: string; links: [string, string][] }[];

export const FOOT_COLS = [
  { k: "What we do", links: [["RASA World home", "#top"], ["Our corporate events: Atelier by RASA", `${B}pages/atelier.html`], ["Event technology", `${B}pages/tabulah.html`], ["Our ecosystem & IPs", "#universes"]] },
  { k: "Who we serve", links: [["Brand leaders", `${B}pages/brand-leaders.html`], ["Agencies & teams", `${B}pages/agency-and-teams.html`]] },
  { k: "About", links: [["Our story", `${B}pages/our-story.html`], ["Our values", `${B}pages/our-values.html`], ["Corporate services", `${B}pages/services.html`]] },
  { k: "Insights", links: [["Case studies", `${B}pages/case-studies.html`], ["Blog", `${B}pages/blog.html`], ["Experiential marketing guide", `${B}pages/blog-ultimate-guide-to-experiential-marketing.html`], ["Press", `${B}pages/press.html`]] },
  { k: "Event calendar", links: [["Event calendar", `${B}pages/event-calendar.html`], ["Attend our community events", "https://www.rasa.fyi/events"]] },
  { k: "Get in touch", links: [["Contact", `${B}pages/contact.html`], ["Start your event brief", `${B}pages/start-your-event.html`], ["Instagram", "https://www.instagram.com/rasa.us/"], ["LinkedIn", "https://www.linkedin.com/company/rasa-group-us/"]] },
] as { k: string; links: [string, string][] }[];

/** Tabulah, more of the platform (Tristan, 2026-12-09), from rasaworld.com/tabulah: the six features and the results. */
export const TAB_FEATS = [
  { t: "Free RSVP & paid ticketing", d: "Fast event creation for high-end, community-driven events: music, arts and exclusive brand collaborations.", img: `${B}assets/img/final/tabulah/rsvp-ticketing.webp`, fx: "rsvp" },
  { t: "Guest profiles, segmentation & CRM", d: "Guest-list management, AI-enhanced profiles and seamless audience curation.", img: `${B}assets/img/final/tabulah/guest-profiles.webp`, fx: "profiles" },
  { t: "Automated customer engagement", d: "Segmented outreach based on past behavior, tailoring offers and experiences to each guest.", img: `${B}assets/img/final/tabulah/automated-engagement.webp`, fx: "engage" },
  { t: "Guest messaging, email & SMS", d: "Personalized, one-to-one engagement at the moments that matter.", img: `${B}assets/img/final/tabulah/messaging.webp`, fx: "message" },
  { t: "Upsells & memberships", d: "Upgrades, loyalty programs and rewards that bring repeat guests back.", img: `${B}assets/img/final/tabulah/upsells.webp`, fx: "upsell" },
  { t: "Smart check-in & attendee profiling", d: "Guest insights captured at the door and throughout the event, enriching every profile.", img: `${B}assets/img/final/tabulah/check-in.webp`, fx: "checkin" },
];
