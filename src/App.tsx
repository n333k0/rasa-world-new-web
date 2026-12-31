import { useEffect } from "react";
import { Header, Hero } from "./sections/Top";
import { Slate, Footprint } from "./sections/Intro";
import { WhatWeDo, Numbers, Experiences, Tabulah } from "./sections/Middle";
import { Moments, Atelier, Work, Footer } from "./sections/Bottom";
import { B, V3 } from "./data";


// The scroll scenes, the particle field, the hub and the forms are plain scripts in public/assets/js (the inner pages share
// them). They read the page once it is on screen, so App starts them after the first render, in this order.
const CLASSIC = [B + "assets/vendor/lenis/lenis.min.js", B + "assets/js/content.js?r=19"];
const MODULES = [B + "assets/js/page2.js?r=24", B + "assets/js/gallery5.js?r=12", B + "assets/js/footprint.js?r=3", B + "assets/js/particles.js?r=24", B + "assets/js/final.js?r=5", B + "assets/js/tfx.js?r=8"];
const AFTER = [B + "assets/js/v2.js?r=4", B + "assets/js/forms.js?r=2", B + "assets/js/showcase.js?r=2"];

// script tags rather than import(): Vite leaves public files alone this way, in development and in the build
const loadClassic = (src: string, module = false) =>
  new Promise<void>((res) => {
    const s = document.createElement("script");
    if (module) s.type = "module";
    s.src = src;
    s.onload = () => res();
    s.onerror = () => res();
    document.body.append(s);
  });

let started = false;
async function start() {
  if (started) return;
  started = true;
  for (const s of CLASSIC) await loadClassic(s);
  for (const m of MODULES) await loadClassic(m, true);
  for (const s of AFTER) await loadClassic(s);
}

// client round (12-24): "is there any way we can play the hero video slower?" Both layers of the film play at 0.7x; set again
// whenever a video (re)loads its source, since loading resets the rate
const FILM_RATE = 0.7;
function slowFilm() {
  const set = (v: HTMLVideoElement) => { v.defaultPlaybackRate = FILM_RATE; v.playbackRate = FILM_RATE; };
  document.querySelectorAll<HTMLVideoElement>(".film video").forEach(set);
  document.addEventListener("loadedmetadata", (e) => {
    const v = e.target as HTMLElement;
    if (v instanceof HTMLVideoElement && v.closest(".film")) set(v);
  }, true);
}

export default function App() {
  useEffect(() => {
    slowFilm();
    start();
  }, []);
  return (
    <>
      <Header />
      <main id="top">
        {/* site-v3's order (owner, 2026-12-09); the intro lives inside the hero, over the film */}
        <Hero />
        <Slate />
        {/* V3 (Ahmad, 12-28): what we do comes after the numbers, the world and the iconic places; the software stays off for now */}
        {!V3 && <WhatWeDo />}
        <Numbers />
        <Footprint />
        {V3 && <WhatWeDo />}
        <Experiences />
        {!V3 && <Tabulah />}
        <Moments />
        <Atelier />
        <Work />
      </main>
      <Footer />
    </>
  );
}
