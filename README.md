# RASA World website

The final RASA World site: one page, one link, built with Vite + React (ready for Lovable).
**Live:** https://n333k0.github.io/rasa-world/final/

Earlier versions (V1, V2, V3) stay online at https://n333k0.github.io/rasa-world/ and are not part of this project.

## What's where

- `src/`: the homepage, in React.
  - `src/data.ts`: all the homepage copy, figures, photos and links in one place. Change text here.
  - `src/sections/`: the sections, top to bottom: header, hero, intro slider, tabula rasa, global footprint, what we do,
    numbers, RASA Experiences, Tabulah, moments, Atelier, case studies, "Demand more from life", footer.
  - `src/App.tsx`: puts the sections together and starts the page's scripts once it is on screen.
- `public/assets/js/`: the live parts, shared with the inner pages.
  - `particles.js`: the particle field that follows you down the page (about 110k points, 36k on phones). Each section
    asks for a shape (cube, world, map, RASA mark, ring, galaxy, sea, dust) and the points glide into it. It also draws the
    lines to the three names on the world.
  - `page2.js`: smooth scroll, the header, the hero's film closing into a circle, the counters, the portals, the lightbox.
  - `v2.js`: Tabulah's hub and the cards' tilt. `gallery5.js`: the ring of moments. `final.js`: tabula rasa and venues.
  - `content.js`: the brand logos and the moments photos. `forms.js`: forms to team@rasa.world (formsubmit.co).
- `public/assets/css/final.css`: the styles new in this version (glare, particles, HUD, slider, tabula rasa, venues).
- `public/pages/`: the 35 inner pages (Atelier, Tabulah, case studies, press, brief form, contact…), with the same glare
  and particles.
- `public/assets/img/final/`: the client's photos (carousel, venues) and the Tabulah images.

The intro video still plays the current showcase film from rasaworld.com. To swap in the new one, put the file in
`public/assets/video/` and change `HERO.video` in `src/data.ts`.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:8080. Build with `npm run build` (output in `dist/`).

## Publish the live link

`npm run build`, then copy `dist/` to the `final/` folder of n333k0/rasa-world (its GitHub Pages site) and push.
The build uses relative paths, so it works there and at a domain's root (Lovable) alike.
