import { useEffect } from "react";
import { Header, Hero, HeroFilm, HeroWorld } from "./sections/Top";
import { Slides, Slate, Footprint } from "./sections/Intro";
import { WhatWeDo, Numbers, Experiences, Tabulah } from "./sections/Middle";
import { Moments, Atelier, Work, End, Footer } from "./sections/Bottom";
import { B } from "./data";

const V2 = import.meta.env.VITE_VARIANT === "v2";

// The scroll scenes, the particle field, the hub and the forms are plain scripts in public/assets/js (the inner pages share
// them). They read the page once it is on screen, so App starts them after the first render, in this order.
const CLASSIC = [B + "assets/vendor/lenis/lenis.min.js", B + "assets/js/content.js?r=14"];
const MODULES = [B + "assets/js/page2.js?r=18", B + "assets/js/gallery5.js?r=12", B + "assets/js/footprint.js?r=2", B + "assets/js/particles.js?r=3", B + "assets/js/final.js?r=1"];
const AFTER = [B + "assets/js/v2.js?r=3", B + "assets/js/forms.js?r=2"];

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

export default function App() {
  useEffect(() => {
    start();
  }, []);
  return (
    <>
      <Header />
      <main id="top">
        {V2 ? (
          // v2: the order of Chloe's "Neeko 4.0" tab, with the intro full screen between the film and the world (owner)
          <>
            <HeroFilm />
            <Slides />
            <HeroWorld />
            <Slate />
            <WhatWeDo />
            <Numbers />
            <Footprint />
            <Experiences />
            <Tabulah />
            <Atelier />
            <Work />
            <Moments />
            <End />
          </>
        ) : (
          <>
            <Hero />
            <Slides />
            <Slate />
            <Footprint />
            <WhatWeDo />
            <Numbers />
            <Experiences />
            <Tabulah />
            <Moments />
            <Atelier />
            <Work />
            <End />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
