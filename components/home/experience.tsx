import Link from "next/link";
import { mattel, earlierRoles } from "@/data/content";
import { responsibilities } from "@/data/editorial";

export function Experience() {
  return (
    <section className="sec" id="experience" aria-labelledby="exp-h">
      <div className="wrap">
        <header className="sh">
          <h2 className="h2" id="exp-h">
            Experience
          </h2>
        </header>
        <div className="exp">
          <div>
            <h3>{mattel.organization}</h3>
            <p className="role">HR Information Systems Intern</p>
            <p className="mut">
              {mattel.unit} · {mattel.period}
            </p>
          </div>
          <div>
            <p className="ctx">{mattel.summary}</p>
            <ul className="resp">
              {responsibilities.map((r) => (
                <li key={r.t}>
                  <span>{r.t}</span>
                  {r.slug ? (
                    <Link className="tl" href={`/work/${r.slug}`}>
                      Evidence: {r.p}
                    </Link>
                  ) : (
                    <span className="mut" style={{ fontSize: "0.875rem" }}>
                      Exploratory
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <details className="dis more">
              <summary>Earlier roles · {earlierRoles.length}</summary>
              <div className="bd">
                {earlierRoles.map((r) => (
                  <div key={r.id}>
                    <b>
                      {r.role} · {r.organization}
                    </b>
                    <p className="mut">
                      {r.period} · {r.location}
                    </p>
                    <p>{r.summary}</p>
                    <ul className="mut" style={{ margin: "0.375rem 0 0", paddingLeft: "1.125rem", fontSize: "0.9375rem" }}>
                      {r.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
