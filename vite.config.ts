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
      return h.replace(/__OGDIR__/g, v === "v2" ? "final-v2" : v === "c" ? "final-c" : "final").replace(/__OGIMG__/g, v === "v2" ? "home-b" : v === "c" ? "home-c" : "home");
    },
  }],
});
