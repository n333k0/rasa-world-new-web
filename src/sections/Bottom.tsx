import { CASES, CASES_V3, FOOT_COLS, FOOT_COLS_V3, V3, B } from "../data";
import { Arrow, Acc, Lockup } from "../components/ui";

/** The bigger picture: a ring of moments that turns with the scroll; each photo opens big (gallery5.js, page2.js). */
export function Moments() {
  return (
    <section className="gal" id="moments" aria-labelledby="mo-h">
      <div className="gal-pin">
        <div className="gal-copy wrap">
          <p className="eyebrow">The bigger picture</p>
          {/* client round (12-24): "Connecting people and places"; "One mission: built to scale joy..." is cut */}
          <h2 id="mo-h" className="h2">Connecting people <br /><Acc>and places.</Acc></h2>
        </div>
        <div className="gal-stage"><div className="gal-ring" data-gal /></div>
      </div>
    </section>
  );
}

/** Atelier by RASA (approved copy). A galaxy of particles turns behind it. */
export function Atelier() {
  return (
    <section className="close" id="brief" aria-labelledby="close-h">
      <div className="wrap close-in">
        <p className="close-lock"><Lockup /></p>
        {V3 ? <>
        <h2 id="close-h" className="close-t">Iconic experiences for the world's <br /><Acc>most exciting brands.</Acc></h2>
        <p className="close-d">Atelier by RASA brings brands to our community, or builds new experiences with them, powered by our creative playbook and our own technology.</p>
        </> : <>
        <h2 id="close-h" className="close-t">Iconic events for the world's <br /><Acc>most memorable brands.</Acc></h2>
        <p className="close-d">RASA designs live brand experiences, from targeted activations to full productions, powered by our own creative playbook, production expertise, and proprietary technology.</p>
        </>}
        <div className="hero-ctas">
          <a className="cta" href={`${B}pages/start-your-event.html`}>{V3 ? "Work with us" : "Start your event brief"} <Arrow /></a>
          <a className="cta-ghost" href={`${B}pages/contact.html`}>Contact us</a>
        </div>
      </div>
    </section>
  );
}

/** Case studies after Atelier, as photo cards (the original rasaworld.com layout). */
const LIST = false; // client round (12-24): V2 is A with another headline, the same case grid

export function Work() {
  return (
    <section className="work work-v2" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className="work-head">
          <p className="eyebrow">Case studies</p>
          <h2 id="work-h" className="h2">Explore our <Acc>work.</Acc></h2>
          <p className="work-d">Google, Delta, Playboy, ClickUp, Rivian, Aston Martin Galpin, LA Fashion Week, Pier Play at the Santa Monica Pier, Thrill City at Six Flags Magic Mountain, and more.</p>
        </div>
        {LIST ? (
          // /final-v2/ (owner, 2026-12-09: "a different way to divide the case studies"): one case per row, an editorial list
          <ol className="wl">
            {CASES.map((c, i) => (
              <li key={c.slug}>
                <a className="wl-a" href={`${B}pages/case-${c.slug}.html`}>
                  <span className="wl-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="wl-ph"><img src={c.img} alt="" loading="lazy" decoding="async" /></span>
                  <span className="wl-t">{c.t}</span>
                  <span className="wl-k">{c.k}</span>
                  <span className="wl-go"><Arrow /></span>
                </a>
              </li>
            ))}
          </ol>
        ) : (
        <ul className="wc-grid">
          {(V3 ? CASES_V3 : CASES).map((c) => (
            <li key={c.slug}>
              <a className="wc" href={`${B}pages/case-${c.slug}.html`}>
                <span className="wc-ph"><img src={c.img} alt="" loading="lazy" decoding="async" /></span>
                <span className="wc-b"><span className="wc-k">{c.k}</span><span className="wc-t">{c.t}</span></span>
                <span className="wc-go"><Arrow /></span>
              </a>
            </li>
          ))}
        </ul>
        )}
        <a className="cta-ghost all" href={`${B}pages/case-studies.html`}>View all case studies <Arrow /></a>
      </div>
    </section>
  );
}

/** The last line: RASA's brand statement, on a sea of particles that carries on under the footer. */
export function End() {
  return (
    <section className="v2-end" aria-label="Demand more from life">
      <p className="end-t">Demand more <Acc>from life.</Acc></p>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            {V3 ? <span className="logo foot-logo" role="img" aria-label="RASA" /> : <Lockup />}
            <p className="foot-atelier">{V3 ? "A global network of people, places and experiences." : "Powering legendary events at the world's most memorable brands."}</p>
          </div>
          <form className="news" data-form="newsletter">
            <label htmlFor="nl">Newsletter</label>
            <div className="news-row"><input id="nl" name="email" type="email" placeholder="Your email" required /><button type="submit">Opt in</button></div>
            <p className="news-ok">Thanks. You're on the list.</p>
          </form>
        </div>
        <div className="foot-cols">
          {(V3 ? FOOT_COLS_V3 : FOOT_COLS).map((c) => (
            <div key={c.k}>
              <p className="fk">{c.k}</p>
              {c.links.map(([t, h]) => {
                const ext = h.startsWith("http");
                const cut = t.lastIndexOf(" ");   // the arrow stays with its last word (no lone arrow on a new line)
                return <a key={t} href={h} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>{ext ? <>{t.slice(0, cut + 1)}<span className="nw">{t.slice(cut + 1)} <Arrow /></span></> : t}</a>;
              })}
            </div>
          ))}
        </div>
        <div className="foot-base">
          <span>© 2026 {V3 ? "RASA World" : "Atelier by RASA"} · Crafted in Los Angeles, connected worldwide</span>
          <span><a href={`${B}pages/terms.html#privacy`}>Privacy</a> · <a href={`${B}pages/terms.html`}>Terms</a></span>
        </div>
      </div>
    </footer>
  );
}
