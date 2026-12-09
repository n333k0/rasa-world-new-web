import { NAV, EVENT, HERO, HUD, B } from "../data";
import { Arrow, ArrowDown, Acc } from "../components/ui";

/** What's on (a thin line above the header) and the header that detaches into a floating pill (page2.js). */
export function Header() {
  return (
    <>
      <div className="ticker" role="region" aria-label="Upcoming events">
        <div className="ticker-in">
          <a href={EVENT.href}>
            <b>{EVENT.name}</b> · {EVENT.where} · {EVENT.when} <span className="tk-cta">Tickets ↗</span>
          </a>
        </div>
      </div>
      <header className="site-header">
        <div className="nbar">
          <a className="brand" href="#top" aria-label="RASA, back to the top"><span className="logo" aria-hidden="true" /></a>
          <nav className="d-nav" aria-label="Sections">
            {NAV.map((l) => (
              <a key={l.label} href={l.href}><sup>{l.n}</sup>{l.label}</a>
            ))}
          </nav>
          <a className="pill-cta d-cta" href={`${B}pages/start-your-event.html`}>Start your brief <Arrow /></a>
          <button className="burger-btn" type="button" aria-expanded="false" aria-controls="m-nav" aria-label="Open menu">
            <span className="burger"><i /><i /></span>
          </button>
          <nav className="m-nav" id="m-nav" aria-label="Menu">
            {NAV.map((l, i) => (
              <a key={l.label} style={{ "--i": i } as React.CSSProperties} href={l.href}>{l.label}</a>
            ))}
            <p style={{ "--i": 6 } as React.CSSProperties} className="m-ev">{EVENT.name} · {EVENT.where} · {EVENT.when}</p>
            <a style={{ "--i": 7 } as React.CSSProperties} className="pill-cta" href={`${B}pages/start-your-event.html`}>Start your brief <Arrow /></a>
          </nav>
        </div>
      </header>
    </>
  );
}

/**
 * 01 HERO (pinned). The film plays full screen; as you scroll it closes into a circle. Particles gather round it as a cube,
 * and the cube becomes the world (particles.js). On the world: "Welcome to RASA World" and the three names, each with a
 * line to its point on the globe (the HUD; hover one to light its place).
 */
export function Hero() {
  return (
    <section className="hero" aria-label="RASA World">
      <div className="hero-pin">
        <div className="film">
          <video className="film-v" autoPlay muted loop playsInline preload="auto" poster={HERO.poster} src={HERO.video} />
          <div className="film-shade" aria-hidden="true" />
        </div>
        <div className="hero-copy">
          <h1 className="hero-t">
            {/* desktop: two lines; phones: "The engine behind / the future of live / experiences." */}
            <span className="ln"><span>The engine behind<span className="hd"> the future</span></span></span>{" "}
            <span className="ln hm" aria-hidden="true"><span>the future of <Acc>live</Acc></span></span>
            <span className="ln"><span><span className="hd">of </span><Acc><span className="hd">live </span>experiences.</Acc></span></span>
          </h1>
          <p className="hero-sub">Bringing people together through original real-world experiences. Powered by our own software. Built to scale joy around the world.</p>
          <div className="hero-ctas">
            <a className="cta-ghost" href="#welcome" data-glide="4.2">Enter RASA World <ArrowDown /></a>
          </div>
          <div className="logos logos-2" aria-label="Brands we have worked with">
            <p className="logos-k">Partnering with the world's most recognized brands</p>
            <div className="logos-row"><div className="logos-track" data-logos="0" /></div>
            <div className="logos-row rev"><div className="logos-track" data-logos="1" /></div>
          </div>
        </div>
        <div className="hero-after" aria-hidden="true">
          <p className="eyebrow">Welcome to</p>
          <p className="after-t">RASA World</p>
          <p className="after-d">Where technology and entertainment collide.{" "}<br />The platform for scaling live experiences.</p>
        </div>
        <nav className="hud" aria-label="The three parts of RASA World">
          {HUD.map((h) => (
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

/**
 * v2 (owner, 2026-12-09: the intro "should be full screen and come after the video, before the world"): the hero splits in
 * two. HeroFilm is the film with the headline and the logos; the intro slides follow; HeroWorld is "Welcome to RASA World",
 * where the dust gathers into the floating system with the three names around it.
 */
export function HeroFilm() {
  return (
    <section className="hero-film" aria-label="RASA">
      <div className="hf-film">
        <video className="hf-v" autoPlay muted loop playsInline preload="auto" poster={HERO.poster} src={HERO.video} />
        <div className="film-shade" aria-hidden="true" />
      </div>
      <div className="hero-copy">
        <h1 className="hero-t">
          <span className="ln"><span>The engine behind<span className="hd"> the future</span></span></span>{" "}
          <span className="ln hm" aria-hidden="true"><span>the future of <Acc>live</Acc></span></span>
          <span className="ln"><span><span className="hd">of </span><Acc><span className="hd">live </span>experiences.</Acc></span></span>
        </h1>
        <p className="hero-sub">Bringing people together through original real-world experiences. Powered by our own software. Built to scale joy around the world.</p>
        <div className="hero-ctas">
          <a className="cta-ghost" href="#intro">Enter RASA World <ArrowDown /></a>
        </div>
        <div className="logos logos-2" aria-label="Brands we have worked with">
          <p className="logos-k">Partnering with the world's most recognized brands</p>
          <div className="logos-row"><div className="logos-track" data-logos="0" /></div>
          <div className="logos-row rev"><div className="logos-track" data-logos="1" /></div>
        </div>
      </div>
    </section>
  );
}

export function HeroWorld() {
  return (
    <section className="hero hero-world" aria-label="Welcome to RASA World">
      <span id="welcome" className="hero-mark" aria-hidden="true" />
      <div className="hero-pin">
        <div className="hero-after">
          <p className="eyebrow">Welcome to</p>
          <h2 className="after-t">RASA World</h2>
          <p className="after-d">Where technology and entertainment collide.{" "}<br />The platform for scaling live experiences.</p>
        </div>
        <nav className="hud" aria-label="The three parts of RASA World">
          {HUD.map((h) => (
            <a key={h.t} className={`hud-i hud-${h.pos}`} href={h.href} data-ll={h.ll}>
              <span className="hud-k">{h.k}</span>
              <span className="hud-t">{h.t}</span>
              <span className="hud-d">{h.d}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
