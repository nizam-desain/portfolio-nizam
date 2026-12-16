import Image from "next/image";
import { awards, leadership } from "@/data/content";
import { concordCup, jakartaMengabdi, terraRevive } from "@/data/signature";
import { Render } from "@/components/signature/miniature/render";
import { ApprovedPhoto, isPhotoAvailable } from "@/components/signature/photography/photo";
import { CircularLoop } from "./circular-loop";

const award = (id: string) => awards.find((a) => a.id === id)!;

export function AchievementGallery() {
  const cc = award("concord-cup"), a4 = award("a4s");
  const mt = leadership.find((l) => l.id === "martech-hackathon")!, pu = leadership.find((l) => l.id === "purd")!;
  const s = jakartaMengabdi.sponsorship;
  return (
    <section className="sec ach" id="recognition" aria-labelledby="ach-h">
      <div className="wrap">
        <header className="sh">
          <p className="chap" data-in="letters"><span className="chap-n">03</span>Leadership &amp; recognition</p>
          <h2 className="h2" id="ach-h" data-in="mask">The achievement <em>gallery</em></h2>
          <p className="sh-p">Team results are credited to the team. Each entry says what I contributed.</p>
        </header>
      </div>

      {/* CONCORD CUP · featured */}
      <article className="cc" id="concord" aria-labelledby="cc-h">
        <div className="cc-photo" data-in="clip">
          <ApprovedPhoto
            id="concord"
            className="!object-contain"
            sizes="(max-width: 56em) 100vw, 64vw"
            fallback={
              <div className="cc-stage">
                <i className="cc-spot" aria-hidden="true" />
                <figure className="cc-cert">
                  <Image src={cc.images[0].src} alt="Certificate of Award: Second Prize, awarded to Team Doa Bapak, President University" width={cc.images[0].width} height={cc.images[0].height} sizes="(max-width: 56em) 80vw, 40vw" />
                </figure>
              </div>
            }
          />
          <i className="cc-grade" aria-hidden="true" />
        </div>
        <div className="wrap cc-in">
          <div className="cc-panel" data-in="rise">
            <p className="kick">International recognition · negotiation</p>
            <p className="cc-rank" aria-hidden="true">2<sup>nd</sup></p>
            <h3 id="cc-h">{concordCup.heading}</h3>
            <p className="cc-ev">{concordCup.focus}</p>
            <p className="cc-role"><span>Simulation role</span>{concordCup.simulationRole}</p>
            <p className="mut">{concordCup.summary}</p>
            <ul className="cc-list">{concordCup.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
            <p className="cc-m">{concordCup.recognition} · {concordCup.team} · {concordCup.date}</p>
            <p className="mut sm">{concordCup.officialName}. Organised by {concordCup.organiser}. {concordCup.roleNote}</p>
            <div className="cc-b"><button type="button" className="btn btn-g sm" data-cert="concord-cup">View the certificates</button></div>
          </div>
        </div>
      </article>

      <div className="wrap">
        {/* A4S · TERRA-REVIVE */}
        <article className="a4" id="a4s" aria-labelledby="a4-h">
          <div className="a4-doc" data-in="iris">
            <div className="a4-stack" aria-hidden="true"><i /><i /><i /></div>
            <button type="button" className="a4-cover" aria-expanded="false" aria-controls="a4-loop" data-a4-open>
              <ApprovedPhoto
                id="a4s-cover"
                sizes="(max-width: 56em) 92vw, 640px"
                fallback={
                  <span className="a4-ill">
                    <span className="a4-sdg">SDG 8 · 12 · 13 · 15</span>
                    <span className="a4-by">Proposed by<b>{terraRevive.team}</b></span>
                    <span className="a4-ti">{terraRevive.name}<em>{terraRevive.title}</em></span>
                    <span className="a4-for">Presented for the CFO A4s Competition</span>
                  </span>
                }
              />
              <span className="sr">Open the proposal to see the circular-economy idea</span>
            </button>
            <div className="a4-loop" id="a4-loop"><CircularLoop /></div>
            <Render name="obj-proposal" className="a4-mini" small={280} sizes="10rem" />
          </div>
          <div className="a4-copy">
            <p className="kick">{terraRevive.focus}</p>
            <h3 id="a4-h" data-in="mask">{terraRevive.name}</h3>
            <p className="a4-t">{terraRevive.title}</p>
            <p className="cc-m">Team {terraRevive.team} · {terraRevive.competition} · {terraRevive.recognition}</p>
            <p className="a4-h">The business challenge</p>
            <p>{terraRevive.challenge}</p>
            <p className="a4-h">My contribution</p>
            <p>{terraRevive.contribution}</p>
            <p className="a4-h">The proposed solution</p>
            <p>{terraRevive.solution}</p>
            <ul className="chips">{terraRevive.strategicFocus.map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="mut sm">A competition proposal, not an implemented project. {terraRevive.recognitionNote}</p>
            <div className="cc-b"><button type="button" className="btn btn-s sm" data-cert="a4s">View the certificate</button></div>
          </div>
        </article>

        {/* Jakarta Mengabdi */}
        <article className="jm" id="jakarta-mengabdi" aria-labelledby="jm-h">
          <div className="jm-prints">
            <div className="jm-stage">
              <figure className="print p1" data-in="rise">
                <ApprovedPhoto id="jm-a" sizes="(max-width: 56em) 92vw, 560px" fallback={<Image src="/art/lead-island.jpg" alt="Original 3D illustration of a small tropical island with palm trees, village houses, a pier and a boat" width={2400} height={1500} sizes="(max-width: 56em) 92vw, 560px" />} />
              </figure>
              <figure className="print p2" data-in="rise">
                <ApprovedPhoto id="jm-b" sizes="(max-width: 56em) 50vw, 380px" fallback={<Render name="obj-docs" small={280} sizes="200px" />} />
              </figure>
            </div>
            <p className="jm-cap">{isPhotoAvailable("jm-a") ? "A team gathering with Jakarta Mengabdi." : "Illustration of Pulau Pramuka, where the programme took place."}</p>
          </div>
          <div className="jm-copy">
            <p className="kick">Leadership &amp; community · {jakartaMengabdi.period}</p>
            <h3 id="jm-h" data-in="mask">{jakartaMengabdi.role}</h3>
            <p className="cc-m">{jakartaMengabdi.organisation} · {jakartaMengabdi.location}</p>
            <div className="jm-fig">
              <p className="big">
                <span className="sr">{s.spoken}</span>
                <span aria-hidden="true"><span className="cur">IDR</span> <span data-count={s.short}>{s.short}</span>M</span>
              </p>
              <p className="jm-attr">{s.attribution}</p>
            </div>
            <p>{jakartaMengabdi.contribution} {s.statement}</p>
            <details className="dis">
              <summary>My responsibilities</summary>
              <ul className="resp1">{jakartaMengabdi.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
            </details>
          </div>
        </article>

        <div className="ach-more">
          <div className="trophy41">
            <button type="button" className="spin-b" aria-label="Turn the trophy (arrow keys also turn it)" data-spin>
              <span className="spin-sprite" aria-hidden="true" />
            </button>
            <p className="mut sm spin-h">Drag or tap to turn it.</p>
          </div>
          <ul className="more-l">
            <li data-in="rise"><p className="kick">{mt.period}</p><h4>{mt.role} · {mt.organization}</h4><p>{mt.summary}</p><p className="mut sm">Participation and team leadership confirmed; results have not been announced.</p></li>
            <li data-in="rise"><p className="kick">{pu.period}</p><h4>{pu.role}</h4><p className="mut">{pu.organization}</p><p>{pu.summary}</p></li>
          </ul>
          <details className="dis more-aw">
            <summary>Three more awards</summary>
            <ul className="more-l">
              {awards.slice(2).map((a) => (
                <li key={a.id}>
                  <p className="kick">{a.date}</p>
                  <h4>{a.title}</h4>
                  <p>{a.event}</p>
                  <button type="button" className="tl" data-cert={a.id}>View certificate<span className="sr">: {a.event}</span></button>
                </li>
              ))}
            </ul>
          </details>
        </div>
        <p className="sr">{a4.event}</p>
      </div>
    </section>
  );
}
