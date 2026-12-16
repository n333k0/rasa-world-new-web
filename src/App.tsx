import { useEffect } from "react";
import { Header, Hero } from "./sections/Top";
import { Slate, Footprint } from "./sections/Intro";
import { WhatWeDo, Numbers, Experiences, Tabulah } from "./sections/Middle";
import { Moments, Atelier, Work, Footer } from "./sections/Bottom";
import { B } from "./data";


// The scroll scenes, the particle field, the hub and the forms are plain scripts in public/assets/js (the inner pages share
// them). They read the page once it is on screen, so App starts them after the first render, in this order.
const CLASSIC = [B + "assets/vendor/lenis/lenis.min.js", B + "assets/js/content.js?r=17"];
const MODULES = [B + "assets/js/page2.js?r=24", B + "assets/js/gallery5.js?r=12", B + "assets/js/footprint.js?r=3", B + "assets/js/particles.js?r=23", B + "assets/js/final.js?r=5", B + "assets/js/tfx.js?r=8"];
const AFTER = [B + "assets/js/v2.js?r=4", B + "assets/js/forms.js?r=2", B + "assets/js/showcase.js?r=1"];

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
        {/* site-v3's order (owner, 2026-12-09); the intro lives inside the hero, over the film */}
        <Hero />
        <Slate />
        <WhatWeDo />
        <Numbers />
        <Footprint />
        <Experiences />
        <Tabulah />
        <Moments />
        <Atelier />
        <Work />
      </main>
      <Footer />
    </>
  );
}
