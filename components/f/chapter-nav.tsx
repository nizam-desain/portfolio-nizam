"use client";

import { useEffect, useRef, useState } from "react";

type Ch = { id: string; title: string };

function useActive(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const header = document.querySelector<HTMLElement>(".hdr")?.offsetHeight ?? 0;
      const line = header + (window.innerHeight - header) * 0.3;
      let cur: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      setActive(cur);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [ids]);
  return active;
}

export function ChapterRail({ chapters }: { chapters: Ch[] }) {
  const active = useActive(chapters.map((c) => c.id));
  return (
    <aside className="rail">
      <p id="rail-h">Chapters</p>
      <nav className="toc" aria-labelledby="rail-h">
        {chapters.map((c) => (
          <a key={c.id} href={`#${c.id}`} aria-current={active === c.id ? "true" : undefined}>
            {c.title}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export function ChapterDropdown({ chapters }: { chapters: Ch[] }) {
  const active = useActive(chapters.map((c) => c.id));
  const ref = useRef<HTMLDetailsElement>(null);
  const cur = chapters.find((c) => c.id === active);
  return (
    <details className="dis chap" ref={ref}>
      <summary>
        <span>
          Chapters · {chapters.length}
          {cur ? <span className="mut" style={{ fontWeight: 400 }}> · {cur.title}</span> : null}
        </span>
      </summary>
      <nav aria-label="Chapters">
        <ol>
          {chapters.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                aria-current={active === c.id ? "true" : undefined}
                onClick={() => {
                  if (ref.current) ref.current.open = false;
                }}
              >
                {c.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}
