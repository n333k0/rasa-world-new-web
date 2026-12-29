import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const V3 = process.env.VITE_VARIANT === "v3";
const AR = '<svg class="ar" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4.2 3H9v4.8"/></svg>';
/** V3 (Ahmad, 12-28): the inner pages are static HTML shared by every build, so their menu and footer get the V3 edits
 *  here, in the dev server and in the build alike (Lovable runs both): no Tabulah in the menu, no event line,
 *  "Join the community", no "Event technology", © RASA World. */
const ACCESS = [
  ["people", "Join the community", "Experiences, friends and the places that bring them together.", "https://www.rasa.fyi", true],
  ["brands", "Work with us", "Reach our community, or create a new experience together.", "start-your-event.html", false],
  ["places", "Partner your space", "Bring our network to your space.", "contact.html", false],
] as const;
const ext = (e: boolean) => (e ? ' target="_blank" rel="noopener"' : "");
/** the home's "Access RASA World" button, as static HTML for the inner pages (same classes, same three doors) */
const ACCESS_D = `<div class="acc-menu d-cta"><button type="button" class="pill-cta" aria-expanded="false" aria-controls="acc-pop">Access RASA World ${AR}</button>`
  + `<div class="acc-pop" id="acc-pop" hidden>${ACCESS.map(([k, t, d, h, e]) => `<a class="acc-i" href="${h}"${ext(e)}><span class="acc-k">For ${k}</span><span class="acc-t">${t} ${AR}</span><span class="acc-d">${d}</span></a>`).join("")}</div></div>`;
// its toggle sits at the end of the page: inside the header row a script element takes a flex slot and pushes the burger out
const ACCESS_JS = `<script>(()=>{const m=document.querySelector('.acc-menu');if(!m)return;const b=m.querySelector('button'),p=m.querySelector('.acc-pop');`
  + `const set=o=>{p.hidden=!o;b.setAttribute('aria-expanded',o)};b.addEventListener('click',()=>set(p.hidden));`
  + `document.addEventListener('pointerdown',e=>{if(!m.contains(e.target))set(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})})()</script>`;
const accessM = (i: number) => ACCESS.map(([k, t, , h, e], j) => `<a style="--i:${i + j}" class="${j ? "m-acc" : "pill-cta"}" href="${h}"${ext(e)}>${k[0].toUpperCase() + k.slice(1)}: ${t} ${AR}</a>`).join("");

function v3Page(s: string) {
  s = s.replace(/<nav class="d-nav".*?<\/nav>/s, (nav) => {
    let n = 0;
    return nav.replace(/<a href="tabulah\.html"[^>]*>.*?<\/a>/, "").replace(/<a href="our-story\.html"[^>]*>.*?<\/a>/, "")
      .replace('aria-label="Pages">', 'aria-label="Pages"><a href="../"><sup>/00</sup>Home</a>')
      .replace(/<sup>\/\d\d<\/sup>/g, () => `<sup>/${String(++n).padStart(2, "0")}</sup>`);
  });
  // the header button and the phone menu's button: "Access RASA World", as on the home
  s = s.replace(/<a class="pill-cta d-cta" href="start-your-event\.html">Work with us .*?<\/a>/, ACCESS_D).replace("</body>", ACCESS_JS + "</body>");
  s = s.replace(/<a style="--i:(\d+)" class="pill-cta" href="start-your-event\.html">Work with us .*?<\/a><\/nav>/, (_m, i) => accessM(+i) + "</nav>");
  // footer: the About column waits until those pages are rewritten
  s = s.replace(/<div><p class="fk">About<\/p>.*?<\/div>/, "");
  return s
    .replace(/<a style="--i:\d+" href="(tabulah|our-story)\.html">(Tabulah|About)<\/a>/g, "")
    .replaceAll('<a href="tabulah.html">Event technology</a>', "")
    .replaceAll("Our corporate events: Atelier by RASA", "For brands: Atelier by RASA")
    .replaceAll("Attend our community <span", "Join the <span").replaceAll(`<span class="nw">events ${AR}`, `<span class="nw">community ${AR}`)
    .replaceAll("© 2026 Atelier by RASA", "© 2026 RASA World")
    .replaceAll("Attend our community events", "Join the community").replaceAll("https://www.rasa.fyi/events", "https://www.rasa.fyi")
    // last on purpose: the line above would strip /events from this ticket link
    .replace(/<p style="(--i:\d+)" class="m-ev">.*?<\/p>/g, '<p style="$1" class="m-ev"><a href="https://www.rasa.fyi/events" target="_blank" rel="noopener">Pier Play San Diego · Broadway Pier · Jan 23, 2027</a></p>');
}

// The website lives in public/ as finished HTML, CSS and JS: Vite serves and copies it exactly as it is.
// The React app (src/) only opens the homepage when someone lands on "/".
export default defineConfig({
  // relative paths: the same build works at a domain's root (Lovable) and in a sub-folder (GitHub Pages)
  base: "./",
  server: { host: "::", port: 8080 },
  plugins: [react(), {
    // share thumbnails (og:image) need absolute URLs: point each build at its own folder and home screenshot
    name: "og-variant",
    transformIndexHtml: (h) => {
      const v = process.env.VITE_VARIANT;
      // client round (12-24): V1 and V2 test the hero line, so each build's description carries its own line
      const line = v === "v2" ? "Built to scale joy around the world." : "The platform for scaling live experiences.";
      return h.replace(/__OGDIR__/g, v === "v3" ? "final-v3" : v === "v2" ? "final-v2" : v === "c" ? "final-c" : "final").replace(/__OGIMG__/g, v === "v3" ? "home-v3" : v === "c" ? "home-c" : "home")
        .replace(/__HEROLINE__/g, line);
    },
  }, {
    name: "v3-pages",
    apply: () => V3,
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const m = req.url?.split("?")[0].match(/\/pages\/([\w-]+\.html)$/);
        const f = m && join(server.config.publicDir, "pages", m[1]);
        if (!f || !existsSync(f)) return next();
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(v3Page(readFileSync(f, "utf8")));
      });
    },
    writeBundle(opts) {
      const dir = join(opts.dir || "dist", "pages");
      for (const f of readdirSync(dir)) if (f.endsWith(".html")) writeFileSync(join(dir, f), v3Page(readFileSync(join(dir, f), "utf8")));
    },
  }],
});
