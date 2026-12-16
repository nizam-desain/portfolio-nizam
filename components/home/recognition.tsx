"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { awards, leadership, type Award } from "@/data/content";
import type { LightboxItem } from "@/components/ui/lightbox";

// Loaded on first use, so framer-motion is not part of the initial page JavaScript.
const Lightbox = dynamic(() => import("@/components/ui/lightbox").then((m) => m.Lightbox), { ssr: false });

const toItems = (a: Award): LightboxItem[] =>
  a.images.map((img, i) => ({
    key: `${a.id}-${i}`,
    src: img.src,
    width: img.width,
    height: img.height,
    alt: `${img.caption}: ${a.title}, ${a.event}`,
    title: `${a.title}: ${a.event}`,
    subtitle: img.caption,
    meta: [
      { label: "Date", value: a.date },
      { label: "Scope", value: a.scope },
    ],
  }));

const team = (a: Award) => /team member/i.test(a.attribution);

function AwardRow({ a, onView }: { a: Award; onView: () => void }) {
  return (
    <li>
      <b>
        {a.title}
        {team(a) ? " · team" : ""}
      </b>
      <em>{a.date}</em>
      <span>
        {a.event}
        {a.organizer ? ` · ${a.organizer}` : ""}
      </span>
      <span className="att">{a.attribution}</span>
      <button type="button" className="tl" onClick={onView}>
        View certificate<span className="sr-only">: {a.event}</span>
      </button>
    </li>
  );
}

export function Recognition() {
  const [view, setView] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  const first = awards.slice(0, 3);
  const rest = awards.slice(3);
  return (
    <section className="sec" id="recognition" aria-labelledby="rec-h">
      <div className="wrap">
        <header className="sh">
          <h2 className="h2" id="rec-h">
            Leadership &amp; recognition
          </h2>
        </header>
        <div className="lr">
          <div>
            <h3>Leadership</h3>
            <ul>
              {leadership.map((r) => (
                <li key={r.id}>
                  <b>{r.role}</b>
                  <em>{r.period}</em>
                  <span>
                    {r.organization} · {r.location}
                  </span>
                  <p>{r.summary}</p>
                  {r.highlights.map((h) => (
                    <p key={h} className="hl">
                      {h}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Recognition</h3>
            <ul>
              {first.map((a) => (
                <AwardRow key={a.id} a={a} onView={() => setView({ items: toItems(a), index: 0 })} />
              ))}
            </ul>
            <details className="dis">
              <summary>
                {rest.length === 2 ? "Two" : rest.length} more awards
              </summary>
              <ul>
                {rest.map((a) => (
                  <AwardRow key={a.id} a={a} onView={() => setView({ items: toItems(a), index: 0 })} />
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
        {view ? (
          <Lightbox items={view.items} index={view.index} onIndex={(i) => setView((v) => (v ? { ...v, index: i } : v))} onClose={() => setView(null)} label="Award document" />
        ) : null}
    </section>
  );
}
