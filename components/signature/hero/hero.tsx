import Image from "next/image";
import { hero, profile } from "@/data/content";
import { Emblem } from "./emblem";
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
          <div className="nz-byline" data-e="name">
            <Image src={profile.portrait.src} alt="Nizam Zahrani" width={64} height={64} priority />
            <p>HR Information Systems Intern<br/><strong>Mattel Indonesia</strong></p>
          </div>
          <p className="lede">I map how teams work, turn bottlenecks into system requirements and test what happens when things go wrong.</p>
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
        </div>
        <Emblem />
      </div>
    </section>
  );
}
