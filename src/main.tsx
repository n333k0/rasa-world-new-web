import { createRoot } from "react-dom/client";
import App from "./App";

// the v2 build (/final-v2/): floating worlds in the hero, RASA words under "Demand more from life"
if (import.meta.env.VITE_VARIANT === "v2") document.documentElement.classList.add("fv2");

createRoot(document.getElementById("root")!).render(<App />);
