import Image from "next/image";
import { hero, profile } from "@/data/content";
import { heroObjects } from "@/data/signature";
import { Render } from "@/components/signature/miniature/render";
import { ExtLink } from "@/components/signature/ext-link";

/** The signature entrance. Markup is server-rendered and readable without JavaScript.
 *  The entrance choreography is CSS-first (runs at first paint), pointer depth is added by the runtime. */
export function SignatureHero() {
  return (
    <section className="hero h41" id="top" data-hero aria-labelledby="hero-name">
      <div className="h41-sky" aria-hidden="true" data-amb>
        <i className="beam" />
        <i className="beam b2" />
      </div>
      <div className="wrap h41-in">
        <div className="h41-copy">
          <p className="eyebrow" data-e="sig">
            <span className="zdot" aria-hidden="true" />
            {hero.focus}
          </p>
          <h1 id="hero-name" className="h41-name" data-e="name">
            Nizam <em>Zahrani</em>
          </h1>
          <p className="lede">{hero.lede}</p>
          <div className="cta">
            <a className="btn btn-p mag" href="#work" data-e="cta" style={{ ["--k" as string]: 0 }}>
              Explore my work <span className="ar" aria-hidden="true">→</span>
            </a>
            <a className="btn btn-s mag" href={profile.resumeUrl} data-e="cta" style={{ ["--k" as string]: 1 }}>
              View résumé
            </a>
            <span data-e="cta" style={{ ["--k" as string]: 2 }}>
              <ExtLink href={profile.linkedin}>LinkedIn</ExtLink>
            </span>
          </div>
          <ul className="hero-chips" data-e="detail">
            <li>
              <b>Mattel Indonesia</b>
              <span>HR Information Systems Intern · People &amp; Culture</span>
            </li>
            <li>
              <b>President University</b>
              <span>Information Systems · ERP concentration</span>
            </li>
          </ul>
        </div>
        <div className="h41-stage" data-depth-scope>
          <figure className="pt h41-pt" data-e="portrait" data-depth="3">
            <Image src={profile.portrait.src} alt="Portrait of Nizam Zahrani" width={profile.portrait.width} height={profile.portrait.height} priority sizes="(max-width: 45em) 40vw, 300px" />
          </figure>
          <i className="h41-floor" aria-hidden="true" />
          <div className="h41-plinth" data-e="obj" data-depth="6">
            <Render name="obj-plinth" eager small={520} sizes="(max-width: 45em) 92vw, 44vw" />
          </div>
          {heroObjects.map((o, i) => (
            <a key={o.key} className={`hobj ho-${o.key}`} href={o.href} data-e="obj" data-depth={o.depth} style={{ left: `${o.x}%`, top: `${o.y}%`, width: `${o.w}%`, ["--k" as string]: i }}>
              <span className="hobj-in">
                <Render name={`obj-${o.key}`} small={280} sizes="(max-width: 45em) 22vw, 10vw" />
              </span>
              <span className="hobj-l">{o.label}</span>
            </a>
          ))}
          <button type="button" className="z-end" aria-label="A hidden note" aria-expanded="false" data-note="#z-note">
            <i aria-hidden="true" />
          </button>
          <div className="note z-note" id="z-note" hidden>
            <p>Thanks for exploring. I like to work this way too: curious first, precise after.</p>
            <span>— N.</span>
          </div>
        </div>
        <p className="h41-hint" data-e="detail">
          <span className="pc">Each miniature opens a part of the story.</span>
        </p>
        <nav className="h41-rail" aria-label="Explore by miniature" data-e="detail">
          <p className="mut sm">Tap a miniature, or jump to:</p>
          <ul className="rail">
            {heroObjects.map((o) => (
              <li key={o.key}>
                <a href={o.href}>{o.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
