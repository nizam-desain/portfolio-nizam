import Link from "next/link";
import { work } from "@/data/content";
import { editorial } from "@/data/editorial";
import { Status, MyPart } from "@/components/f/status";
import { VendorBoard } from "@/components/f/concept-ui";
import { Diagram, type DiagramKey } from "@/components/f/diagrams";

const bySlug = (slug: string) => work.find((w) => w.slug === slug)!;
const ctx = (slug: string) => {
  const w = bySlug(slug);
  return `${w.organization} · ${w.period}`;
};

export function SelectedWork() {
  const a = bySlug("corporate-food-ordering");
  const b = bySlug("request-approval-workflow");
  const ea = editorial[a.slug];
  const eb = editorial[b.slug];
  const pair: [string, DiagramKey][] = [
    ["leave-management-assessment", "evid"],
    ["requisition-workflow-documentation", "ret"],
  ];
  const also = ["erp-business-process-analysis", "blibli-ai-logistics", "amartha-proxyscore", "mobile-inventory"];

  return (
    <section className="sec" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <header className="sh">
          <h2 className="h2" id="work-h">
            Selected work
          </h2>
          <Link className="tl" href="/work">
            All eight projects <span aria-hidden="true">→</span>
          </Link>
        </header>

        <article className="feat">
          <div>
            <p className="kick">
              {ctx(a.slug)} · {a.role}
            </p>
            <h3 className="ttl">
              <Link href={`/work/${a.slug}`}>{a.title}</Link>
            </h3>
            <p className="head">{ea.head}</p>
            <p className="mine">
              <MyPart /> {ea.mine}
            </p>
            <p className="stl">
              <Status k={ea.st} text={ea.stt} />
            </p>
            <div className="acts">
              <Link className="btn btn-p" href={`/work/${a.slug}`}>
                Read the case study <span className="ar" aria-hidden="true">→</span>
              </Link>
              <Link className="tl" href={`/work/${a.slug}#concurrent-scenario`}>
                Try the concurrent-orders scenario
              </Link>
            </div>
          </div>
          <VendorBoard />
        </article>

        <article className="wide">
          <div>
            <p className="kick">
              {ctx(b.slug)} · {b.role}
            </p>
            <h3 className="ttl">
              <Link href={`/work/${b.slug}`}>{b.title}</Link>
            </h3>
            <p className="head">{eb.head}</p>
            <p className="mine">
              <MyPart /> {eb.mine}
            </p>
            <p className="stl">
              <Status k={eb.st} text={eb.stt} />
            </p>
            <Link className="tl" href={`/work/${b.slug}`}>
              Read the case study
            </Link>
          </div>
          <div className="vis">
            <Diagram k="tobe" />
          </div>
        </article>

        <div className="pair">
          {pair.map(([slug, d]) => {
            const w = bySlug(slug);
            const e = editorial[slug];
            return (
              <article key={slug}>
                <p className="kick">{ctx(slug)}</p>
                <h3 className="ttl">
                  <Link href={`/work/${slug}`}>{w.title}</Link>
                </h3>
                <p className="head">{e.head}</p>
                <div className="vis">
                  <Diagram k={d} />
                </div>
                <p className="mine">
                  <MyPart /> {e.mine}
                </p>
                <p className="stl">
                  <Status k={e.st} text={e.stt} />
                </p>
                <Link className="tl" href={`/work/${slug}`}>
                  Read the case study
                </Link>
              </article>
            );
          })}
        </div>

        <nav className="also" aria-label="Other projects">
          <span>Also</span>
          {also.map((slug) => (
            <Link key={slug} href={`/work/${slug}`}>
              <b>{bySlug(slug).title}</b>
              <small>{editorial[slug].stt}</small>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
