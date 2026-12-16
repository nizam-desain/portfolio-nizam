import Image from "next/image";
import Link from "next/link";
import { CaseLink, E, Evidence, Status, StoryCopy, W } from "./kit";
import { ClarityDemo, DecisionSrList, DecisionStage, LastItemDemo, PaperDemo, RejectPreview } from "./demos";

const ARCHIVE = ["blibli-ai-logistics", "amartha-proxyscore", "erp-business-process-analysis", "mobile-inventory"];

function Story({ slug, n, id, k, flip = false, children }: { slug: string; n: string; id: string; k: string; flip?: boolean; children: React.ReactNode }) {
  return (
    <article className={`story st-${k} ${flip ? "flip" : ""}`} id={id} aria-labelledby={`t-${id}`}>
      <div className="story-copy">
        <StoryCopy slug={slug} n={n} id={`t-${id}`} />
        <p className="links">
          <CaseLink slug={slug} />
        </p>
        <Evidence slug={slug} />
      </div>
      <div className="story-vis">{children}</div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section className="sec work41" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <header className="sh">
          <p className="chap" data-in="letters">
            <span className="chap-n">01</span>Selected work
          </p>
          <h2 className="h2" id="work-h" data-in="mask">
            Business problems, <em>made visible</em>
          </h2>
          <p className="sh-p">Four projects you can run. The problem and my part are written next to each one.</p>
        </header>
      </div>

      <div className="wrap">
        <Story slug="corporate-food-ordering" n="01" id="p-food" k="food">
          <LastItemDemo />
        </Story>
      </div>

      <div className="wrap pj-wrap appr41" id="p-approval">
        <article aria-labelledby="t-p-approval">
          <div className="d-scroll" data-demo="decide" data-scrub="pin">
            <div className="d-sticky">
              <div className="d-copy">
                <StoryCopy slug="request-approval-workflow" n="02" id="t-p-approval" />
                <DecisionStage />
              </div>
              <div className="d-stage" />
            </div>
          </div>
          <DecisionSrList />
          <div className="d-after">
            <p className="f01">Approvers can review relevant request information, while approval and rejection actions are restricted to the items within their assigned authority.</p>
            <p className="f03">The proposed workflow supported two rejection mechanisms, allowing either the entire request or selected items to be rejected, subject to the applicable business rules.</p>
            <RejectPreview />
            <p className="links">
              <Link className="btn btn-s sm mag" href="/work/request-approval-workflow#rejections">
                Explore the approval scenarios <span className="ar" aria-hidden="true">→</span>
              </Link>
            </p>
            <p className="lim">This case study presents the functional design and developer-tested scenarios from the documented project period. Subsequent organisational changes may affect the final approval structure.</p>
            <CaseLink slug="request-approval-workflow" />
          </div>
        </article>
      </div>

      <div className="wrap">
        <Story slug="leave-management-assessment" n="03" id="p-clarity" k="clar" flip>
          <ClarityDemo />
        </Story>
      </div>
      <div className="wrap">
        <Story slug="requisition-workflow-documentation" n="04" id="p-paper" k="paper">
          <PaperDemo />
        </Story>
      </div>

      <div className="wrap">
        <div className="arch">
          <h3 className="also-h" data-in="letters">Also in the archive</h3>
          <ul className="arch-l rail" aria-label="Four more projects">
            {ARCHIVE.map((s) => {
              const w = W(s), e = E(s);
              return (
                <li key={s} data-dir>
                  <Link href={`/work/${s}`} className="arch-c">
                    <Image src={w.cover} alt="" width={2400} height={1500} sizes="(max-width: 45em) 70vw, 280px" />
                    <span className="arch-k">{w.organization}</span>
                    <span className="arch-t">{w.title}</span>
                    <Status k={e.st} text={e.stt} />
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="arch-all">
            <Link className="btn btn-p mag" href="/work">
              Explore all eight projects <span className="ar" aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
