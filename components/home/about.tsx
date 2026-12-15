import Link from "next/link";
import { about, capabilities, education, toolkit } from "@/data/content";
import { howIWork } from "@/data/editorial";

export function About() {
  return (
    <section className="sec" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <header className="sh">
          <h2 className="h2" id="about-h">
            About
          </h2>
        </header>
        <div className="about">
          <div>
            <p className="first">{about.lead}</p>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="mut" style={{ fontSize: "0.9375rem" }}>
              {education.details[0].value.replace(" (ERP)", "")} concentration · {education.details[1].value}
            </p>
            <details className="dis caps">
              <summary>Capabilities and toolkit</summary>
              <div className="bd">
                {capabilities.map((c) => (
                  <div key={c.title}>
                    <h4>{c.title}</h4>
                    <ul>
                      {c.items.map((it) => (
                        <li key={it.t}>
                          {it.t} <small>· {it.b}</small>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p className="mut" style={{ gridColumn: "1 / -1", fontSize: "0.9375rem", margin: 0 }}>
                  Supporting tools: {toolkit.join(" · ")}
                </p>
              </div>
            </details>
          </div>
          <div>
            <h3 className="lab">How I work</h3>
            <ol className="how">
              {howIWork.map((s) => (
                <li key={s.t}>
                  <b>{s.t}</b>
                  <span>
                    {s.d} ·{" "}
                    <Link className="tl" style={{ minHeight: "1.5rem" }} href={`/work/${s.slug}`}>
                      {s.p}
                    </Link>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
