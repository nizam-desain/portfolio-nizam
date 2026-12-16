import Image from "next/image";
import Link from "next/link";
import { hero, profile } from "@/data/content";

export function Hero() {
  return (
    <section className="hero" id="intro" aria-labelledby="hero-name">
      <div className="wrap hero-in">
        <div className="hero-id">
          <h1 id="hero-name">{profile.name}</h1>
          <p className="hero-focus">{hero.focus}</p>
          <p className="hero-now">
            <i aria-hidden="true" />
            <span>
              {hero.now.role} · <b>{hero.now.org}</b>
            </span>
          </p>
          <p className="lede">{hero.lede}</p>
          <div className="cta">
            <Link className="btn btn-p" href="/#work" data-cta="primary">
              Explore my work <span className="ar" aria-hidden="true">→</span>
            </Link>
            <a className="btn btn-s" href={profile.resumeUrl} data-cta="resume">
              View résumé
            </a>
            <a className="tl" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <figure className="portrait">
          <Image
            src="/images/portrait-hero.jpg"
            alt="Portrait of Nizam Zahrani"
            width={1020}
            height={1275}
            priority
            quality={85}
            sizes="(max-width: 720px) 150px, (max-width: 1240px) 40vw, 470px"
          />
        </figure>
      </div>
    </section>
  );
}
