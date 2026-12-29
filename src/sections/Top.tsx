import { useEffect, useRef, useState } from "react";
import { SLIDES } from "../data";
import { NAV_PAGES as PAGES, EVENT, HERO, HUD, HUD_V3, ACCESS, V3, B } from "../data";
import { Arrow, ArrowDown, Acc } from "../components/ui";

/** What's on (a thin line above the header) and the header that detaches into a floating pill (page2.js). */
export function Header() {
  return (
    <>
      <div className="ticker" role="region" aria-label="Upcoming events">
        <div className="ticker-in">
          <a href={EVENT.href} {...(V3 ? { target: "_blank", rel: "noopener" } : {})}>
            <b>{EVENT.name}</b> · {EVENT.where} · {EVENT.when} <span className="tk-cta">Tickets <Arrow /></span>
          </a>
        </div>
      </div>
      <header className="site-header">
        <div className="nbar">
          <a className="brand" href="#top" aria-label="RASA, back to the top"><span className="logo" aria-hidden="true" /></a>
          <nav className="d-nav" aria-label="Sections">
            {/* Chloe (12-11): the same menu on every page */}
            {PAGES.map((l, i) => (
              <a key={l.label} href={l.href}><sup>/{String(i + 1).padStart(2, "0")}</sup>{l.label}</a>
            ))}
          </nav>
          {V3 ? <Access /> : <a className="pill-cta d-cta" href={`${B}pages/start-your-event.html`}>Work with us <Arrow /></a>}
          <button className="burger-btn" type="button" aria-expanded="false" aria-controls="m-nav" aria-label="Open menu">
            <span className="burger"><i /><i /></span>
          </button>
          <nav className="m-nav" id="m-nav" aria-label="Menu">
            {PAGES.map((l, i) => (
              <a key={l.label} style={{ "--i": i } as React.CSSProperties} href={l.href}>{l.label}</a>
            ))}
            {V3 && <a style={{ "--i": 6 } as React.CSSProperties} className="m-ev" href={EVENT.href} target="_blank" rel="noopener">{EVENT.name} · {EVENT.where} · {EVENT.when}</a>}
            {V3 ? ACCESS.map((a, i) => (
              <a key={a.k} style={{ "--i": 7 + i } as React.CSSProperties} className={i ? "m-acc" : "pill-cta"} href={a.href} {...(a.ext ? { target: "_blank", rel: "noopener" } : {})}>{a.k}: {a.t} <Arrow /></a>
            )) : <>
            <a style={{ "--i": 7 } as React.CSSProperties} className="m-ev" href={EVENT.href}>{EVENT.name} · {EVENT.where} · {EVENT.when}</a>
            <a style={{ "--i": 8 } as React.CSSProperties} className="pill-cta" href={`${B}pages/start-your-event.html`}>Work with us <Arrow /></a>
            </>}
          </nav>
        </div>
      </header>
    </>
  );
}

/** V3: "Access RASA World" opens three doors (people, brands, places) instead of a single brief form. */
function Access() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: Event) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", off); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", off); document.removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div className="acc-menu d-cta" ref={ref}>
      <button type="button" className="pill-cta" aria-expanded={open} aria-controls="acc-pop" onClick={() => setOpen((o) => !o)}>Access RASA World <Arrow /></button>
      <div className="acc-pop" id="acc-pop" hidden={!open}>
        {ACCESS.map((a) => (
          <a key={a.k} className="acc-i" href={a.href} {...(a.ext ? { target: "_blank", rel: "noopener" } : {})}>
            <span className="acc-k">For {a.k.toLowerCase()}</span>
            <span className="acc-t">{a.t} <Arrow /></span>
            <span className="acc-d">{a.d}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/**
 * 01 HERO (pinned). The film plays full screen; as you scroll it closes into a circle. Particles gather round it as a cube,
 * and the cube becomes the world (particles.js). On the world: "Welcome to RASA World" and the three names, each with a
 * line to its point on the globe (the HUD; hover one to light its place).
 */
// /final-v2/ shows the three phases one over the other (site-v3); /final/ shows them as one slider
const V2H = import.meta.env.VITE_VARIANT === "v2";
const TRI = false; // client round (12-24): V2 is A with another headline, no photo phases

export function Hero() {
  return (
    <section className="hero" aria-label="RASA World">
      <div className="hero-pin">
        <div className="film">
          {/* Tristan, 2026-12-09: the whole frame, never cropped; a soft blurred copy fills the edges. Phones fill the screen, so they get the same HD file (owner, 2026-12-09) */}
          <video className="film-bg" autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} src={HERO.bg} />
          <video className="film-v" autoPlay muted loop playsInline preload="auto" poster={HERO.poster} src={HERO.video} />
          <div className="film-shade" aria-hidden="true" />
          {/* owner (12-15): a subtle film grain over the video (one small tile, moved on the compositor only) */}
          <div className="film-grain" aria-hidden="true" />
          {/* the intro rises over the film, then closes with it into the circle that becomes the world (owner, 2026-12-09) */}
          {TRI ? (
            <div className="tri" aria-label="RASA Creates, Atelier by RASA, Tabulah">
              {SLIDES.map((t, i) => (
                <figure key={t.k} className={`tri-s${t.ui ? " tri-ui" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                  <img src={t.img} alt="" decoding="async" loading={i ? "lazy" : "eager"} />
                  <figcaption>
                    <span className="tri-k">{String(i + 1).padStart(2, "0")} · RASA World</span>
                    <span className="tri-t">{t.n}</span>
                    <span className="tri-d">{t.d}</span>
                    <a className="link tri-go" href={t.href}>Discover {t.n} <Arrow /></a>
                  </figcaption>
                </figure>
              ))}
              <nav className="tri-nav" aria-label="RASA World">
                {SLIDES.map((t) => <a key={t.k} href={t.href}>{t.n}</a>)}
              </nav>
            </div>
          ) : null /* /final/ (Chloe, doc "Neeko 5.0"): no photo cards in the intro, the film closes straight into the world */}
        </div>
        <div className="hero-copy">
          {/* client round (12-24): two versions test the hero line. V1 (/final/): "The platform for scaling live experiences."
              V2 (/final-v2/): "Built to scale joy around the world." The line under it is cut in both. */}
          {V3 ? (
          <h1 className="hero-t" aria-label="Connecting people in the world's most exciting places.">
            {/* Ahmad (12-28): what we sell is the connection between people and places, not a mission statement */}
            {/* desktop: two lines; phones: "Connecting people / in the world's / most exciting places." */}
            <span className="ln"><span>Connecting people<span className="hd"> in the world's</span>{" "}</span></span>
            <span className="ln hm" aria-hidden="true"><span>in the world's{" "}</span></span>
            <span className="ln"><span><Acc>most exciting places.</Acc></span></span>
          </h1>
          ) : V2H ? (
          <h1 className="hero-t" aria-label="Built to scale joy around the world.">
            <span className="ln"><span>Built to scale joy{" "}</span></span>
            <span className="ln"><span><Acc>around the world.</Acc></span></span>
          </h1>
          ) : import.meta.env.VITE_VARIANT === "c" ? (
          <h1 className="hero-t hero-logo">
            {/* Chloe (12-11): the RASA logo in place of the headline (C) */}
            <span className="logo" role="img" aria-label="RASA" />
          </h1>
          ) : (
          <h1 className="hero-t" aria-label="The platform for scaling live experiences.">
            {/* Neeko 6.0 (12-15): "The platform for scaling live experiences." desktop: two lines; phones re-balance */}
            <span className="ln"><span>The platform for{" "}</span></span>
            <span className="ln"><span>scaling <Acc>live<span className="hd"> experiences.</span></Acc></span></span>
            <span className="ln hm" aria-hidden="true"><span><Acc>experiences.</Acc></span></span>
          </h1>
          )}
          <div className="hero-ctas">
            <a className="cta-ghost" href="#welcome" data-glide="4.2">Enter RASA World <ArrowDown /></a>
          </div>
          <div className="logos logos-2" aria-label="Brands we have worked with">
            <p className="logos-k">{V3 ? "The brands and places in our world" : "Partnering with the world's most recognized brands"}</p>
            <div className="logos-row"><div className="logos-track" data-logos="0" /></div>
            <div className="logos-row rev"><div className="logos-track" data-logos="1" /></div>
          </div>
        </div>
        <div className="hero-after" aria-hidden="true">
          <p className="eyebrow">Welcome to</p>
          <p className="after-t">RASA World</p>
          {/* Neeko 6.0: A's headline now carries "The platform for scaling live experiences.", so it is cut here (B and C keep it) */}
          <p className="after-d">{V3 ? "Where technology powers real connection." : "Where technology and entertainment collide."}{import.meta.env.VITE_VARIANT === "c" ? <>{" "}<br />The platform for scaling live experiences.</> : null}</p>
        </div>
        <nav className="hud" aria-label={V3 ? "People, places and experiences" : "The three parts of RASA World"}>
          {(V3 ? HUD_V3 : HUD).map((h) => (
            <a key={h.t} className={`hud-i hud-${h.pos}`} href={h.href} data-ll={h.ll}>
              <span className="hud-k">{h.k}</span>
              <span className="hud-t">{h.t}</span>
              <span className="hud-d">{h.d}</span>
            </a>
          ))}
        </nav>
        <div className="scroll-cue" aria-hidden="true"><span>Scroll</span><i /></div>
      </div>
      <span id="welcome" className="hero-mark" aria-hidden="true" />
    </section>
  );
}

