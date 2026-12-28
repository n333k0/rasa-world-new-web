import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const V3 = process.env.VITE_VARIANT === "v3";
const AR = '<svg class="ar" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4.2 3H9v4.8"/></svg>';
/** V3 (Ahmad, 12-28): the inner pages are static HTML shared by every build, so their menu and footer get the V3 edits
 *  here, in the dev server and in the build alike (Lovable runs both): no Tabulah in the menu, no event line,
 *  "Join the community", no "Event technology", © RASA World. */
function v3Page(s: string) {
  s = s.replace(/<nav class="d-nav".*?<\/nav>/s, (nav) => {
    let n = 0;
    return nav.replace(/<a href="tabulah\.html"[^>]*>.*?<\/a>/, "").replace(/<sup>\/\d\d<\/sup>/g, () => `<sup>/${String(++n).padStart(2, "0")}</sup>`);
  });
  return s
    .replace(/<a style="--i:\d+" href="tabulah\.html">Tabulah<\/a>/g, "")
    .replace(/<p style="--i:\d+" class="m-ev">.*?<\/p>/g, "")
    .replaceAll('<a href="tabulah.html">Event technology</a>', "")
    .replaceAll("Our corporate events: Atelier by RASA", "For brands: Atelier by RASA")
    .replaceAll("Attend our community <span", "Join the <span").replaceAll(`<span class="nw">events ${AR}`, `<span class="nw">community ${AR}`)
    .replaceAll("© 2026 Atelier by RASA", "© 2026 RASA World")
    .replaceAll("Attend our community events", "Join the community").replaceAll("https://www.rasa.fyi/events", "https://www.rasa.fyi");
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
