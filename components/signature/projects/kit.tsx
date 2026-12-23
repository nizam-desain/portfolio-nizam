import Link from "next/link";
import { work } from "@/data/content";
import { editorial, type StatusKind } from "@/data/editorial";

export const W = (slug: string) => {
  const w = work.find((x) => x.slug === slug);
  if (!w) throw new Error(`Unknown project ${slug}`);
  return w;
};
export const E = (slug: string) => editorial[slug];

export function Status({ k, text }: { k: StatusKind; text: string }) {
  return (
    <span className="st">
      <i className={`shp shp-${k}`} aria-hidden="true" />
      {text}
    </span>
  );
}

export function CaseLink({ slug, label = "Read the case study" }: { slug: string; label?: string }) {
  return (
    <Link className="tl arrow" href={`/work/${slug}`}>
      {label}
      <span aria-hidden="true"> →</span>
    </Link>
  );
}

const summaries: Record<string, string> = {
  "01": "I wrote and tested rules for payment verification and stock control across multiple vendors.",
  "02": "I mapped ten pain points and tested five scenarios for approving items individually.",
  "03": "I mapped HR workflows and flagged gaps that needed technical review.",
  "04": "I rewrote the training guide to show how to correct and resubmit a returned request.",
};

export function StoryCopy({ slug, n, id }: { slug: string; n: string; id: string }) {
  const w = W(slug), e = E(slug);
  return (
    <>
      <p className="kick">
        <span className="pn">{n}</span>
        {w.organization} · {w.period}
      </p>
      <h3 className="ptitle" id={id} data-in="mask">
        {w.title.replace(/‑/g, "-")}
      </h3>
      <p className="prob">{summaries[n] ?? w.line}</p>
      <p className="stl">
        <Status k={e.st} text={e.stt} />
      </p>
    </>
  );
}

export function Evidence({ slug }: { slug: string }) {
  const steps = (E(slug).chain ?? []).slice(1, 4);
  if (!steps.length) return null;
  return (
    <details className="dis ev">
      <summary>Supporting evidence</summary>
      {steps.map((s) => (
        <p className="evl" key={s.k + s.t}>
          <b>{s.k}</b> {s.t}
        </p>
      ))}
    </details>
  );
}
