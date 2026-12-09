import { createRoot } from "react-dom/client";
import App from "./App";

// the v2 build (/final-v2/): floating worlds in the hero, RASA words under "Demand more from life"
// both builds share the v2 structure (class fv2); /final-v2/ (VITE_VARIANT=v2) adds the floating planet and the three phases,
// /final/ (default) keeps the pixel Earth and the one-block slider
document.documentElement.classList.add("fv2");
if (import.meta.env.VITE_VARIANT === "v2") document.documentElement.classList.add("fplanet");
// /final-c/ (VITE_VARIANT=c): A, with the Tabulah section built around Tristan's Ophelia graphic
if (import.meta.env.VITE_VARIANT === "c") document.documentElement.classList.add("fc");

createRoot(document.getElementById("root")!).render(<App />);
