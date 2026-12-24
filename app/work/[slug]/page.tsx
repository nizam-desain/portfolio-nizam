import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageMotion } from "@/components/site/page-motion";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { work, profile, type Work } from "@/data/content";
import { editorial, type BriefRow, type Editorial } from "@/data/editorial";
import { Visual } from "@/components/work/visuals";
import { Compare } from "@/components/work/compare";
import { ScenarioPlayer } from "@/components/work/interactive";
import { Status, Shape, Legend, MyPart } from "@/components/f/status";
import { Chain } from "@/components/f/chain";
import { Diagram } from "@/components/f/diagrams";
import { VendorBoard, ApproverView } from "@/components/f/concept-ui";
import { ConcurrentScenario, RejectionDemo } from "@/components/f/demos";
import { ChapterDropdown, ChapterRail } from "@/components/f/chapter-nav";
import { ZMark } from "@/components/site/z-mark";

type Params = { slug: string };
type Chapter = { id: string; title: string; body: ReactNode };

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const w = work.find((x) => x.slug === slug);
  if (!w) return {};
  const description = w.metaDescription ?? `${w.line} ${w.kind} work by ${profile.name}: ${w.role}, ${w.period}.`;
  return {
    title: w.title,
    description,
    alternates: { canonical: `/work/${w.slug}` },
    openGraph: { type: "article", url: `/work/${w.slug}`, title: `${w.title} · ${profile.name}`, description, images: [{ url: w.cover, width: 2400, height: 1500 }] },
    twitter: { card: "summary_large_image", title: w.title, description },
  };
}

/* ── Building blocks ───────────────────────────────────────── */

const P = ({ children }: { children: ReactNode }) => <p>{children}</p>;
const V = ({ k }: { k: NonNullable<Work["chapters"]>[number]["visual"] }) => (
  <div className="vis-block">
    <Visual k={k} />
  </div>
);

function Gallery({ w }: { w: Work }) {
  const items = w.gallery ?? [];
  return (
    <>
      {items.map((g) =>
        g.h > g.w ? (
          <figure className="media" key={g.src}>
            <div className="frame">
              <div className="phone">
                <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="17rem" />
              </div>
            </div>
            <figcaption>
              <span>{g.caption}</span>
              <span>{g.kind} · illustrative, not a production screenshot</span>
            </figcaption>
          </figure>
        ) : (
          <figure className="media" key={g.src}>
            <div className="frame">
              <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(min-width: 1240px) 900px, 92vw" style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
            <figcaption>
              <span>{g.caption}</span>
              <span>{g.kind === "Project screenshot" ? g.kind : `${g.kind} · illustrative`}</span>
            </figcaption>
          </figure>
        ),
      )}
      {w.compare ? <Compare {...w.compare} /> : null}
    </>
  );
}

function Contribution({ e }: { e: Editorial }) {
  if (!e.contribution) return null;
  return (
    <div className="split">
      <div>
        <h3 className="lab">
          <ZMark size={18} /> My part
        </h3>
        <ul>
          {e.contribution.mine.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="lab">The team</h3>
        <ul>
          {e.contribution.team.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Outcome({ w }: { w: Work }) {
  return (
    <>
      <h3 className="lab">{w.outcomeTitle ?? "Delivered"}</h3>
      <ul className="lim">
        {w.outcomes.map((o) => (
          <li key={o}>
            <Shape k="val" />
            <span>{o}</span>
          </li>
        ))}
      </ul>
      {w.proposed?.length ? (
        <>
          <h3 className="lab">{w.proposedTitle ?? "Still open"}</h3>
          <ul className="lim">
            {w.proposed.map((o) => (
              <li key={o}>
                <Shape k="out" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <h3 className="lab">Limitations</h3>
      <p>
        {w.limits}
        {w.confidential ? " Internal project: names, people, data and screens are withheld; visuals are original and illustrative." : ""}
      </p>
      <p className="mut" style={{ fontSize: "0.9375rem" }}>
        Skills: {w.skills.join(" · ")}
      </p>
      {w.link ? (
        <p className="ext-link">
          <a className="btn btn-s" href={w.link.href}>
            {w.link.label}
          </a>
        </p>
      ) : null}
    </>
  );
}

function Lesson({ e }: { e: Editorial }) {
  if (!e.lesson) return null;
  return (
    <div className="lesson">
      <h3>{e.lesson.title}</h3>
      {e.lesson.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

/* ── Chapter plans ─────────────────────────────────────────── */

function foodChapters(w: Work, e: Editorial): Chapter[] {
  const ch = w.chapters!;
  return [
    {
      id: "context",
      title: "Business context",
      body: (
        <>
          <P>{e.context}</P>
          <P>{w.line}</P>
        </>
      ),
    },
    {
      id: "investigation",
      title: ch[0].title,
      body: (
        <>
          <P>{ch[0].text}</P>
          <V k={ch[0].visual} />
          <Diagram k="lanes" />
          <Chain steps={e.chain!} />
        </>
      ),
    },
    { id: "platform", title: ch[1].title, body: <><P>{ch[1].text}</P><V k={ch[1].visual} /></> },
    {
      id: "lifecycle",
      title: ch[2].title,
      body: (
        <>
          <P>{ch[2].text}</P>
          <V k={ch[2].visual} />
          <VendorBoard />
        </>
      ),
    },
    { id: "requirements", title: ch[3].title, body: <><P>{ch[3].text}</P><V k={ch[3].visual} /></> },
    { id: "contribution", title: "My contribution", body: <Contribution e={e} /> },
    {
      id: "validation",
      title: ch[4].title,
      body: (
        <>
          <P>{ch[4].text}</P>
          <V k={ch[4].visual} />
          <P>The scenario below is a conceptual version of the simultaneous-checkout check.</P>
          <ConcurrentScenario />
        </>
      ),
    },
    { id: "interfaces", title: "Conceptual interfaces", body: <Gallery w={w} /> },
    { id: "outcome", title: "Outcome and limitations", body: <Outcome w={w} /> },
    { id: "lessons", title: "Lessons learned", body: <Lesson e={e} /> },
  ];
}

function approvalChapters(w: Work, e: Editorial): Chapter[] {
  const ch = w.chapters!;
  return [
    {
      id: "context",
      title: "Business context",
      body: (
        <>
          <P>{e.context}</P>
          <P>{w.line}</P>
          {w.insight ? <p className="stand">{w.insight}</p> : null}
        </>
      ),
    },
    {
      id: "existing",
      title: ch[0].title,
      body: (
        <>
          <P>{ch[0].text}</P>
          <V k={ch[0].visual} />
        </>
      ),
    },
    {
      id: "investigation",
      title: ch[1].title,
      body: (
        <>
          <P>{ch[1].text}</P>
          <V k={ch[1].visual} />
          <Chain steps={e.chain!} />
        </>
      ),
    },
    { id: "contribution", title: "My contribution", body: <Contribution e={e} /> },
    {
      id: "proposed",
      title: ch[2].title,
      body: (
        <>
          <P>{ch[2].text}</P>
          <V k={ch[2].visual} />
          <P>Approvers can review relevant request information, while approval and rejection actions are restricted to the items within their assigned authority.</P>
          <ApproverView />
        </>
      ),
    },
    {
      id: "rejections",
      title: ch[3].title,
      body: (
        <>
          <P>{ch[3].text}</P>
          <RejectionDemo />
        </>
      ),
    },
    {
      id: "validation",
      title: "Functional validation",
      body: (
        <>
          <p>
            <Status k="dev" text="Five approval scenarios were verified in developer testing." />
          </p>
          <div className="vis-block">
            <ScenarioPlayer />
          </div>
          <p>
            <Status k="out" text="Developer testing only. User acceptance testing and production deployment sit outside this scope and are not claimed." />
          </p>
        </>
      ),
    },
    { id: "outcome", title: "Outcome and limitations", body: <Outcome w={w} /> },
    { id: "lessons", title: "Lessons learned", body: <Lesson e={e} /> },
  ];
}

function genericChapters(w: Work, e: Editorial): Chapter[] {
  const out: Chapter[] = [];
  if (w.chapters?.length) {
    out.push({
      id: "context",
      title: "Context",
      body: (
        <>
          <P>{w.line}</P>
          {w.insight ? <p className="stand">{w.insight}</p> : null}
        </>
      ),
    });
    w.chapters.forEach((c, n) =>
      out.push({
        id: `chapter-${n + 1}`,
        title: c.title,
        body: (
          <>
            <P>{c.text}</P>
            <V k={c.visual} />
          </>
        ),
      }),
    );
    out.push({
      id: "contribution",
      title: "My contribution",
      body: (
        <>
          <p>
            <MyPart /> {e.mine}
          </p>
          {e.chain ? <Chain steps={e.chain} /> : null}
        </>
      ),
    });
    if (w.gallery?.length || w.compare) out.push({ id: "interfaces", title: "Conceptual visuals", body: <Gallery w={w} /> });
  } else {
    out.push({ id: "overview", title: "Overview", body: <P>{w.line}</P> });
    out.push({
      id: "contribution",
      title: "What I did",
      body: (
        <ul>
          {(w.did ?? []).map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      ),
    });
    if (w.gallery?.length) out.push({ id: "work", title: "The work", body: <Gallery w={w} /> });
  }
  out.push({ id: "outcome", title: "Outcome and limitations", body: <Outcome w={w} /> });
  if (e.lesson) out.push({ id: "lessons", title: "Lessons learned", body: <Lesson e={e} /> });
  return out;
}

function briefFor(w: Work, e: Editorial): BriefRow[] {
  if (e.brief) return e.brief;
  return [
    { k: "Focus", t: w.line },
    { k: "My role", t: w.role },
    { k: "Contributed", t: e.mine },
    { k: "Status", t: w.status, s: e.st },
    ...(w.proposed?.length ? [{ k: w.proposedTitle ?? "Still open", t: w.proposed.join("; "), s: "out" as const }] : []),
  ];
}

/* ── Page ──────────────────────────────────────────────────── */

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const idx = work.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const w = work[idx];
  const e = editorial[w.slug];
  const next = work[(idx + 1) % work.length];
  const chapters = slug === "corporate-food-ordering" ? foodChapters(w, e) : slug === "request-approval-workflow" ? approvalChapters(w, e) : genericChapters(w, e);
  const toc = chapters.map(({ id, title }) => ({ id, title }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: w.title,
    about: w.line,
    image: w.cover,
    author: { "@type": "Person", name: profile.legalName },
    keywords: w.skills.join(", "),
  };

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageMotion view={slug} />
      <article aria-labelledby="case-title">
        <header className="csh">
          <div className="wrap">
            <nav className="crumb" aria-label="Breadcrumb">
              <Link className="tl" href="/work">
                All work
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Case study</span>
            </nav>
            <h1 id="case-title">{w.title}</h1>
            <p className="stand">{e.head}</p>
            <p className="meta-line">
              {w.organization} · {w.period} · {w.role}
            </p>
            <Status k={e.st} text={e.stt} />
            <section className="sum" aria-labelledby="sum-h">
              <h2 id="sum-h" className="lab">
                Executive summary
              </h2>
              <dl className="brief">
                {briefFor(w, e).map((r) => (
                  <div key={r.k}>
                    <dt>
                      {r.s ? <Shape k={r.s} /> : null}
                      {r.k}
                    </dt>
                    <dd>{r.t}</dd>
                  </div>
                ))}
              </dl>
              <Legend />
            </section>
            <dl className="facts" aria-label="Key facts">
              {w.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <figure className="cover">
              <span>
                <Image src={w.cover} alt={`Original artwork for ${w.title}`} fill priority sizes="(min-width: 1240px) 1160px, 92vw" />
              </span>
              <figcaption>Original artwork made for this portfolio · not a project screenshot</figcaption>
            </figure>
          </div>
        </header>

        <div className="wrap csb">
          <ChapterRail chapters={toc} />
          <div>
            <ChapterDropdown chapters={toc} />
            {chapters.map((c) => (
              <section key={c.id} className="ch" id={c.id} aria-labelledby={`${c.id}-h`}>
                <h2 id={`${c.id}-h`}>{c.title}</h2>
                {c.body}
              </section>
            ))}
            <nav className="next" aria-label="More work">
              <Link className="tl" href="/work">
                <span aria-hidden="true">←</span> All work
              </Link>
              <Link className="tl" href={`/work/${next.slug}`}>
                Next: {next.title} <span aria-hidden="true">→</span>
              </Link>
            </nav>
          </div>
        </div>
      </article>
    </main>
  );
}
