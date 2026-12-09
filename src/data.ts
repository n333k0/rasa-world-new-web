// The page's content, kept in one place so copy changes don't need to touch the layout.
// Copy follows the client's "Website Copy" doc (tab "Neeko 4.0" and Chloe's comments of 2026-12-02).

const R = "https://rasaworld.com";
/** Where the site lives ("./": works at a domain's root and in a sub-folder, e.g. GitHub Pages). */
export const B = import.meta.env.BASE_URL;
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

export const EVENT = { name: "Nights of Wonder", where: "Transamerica Pyramid", when: "Dec 10–27", href: "#monuments" };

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

/** The intro block: one card, three lines that slide on their own (Atlas Card reference). */
export const SLIDES = [
  { k: "Launch", n: "RASA Creates", t: "Launch experiences.", d: "Original entertainment built to travel.", img: `${R}/assets/monuments-slide-02-BZnP82WB.jpg`, cap: "Monuments · Palace of Fine Arts, San Francisco", href: "#universes" },
  { k: "Scale", n: "Atelier by RASA", t: "Scale communities.", d: "Brand strategy and live production.", img: `${F}/carousel/pier-play-day2-4.webp`, cap: "Pier Play · Santa Monica Pier", href: `${B}pages/atelier.html` },
  { k: "Automate", n: "Tabulah", t: "Automate operations.", d: "The technology behind every RASA experience.", img: `${F}/tabulah-mockup.webp`, cap: "Tabulah · check-in, guest data and the event dashboard", href: "#tabulah", ui: true },
];

/** Tabula rasa: photos around the line. depth = how fast each drifts with the scroll. */
export const SLATE = [
  { src: `${F}/carousel/rasa-09-carles.webp`, cls: "s1", depth: 0.12 },
  { src: `${F}/carousel/main9.webp`, cls: "s2", depth: 0.2 },
  { src: `${F}/carousel/thrill-city-6662.webp`, cls: "s3", depth: 0.1 },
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

export const PILLARS = [
  { n: "/01 RASA Creates", t: "Original entertainment built to travel.", d: "We create original festivals and live entertainment brands, with formats built to grow across cities.", go: "See the IPs", href: "#universes", img: `${R}/__l5e/assets-v1/ef782cdc-1af4-4d54-98de-c001bfa7549a/pier-play-crowd.webp` },
  { n: "/02 Atelier by RASA", t: "Brand strategy and live production.", d: "We design and produce experiences for brands, using the creative expertise, technology and production capabilities behind our own events.", go: "About Atelier", href: `${B}pages/atelier.html`, img: `${R}/assets/stats-google-hd-t8VwnFEH.webp` },
  { n: "/03 Tabulah", t: "The technology behind every RASA experience.", d: "Tabulah brings ticketing, CRM, guest lists and marketing into one platform. We built it to run our own experiences, automate operations and grow our communities across cities.", go: "About Tabulah", href: `${B}pages/tabulah.html`, img: `${F}/tabulah/phones-passes.webp`, contain: true, fx: "passes" },
];

export const NUMBERS = [
  { v: 200, s: "+", k: "Events delivered" },
  { v: 12, s: "+", k: "Cities across three regions" },
  { v: 137, s: "K+", k: "Community members" },
  { v: 1, s: "B+", k: "Social reach and impressions" },
  { v: 1, s: "M+", k: "Square feet activated" },
];

export type World = { id?: string; name: string; place: string; d: string; stats: [string, string][]; img?: string; video?: string; poster?: string; href?: string };
export const WORLDS: World[] = [
  { name: "Thrill City", place: "Six Flags · Los Angeles", d: "RASA created Thrill City with Six Flags to bring a music festival inside one of the world's most recognizable theme parks.", stats: [["3.7M", "impressions"], ["2", "sell-out events"], ["6.5K", "attendees"]], img: `${R}/assets/gallery-sixflags-BDv-u1_z.webp`, href: `${B}pages/case-thrill-city.html` },
  { name: "Pier Play", place: "Los Angeles · San Francisco · San Diego", d: "Pier Play is RASA's signature waterfront music festival, turning piers into open-air playgrounds with immersive art and premium hospitality.", stats: [["6", "consecutive sell-outs"], ["800%", "growth"], ["7.5M+", "social impressions"]], video: `${R}/__l5e/assets-v1/d30b809c-dc7e-4bbb-87d1-004cf2dbb6c9/pierplay-bg.mp4`, poster: `${R}/__l5e/assets-v1/ef782cdc-1af4-4d54-98de-c001bfa7549a/pier-play-crowd.webp`, href: `${B}pages/case-pier-play.html` },
  { name: "Portalverse", place: "L.A. Convention Center", d: "An entertainment experience built around the imagination of fan culture. Portalverse brings live music, creative production and cosplay together as L.A. Comic Con's official afterparty.", stats: [["150K", "attendees at Comic Con"], ["2", "years running strong"], ["95%", "want to come back"]], img: `${R}/__l5e/assets-v1/7f38cdac-aa7e-48db-a615-cc562fbb653a/portalverse.webp`, href: `${B}pages/case-portalverse.html` },
  { id: "monuments", name: "Monuments", place: "Palace of Fine Arts · Eiffel Tower · Transamerica Pyramid", d: "A global series transforming iconic landmarks into one-night-only, deeply sensory experiences. Bringing live entertainment, immersive production and art into the world's most remarkable spaces.", stats: [["6.7K", "people at the sold-out debut"], ["3+", "landmarks"]], img: `${R}/assets/monuments-slide-02-BZnP82WB.jpg` },
];

/** Tabulah's hub: the tools it brings together (the descriptions cycle in v2.js). */
export const HUB = [
  { t: "Ticketing & RSVP", i: "M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" },
  { t: "Guest lists", i: "M4 6h16M4 12h16M4 18h10" },
  { t: "CRM", i: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" },
  { t: "Segmentation", i: "M12 3v9l7 4M12 12 5 16M12 3a9 9 0 1 0 .01 0" },
  { t: "Real-time engagement", i: "M13 3 5 14h6l-1 7 8-11h-6z" },
  { t: "Marketing outreach", i: "M4 10v4l11 5V5zM15 9h3a3 3 0 0 1 0 6h-3" },
  { t: "Smart check-in", i: "M5 12l4 4 10-10" },
  { t: "Loyalty & upsells", i: "M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z" },
];

export const CASES = [
  { slug: "hawkefest-2026", k: "Santa Monica Pier, CA", t: "Hawkefest 2026: a Renaissance takeover of the Santa Monica Pier", img: `${R}/__l5e/assets-v1/eb0d7f7a-d5ab-4af2-aa88-7bb977730846/hawkefest-card.webp` },
  { slug: "hlorenzo-mowalola-miss-sixty", k: "H. Lorenzo, Los Angeles", t: "H. Lorenzo: Mowalola × Miss Sixty launch", img: `${R}/__l5e/assets-v1/bcb95da5-9a0b-455c-b3c2-0acde9cf8035/hlorenzo-mowalola-cover.webp` },
  { slug: "google-visitor-experience", k: "Mountain View", t: "Google Visitor Experience: Endless Summer Festival", img: `${R}/assets/case-google--RZdNVEq.webp` },
  { slug: "portalverse", k: "Los Angeles", t: "Portalverse: L.A. Comic Con's official closing", img: `${R}/assets/case-portalverse-Bd66J1Ry.webp` },
  { slug: "delta", k: "Miami", t: "Delta: celebrating 80 years of service in Miami", img: `${R}/__l5e/assets-v1/b7ca131a-774d-4bf6-88e0-feae76b0970a/delta-hero-collage.webp` },
  { slug: "honey-birdette", k: "Los Angeles", t: "Honey Birdette × Playboy's 'Club Honey'", img: `${R}/assets/case-honeybirdette-Cv8kaL8w.webp` },
  { slug: "rivian", k: "Los Angeles, CA", t: "Rivian during Frieze Los Angeles", img: `${R}/assets/case-rivian-CJPJIk3o.webp` },
  { slug: "aston-martin", k: "Six Flags Magic Mountain", t: "Aston Martin Galpin", img: `${R}/assets/astonmartin-3-BaHCbhlY.webp` },
  { slug: "pier-play", k: "Santa Monica Pier", t: "Pier Play at the Santa Monica Pier", img: `${R}/assets/case-pierplay-BB06VCA4.webp` },
  { slug: "thrill-city", k: "Six Flags Magic Mountain", t: "Thrill City at Six Flags Magic Mountain", img: `${R}/assets/case-sixflags-DLY0lQ8i.webp` },
  { slug: "lafw", k: "W Hotel Hollywood", t: "LA Fashion Week 2025: the official afterparty", img: `${R}/assets/case-lafw-C8hyXqqN.webp` },
  { slug: "clickup", k: "Nightingale, Los Angeles", t: "ClickUp at the LA Tech Week closing party", img: `${R}/assets/clickup-3-BnDIYDXu.webp` },
];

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
export const TAB_RESULTS = [
  { v: "+36%", k: "Sales uplift", d: "Through top-of-funnel optimization, re-engagement and network referrals." },
  { v: "5x", k: "User growth", d: "Communities grow far faster than with traditional RSVP tools." },
  { v: "40%", k: "Workflow automation", d: "Marketing, outreach, data and reservations, now automated." },
];
