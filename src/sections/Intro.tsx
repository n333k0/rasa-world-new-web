import { useEffect, useRef, useState } from "react";
import { SLIDES, SLATE, VENUES, V3, B } from "../data";
import { Arrow, Acc } from "../components/ui";

const DUR = 5200; // ms per slide
// v2: Chloe's "Neeko 4.0" intro: each slide is the name and its one line (Launch / Scale / Automate was the older 2.0 copy)
const V2 = true; // both versions now use the 4.0 copy

/**
 * The intro block (owner, 2026-12-09: "the three blocks could be just one block, and the texts moving like a slider, without
 * forcing you to scroll"). One card; the three lines take turns on their own, with a progress line under each (Atlas Card).
 * Hover or focus pauses it; click a line to jump to it; swipe on a phone.
 */
export function Slides({ embedded = false }: { embedded?: boolean }) {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const touch = useRef<number | null>(null);
  const reduced = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // only runs while the card is on screen
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setSeen(true); return; }
    const ob = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    ob.observe(el);
    return () => ob.disconnect();
  }, []);
  useEffect(() => {
    if (paused || !seen || reduced) return;
    const t = window.setTimeout(() => setCur((c) => (c + 1) % SLIDES.length), DUR);
    return () => window.clearTimeout(t);
  }, [cur, paused, seen, reduced]);

  const go = (i: number) => setCur((i + SLIDES.length) % SLIDES.length);
  const running = !paused && seen && !reduced;

  return (
    <section
      className={embedded ? "slides-in" : "slides"}
      id="intro"
      ref={ref}
      aria-roledescription="carousel"
      aria-label="What RASA does"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current; touch.current = null;
        if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
      }}
    >
      <div className={embedded ? "sl-wrap" : "wrap"}>
        <div className="sl-card" style={{ "--dur": `${DUR}ms` } as React.CSSProperties} data-running={running ? "" : undefined}>
          <div className="sl-media">
            {SLIDES.map((s, i) => (
              <figure key={s.k} className={`sl-img${i === cur ? " on" : ""}${s.ui ? " ui" : ""}`} aria-hidden={i !== cur}>
                <img src={s.img} alt="" decoding="async" loading={i ? "lazy" : "eager"} />
              </figure>
            ))}
            <div className="sl-shade" aria-hidden="true" />
          </div>
          <div className="sl-copy" aria-live="polite">
            {SLIDES.map((s, i) => (
              <div key={s.k} className={`sl-txt${i === cur ? " on" : ""}`} aria-hidden={i !== cur}>
                {/* /final/ (embedded): "RASA Creates" over "Launch experiences." (owner); /final-v2/: the name as the title */}
                <p className="sl-k"><span>{String(i + 1).padStart(2, "0")}</span>{embedded ? s.n : "RASA World"}</p>
                <h2 className="sl-t">{embedded ? s.t : s.n}</h2>
                <p className="sl-d">{s.d}</p>
                <a className="link sl-go" href={s.href} tabIndex={i === cur ? 0 : -1}>Discover {s.n} <Arrow /></a>
              </div>
            ))}
          </div>
          <p className="sl-cap" aria-hidden="true">{SLIDES[cur].cap}</p>
          <div className="sl-nav" role="tablist" aria-label="Choose a line">
            {SLIDES.map((s, i) => (
              <button
                key={s.k}
                type="button"
                role="tab"
                aria-selected={i === cur}
                className={`sl-tab${i === cur ? " on" : ""}${i < cur ? " done" : ""}`}
                onClick={() => go(i)}
              >
                <span className="sl-tk">{V2 ? s.n : s.k}</span>
                <span className="sl-bar"><i key={`${cur}-${i}`} /></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Block 2: "Building a new kind of social entertainment." (client round 12-24). The photos drift at their own pace (final.js). */
export function Slate() {
  return (
    <section className="slate" aria-labelledby="slate-h">
      <div className="slate-ph" aria-hidden="true">
        {SLATE.map((p) => (
          <figure key={p.cls} className={`sp ${p.cls}`} data-depth={p.depth}>
            <img src={p.src} alt="" loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
      <div className="wrap slate-in">
        {/* client round (12-24): "Building a new kind of social entertainment." is the statement; "From tabula rasa, a clean slate.",
            "Driving cultural phenomena around the world." and "Values first. Community-driven." are cut */}
        <h2 id="slate-h" className="slate-t">Building a new kind of <br /><Acc>{V3 ? "social network." : "social entertainment."}</Acc></h2>
      </div>
    </section>
  );
}

const CITIES: [string, number, number, "l" | "r", number, number][] = [
  // name, pin left %, pin top %, label side, label left %, label top %
  ["San Francisco", 15.99, 29.33, "l", 13.39, 16.87], ["Los Angeles", 17.16, 32.26, "l", 12.16, 30.56], ["San Diego", 17.46, 33.31, "l", 14.46, 42.94],
  ["New York", 29.44, 27.02, "r", 32.44, 18.52], ["Miami", 27.73, 38.78, "r", 31.33, 45.58], ["London", 49.96, 18.52, "l", 46.96, 7.19],
  ["Paris", 50.65, 20.61, "l", 45.45, 21.18], ["Milan", 52.55, 23.28, "r", 56.95, 19.31], ["Ibiza", 50.4, 28.44, "l", 47.0, 37.51], ["Dubai", 65.35, 39.23, "r", 69.15, 46.6],
  // client round (12-24): add Bali (same projection as the rest: left = 50 + lon x 0.2778, top = 29.33 - (lat - 37.77) x 0.7876)
  ["Bali", 82.0, 65.69, "r", 85.5, 72.5],
];
// client round (12-24): the venue names on the map, under their city
const VENUE_ON: Record<string, string[]> = {
  "San Francisco": ["Transamerica Pyramid Center"],
  "Los Angeles": ["Santa Monica Pier", "Six Flags Magic Mountain"],
  "Dubai": ["Cove Beach"],
};
const LINES: [number, number, number, number][] = [
  [159.9, 103.5, 133.9, 59.5], [171.6, 113.9, 121.6, 107.9], [174.6, 117.6, 144.6, 151.6], [294.4, 95.4, 324.4, 65.4], [277.3, 136.9, 313.3, 160.9],
  [499.6, 65.4, 469.6, 25.4], [506.5, 72.8, 454.5, 74.8], [525.5, 82.2, 569.5, 68.2], [504.0, 100.4, 470.0, 132.4], [653.5, 138.5, 691.5, 164.5], [820.0, 231.9, 855.0, 255.9],
];

/**
 * Block 3: the global footprint. The world of particles arrives over the map and unrolls onto it (particles.js); the pins,
 * lines and names sit on top. Under it, the venues RASA has activated, moving slowly (Chloe's photos).
 */
export function Footprint() {
  return (
    <section className="footprint" id="footprint" aria-labelledby="fp-h">
      <div className="wrap">
        <p className="eyebrow">Global footprint</p>
        <h2 id="fp-h" className="h2 fp-t">Scaling connections <Acc>worldwide.</Acc></h2>
        <figure className="fp-map">
          <div className="fp-in">
            <img className="fp-land" src={`${B}assets/img/world-dots.svg`} alt="" width={1000} height={353} loading="lazy" />
            <svg className="fp-lines" viewBox="0 0 1000 353" preserveAspectRatio="none" aria-hidden="true">
              {LINES.map(([x1, y1, x2, y2], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} style={{ "--i": i } as React.CSSProperties} />
              ))}
            </svg>
            {CITIES.map(([n, l, t], i) => (
              <i key={n} className="fp-pin" style={{ left: `${l}%`, top: `${t}%`, "--i": i } as React.CSSProperties} />
            ))}
            {CITIES.map(([n, , , side, l, t], i) => (
              <span key={n} className={`fp-lab ${side}`} style={{ left: `${l}%`, top: `${t}%`, "--i": i } as React.CSSProperties}>
                <b>{n}</b>{(VENUE_ON[n] || []).map((v) => <small key={v}>{v}</small>)}
              </span>
            ))}
          </div>
        </figure>
        <ul className="fp-list" aria-label="Cities where RASA has delivered">
          {CITIES.map(([n]) => <li key={n}>{n}</li>)}
        </ul>
      </div>
      <div className="venues" aria-label={V3 ? "Iconic places" : "Iconic venues RASA has activated"}>
        <div className="vn-head wrap">
          <p className="eyebrow venues-k">{V3 ? "Iconic places" : "Exclusive and iconic venues"}</p>
          <div className="vn-nav">
            <button type="button" data-vn="-1" aria-label={V3 ? "Previous places" : "Previous venues"}><svg className="ar" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" /></svg></button>
            <button type="button" data-vn="1" aria-label={V3 ? "Next places" : "Next venues"}><svg className="ar" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" /></svg></button>
          </div>
        </div>
        {/* every venue RASA has activated, over two lines that drift in opposite directions; drag, swipe, scroll or use the arrows */}
        {/* Chloe (12-11): one line of venues, faster, still driven by drag, swipe or the arrows */}
        {[0].map((r) => (
          <div key={r} className="vn-row" data-vn-row={r} tabIndex={0} aria-label={V3 ? "Places" : "Venues"}>
            <ul className="vn-track">
              {[0, 1].map((k) =>
                VENUES.map((v) => (
                  <li key={`${k}-${v.t}-${v.p}`} className="vn" aria-hidden={k ? true : undefined}>
                    <img src={v.src} alt={k ? "" : `${v.t}, ${v.p}`} loading="lazy" decoding="async" draggable={false} />
                    <span className="vn-c"><b>{v.t}</b>{v.p}</span>
                  </li>
                ))
              )}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
