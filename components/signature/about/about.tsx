import { Portrait } from "../portrait";
import Link from "next/link";
import { about } from "@/data/content";
import { howIWork } from "@/data/editorial";
import { Render } from "@/components/signature/miniature/render";

const STAGE_RENDER = ["obj-building", "obj-docs", "obj-proposal", "obj-laptop", "obj-bowl", "obj-cap"];

/** Motivation and method only; the places and dates live in the career journey. */
export function AboutSection() {
  const first = howIWork[0];
  return (
    <section className="sec about41" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <header className="sh">
          <p className="chap" data-in="letters"><span className="chap-n">04</span>About</p>
          <h2 className="h2" id="about-h" data-in="mask">The human behind <em>the analysis</em></h2>
        </header>
        <div className="ab41 ab41-one">
          <div className="ab41-copy">
            <p className="first" data-in="mask">{about.paragraphs[0]}</p>
            <p>{about.paragraphs[1].split(". ")[0]}.</p>
            <blockquote className="principle" data-in="rise"><p>{about.principle}</p></blockquote>
          </div>
          <div className="nz-about-photo" data-in="clip"><Portrait editorial /></div>
        </div>
        <div className="how41">
          <h3 className="how-h" data-in="letters">How I work</h3>
          <div className="desk" data-demo="desk">
            <div className="desk-steps" role="tablist" aria-label="How I work, six stages">
              {howIWork.map((s, i) => (
                <button key={s.t} type="button" role="tab" id={`dk-t${i}`} aria-controls="dk-p" aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} data-i={i}>
                  <span className="dk-n">0{i + 1}</span>
                  {s.t}
                </button>
              ))}
            </div>
            <div className="desk-panel" id="dk-p" role="tabpanel" aria-labelledby="dk-t0">
              <div className="desk-obj">
                {STAGE_RENDER.map((r, i) => (
                  <span key={r} className={`dk-o ${i ? "" : "on"}`} data-i={i}>
                    <Render name={r} small={280} sizes="15rem" />
                  </span>
                ))}
              </div>
              <div className="desk-txt">
                <b className="dk-h">{first.t}</b>
                <p className="dk-p">{first.d}</p>
                <Link className="tl dk-a" href={`/work/${first.slug}`}>Evidence: {first.p}</Link>
              </div>
            </div>
            <script type="application/json" id="how-data" dangerouslySetInnerHTML={{ __html: JSON.stringify(howIWork) }} />
          </div>
        </div>
      </div>
    </section>
  );
}
