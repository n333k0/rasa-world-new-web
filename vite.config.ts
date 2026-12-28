import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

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
  }],
});
