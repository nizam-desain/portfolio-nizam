import Link from "next/link";
import { earlierRoles, mattel } from "@/data/content";
import { responsibilities } from "@/data/editorial";
import { journeyStops, photos } from "@/data/signature";
import { Render } from "@/components/signature/miniature/render";
import { ApprovedPhoto, isPhotoAvailable } from "@/components/signature/photography/photo";

/** One gold route through four original miniature worlds. The car follows native scrolling
 *  (no pinning, no hijacking); every card is plain text that never waits for the animation. */
export function Journey() {
  const mattelPhoto = isPhotoAvailable("mattel-a");
  return (
    <section className="sec jw" id="experience" aria-labelledby="exp-h">
      <div className="wrap">
        <header className="sh">
          <p className="chap" data-in="letters"><span className="chap-n">02</span>Experience</p>
          <h2 className="h2" id="exp-h" data-in="mask">One route, <em>four worlds</em></h2>
          <p className="sh-p">From Surabaya to a first role in a multinational. The car follows your scroll; the text never waits for it.</p>
          <a className="tl skip-j" href="#career-list">Skip the journey: career details<span aria-hidden="true"> ↓</span></a>
        </header>
      </div>
      <div className="jw-world" data-demo="journey2">
        <svg className="jw-route" aria-hidden="true"><path className="jw-bed" /><path className="jw-gold" /><path className="jw-done" /></svg>
        <button type="button" className="jw-car" aria-label="The original die-cast car. Press to flash the headlights.">
          <span className="jw-sprite" aria-hidden="true" />
          <span className="jw-hl" aria-hidden="true" />
        </button>
        {journeyStops.map((s, i) => (
          <div className={`jw-stop ${i % 2 ? "r" : "l"}`} id={s.id} key={s.id}>
            <div className="jw-dio" data-in={i % 2 ? "iris" : "scale"}>
              <Render name={s.render} alt={s.alt} small={640} sizes="(max-width: 56em) 90vw, 36rem" />
              {s.id === "j-surabaya" && <i className="water-sheen" aria-hidden="true" data-amb />}
              {s.id === "j-mattel" && (
                <button type="button" className="lamp-b" aria-label="Switch the desk lamp" aria-pressed="false"><i aria-hidden="true" /></button>
              )}
            </div>
            <div className="jw-card" data-in="rise">
              <p className="kick">{s.kicker}</p>
              <h3>{s.title}</h3>
              <p className="jw-y">{s.when}</p>
              <p>{s.text}</p>
              {s.id === "j-mattel" && mattelPhoto && (
                <>
                  <button type="button" className="btn btn-s sm reveal-b" aria-expanded="false" aria-controls="mattel-ph">See the photo from Mattel</button>
                  <figure className="ph-reveal" id="mattel-ph" hidden>
                    <div className="ph-frame">
                      <ApprovedPhoto id="mattel-a" className="ph-a" sizes="(max-width: 45em) 92vw, 520px" fallback={null} />
                      <ApprovedPhoto id="mattel-b" className="ph-b" sizes="(max-width: 45em) 92vw, 520px" fallback={null} />
                    </div>
                    <figcaption>{photos["mattel-a"].caption}</figcaption>
                    {isPhotoAvailable("mattel-b") && <button type="button" className="tl ph-next">Show the other photo</button>}
                  </figure>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="wrap" id="career-list">
        <div className="exp-m" data-in="rise">
          <div>
            <p className="kick">Now</p>
            <h3>Mattel Indonesia</h3>
            <p className="role">HR Information Systems Intern · {mattel.unit} · {mattel.period}</p>
          </div>
          <div>
            <details className="dis">
              <summary>What the role involves</summary>
              <ul className="resp">
                {responsibilities.map((r) => (
                  <li key={r.t}>
                    <span>{r.t}</span>
                    {r.slug ? <Link className="tl" href={`/work/${r.slug}`}>Evidence: {r.p}</Link> : <span className="mut">Exploratory</span>}
                  </li>
                ))}
              </ul>
            </details>
            <p className="mut cl-note">
              Earlier: {earlierRoles.map((r) => `${r.role.toLowerCase()} at ${r.organization} (${r.period})`).join(" · ")}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
