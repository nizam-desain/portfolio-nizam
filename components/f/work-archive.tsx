"use client";

import Link from "next/link";
import { PageMotion } from "@/components/site/page-motion";
import { useState } from "react";
import { work } from "@/data/content";
import { archiveGroups, editorial } from "@/data/editorial";
import { Status } from "@/components/f/status";
import { Chain } from "@/components/f/chain";

type F = "All" | (typeof archiveGroups)[number];
const order = [
  "corporate-food-ordering",
  "request-approval-workflow",
  "leave-management-assessment",
  "requisition-workflow-documentation",
  "blibli-ai-logistics",
  "amartha-proxyscore",
  "erp-business-process-analysis",
  "mobile-inventory",
  "coffeeco-sprint-planning",
];

export function WorkArchive() {
  const [f, setF] = useState<F>("All");
  const rows = order.filter((s) => f === "All" || editorial[s].group === f);
  return (
    <>
      <PageMotion view={f} />
      <div className="filt" role="group" aria-label="Filter projects">
        {(["All", ...archiveGroups] as F[]).map((k) => (
          <button key={k} type="button" aria-pressed={f === k} data-af={k} onClick={() => setF(k)}>
            {k} <span>{k === "All" ? order.length : order.filter((s) => editorial[s].group === k).length}</span>
          </button>
        ))}
      </div>
      <p className="cnt" role="status" aria-live="polite">
        Showing {rows.length} of {order.length} projects
      </p>
      <ol className="arcl" key={f}>
        {rows.map((slug) => {
          const w = work.find((x) => x.slug === slug)!;
          const e = editorial[slug];
          return (
            <li key={slug}>
              <div>
                <p className="kick" style={{ margin: "0 0 0.25rem" }}>
                  {e.group} · {w.organization} · {w.period}
                </p>
                <h2 className="ttl">
                  <Link href={`/work/${slug}`}>{w.title}</Link>
                </h2>
                <p>{e.head}</p>
                {e.chain ? (
                  <details className="dis trail">
                    <summary>Evidence trail</summary>
                    <Chain steps={e.chain} />
                  </details>
                ) : null}
              </div>
              <div className="side">
                <Status k={e.st} text={e.stt} />
                <Link className="tl" href={`/work/${slug}`}>
                  Read the case study<span className="sr-only">: {w.title}</span>
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
