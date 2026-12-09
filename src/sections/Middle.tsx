import { PILLARS, NUMBERS, WORLDS, HUB, TAB_FEATS, TAB_RESULTS, B } from "../data";
import { Arrow, Acc } from "../components/ui";

/** Block 4, What RASA does: the one sentence, then the three parts side by side (they rise in turn and tilt: v2.js). */
export function WhatWeDo() {
  return (
    <section className="pillars pillars-v3" id="ecosystem" aria-labelledby="pl-h">
      <div className="wrap">
        <p className="eyebrow">What we do</p>
        <h2 id="pl-h" className="pl-lede">RASA creates original live experiences and builds the technology to scale them around the world, <span className="pl-soft">bringing software, creative and production together to connect people and build lasting communities.</span></h2>
        <div className="pl-grid">
          {PILLARS.map((p, i) => (
            <a key={p.n} className={`pl-card${p.contain ? " pl-ui" : ""}`} href={p.href} style={{ "--i": i } as React.CSSProperties}>
              <span className="pl-ph"><img src={p.img} alt="" loading="lazy" decoding="async" /></span>
              <span className="pl-glare" aria-hidden="true" />
              <span className="pl-copy">
                <span className="pl-n">{p.n}</span>
                <span className="pl-t">{p.t}</span>
                <span className="pl-d">{p.d}</span>
                <span className="pl-go">{p.go} <Arrow /></span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** RASA by the numbers: the world of particles turns into the RASA mark halfway through (particles.js). */
export function Numbers() {
  return (
    <section className="numbers" aria-labelledby="num-h">
      <div className="wrap">
        <div className="rule-row"><h2 id="num-h" className="eyebrow">RASA by the numbers</h2></div>
        <div className="num-grid n5">
          {NUMBERS.map((n) => (
            <div key={n.k} className="num">
              <p className="num-v" data-count={n.v} data-suffix={n.s}>{n.v}{n.s}</p>
              <p className="num-k">{n.k}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * RASA Experiences. Each IP is a world of its own; the next one opens through a portal (page2.js clips it to a circle, the
 * particles draw the planet waiting at the portal and the ring as it opens).
 */
export function Experiences() {
  const n = String(WORLDS.length).padStart(2, "0");
  return (
    <section className="universes" id="universes" aria-labelledby="uni-h">
      <div className="uni-intro wrap">
        <p className="eyebrow">RASA Creates</p>
        <h2 id="uni-h" className="h2">RASA <Acc>Experiences.</Acc></h2>
        <p className="uni-d">Where original experiences become global brands.</p>
      </div>
      <div className="portals">
        <div className="portal-pin">
          {WORLDS.map((w, i) => (
            <article
              key={w.name}
              className="world"
              id={w.id}
              data-w={i}
              style={w.img ? ({ "--img": `url('${w.img}')` } as React.CSSProperties) : undefined}
            >
              <div className="world-bg">
                {w.video && <video muted loop playsInline preload="none" data-src={w.video} poster={w.poster} />}
              </div>
              <div className="world-in">
                <p className="w-n">Universe {String(i + 1).padStart(2, "0")} <span>/ {n}</span></p>
                <h3 className="w-t">{w.name}</h3>
                <p className="w-place">{w.place}</p>
                <p className="w-d">{w.d}</p>
                <ul className="w-stats">
                  {w.stats.map(([b, t]) => <li key={t}><b>{b}</b>{t}</li>)}
                </ul>
                {w.href && <a className="link" href={w.href}>View case study <Arrow /></a>}
              </div>
            </article>
          ))}
          <div className="portal-ui" aria-hidden="true"><span className="pu-n">01</span><span className="pu-bar"><i /></span><span>{n}</span></div>
        </div>
      </div>
    </section>
  );
}

/** Tabulah: the hub of what it unifies (cycling, v2.js) beside the real product (dashboard and ticketing app). */
export function Tabulah() {
  const R = 78;
  return (
    <section className="tabulah" id="tabulah" aria-labelledby="tab-h">
      <div className="wrap tab-grid">
        <div className="tab-top">
        <div className="tab-copy">
          <p className="eyebrow">Tabulah</p>
          <h2 id="tab-h" className="h2">The technology stack designed<br />for the <Acc>experiential economy.</Acc></h2>
          <p className="tab-d">Tabulah consolidates fragmented workflows into a single intelligent platform, automating production complexities and taking the friction out of live events.</p>
          <a className="link tab-all" href={`${B}pages/tabulah.html`}>All Tabulah capabilities <Arrow /></a>
        </div>
        {/* Chloe, 2026-12-09: the dashboard moves up into the empty space beside the title */}
        <figure className="tab-shot tab-shot1">
          <img src={`${B}assets/img/final/tabulah/dashboard-app.webp`} alt="Tabulah's event dashboard and its mobile ticketing app" loading="lazy" decoding="async" width={1800} height={1079} />
          <figcaption>Tabulah: the event dashboard and the guest's ticketing app.</figcaption>
        </figure>
        </div>
        <div className="tab-row">
          <div className="hub-col">
            <div className="tab-hub" aria-label="Tabulah unifies these tools in one platform">
              <p className="hub-core"><span>Tabulah</span><small>one platform</small></p>
              <svg className="hub-lines" viewBox="-100 -100 200 200" aria-hidden="true">
                {HUB.map((_, k) => {
                  const a = (k / HUB.length) * Math.PI * 2 - Math.PI / 2;
                  return <line key={k} x1="0" y1="0" x2={(Math.cos(a) * R).toFixed(2)} y2={(Math.sin(a) * R).toFixed(2)} style={{ "--k": k } as React.CSSProperties} />;
                })}
                <circle r={R} />
              </svg>
              <ul className="hub-nodes">
                {HUB.map((h, k) => (
                  <li key={h.t} style={{ "--k": k } as React.CSSProperties}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={h.i} /></svg>
                    <span>{h.t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hub-detail" aria-live="polite"><p className="hd-k">01 / 08</p><p className="hd-t">Ticketing &amp; RSVP</p><p className="hd-d">Free RSVP and paid ticketing, set up in minutes for high-end, community-driven events.</p></div>
          </div>
          {/* Chloe, 2026-12-09: a second product shot under the graphic, so the hub row shows the tech too */}
          <figure className="tab-shot tab-shot2">
            <img src={`${B}assets/img/final/tabulah/sales-reporting.webp`} alt="Tabulah's sales reporting, with Ophelia's ticket forecast" loading="lazy" decoding="async" width={1580} height={960} />
            <figcaption>Live sales reporting, with Ophelia's ticket forecast.</figcaption>
          </figure>
        </div>
        {/* Tristan, 2026-12-09: "more content" on Tabulah, from rasaworld.com/tabulah */}
        <div className="tab-more">
          <div className="tab-more-head">
            <p className="eyebrow">Every event, unified into an audience you own</p>
            <p className="tab-more-d">Built by RASA's own founders and event planners, Tabulah unifies ticketing, guest management, CRM, loyalty and post-event analytics, turning every event into a compounding guest-data asset.</p>
          </div>
          <ul className="tab-feats">
            {TAB_FEATS.map((f, i) => (
              <li key={f.t} className="tf">
                <figure className="tf-img"><img src={f.img} alt="" loading="lazy" decoding="async" /></figure>
                <p className="tf-k">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="tf-t">{f.t}</h3>
                <p className="tf-d">{f.d}</p>
              </li>
            ))}
          </ul>
          <ul className="tab-res" aria-label="Tabulah results">
            {TAB_RESULTS.map((r) => (
              <li key={r.k}><p className="tr-v"><Acc>{r.v}</Acc></p><p className="tr-k">{r.k}</p><p className="tr-d">{r.d}</p></li>
            ))}
          </ul>
          <p className="tab-excl"><span>Exclusive to RASA clients.</span> We built Tabulah for our own events, and our clients already run on it. <a className="link" href={`${B}pages/start-your-event.html`}>Start your event brief <Arrow /></a></p>
        </div>
      </div>
    </section>
  );
}
