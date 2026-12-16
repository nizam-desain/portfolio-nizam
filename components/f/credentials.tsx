"use client";

import Image from "next/image";
import Link from "next/link";
import { PageMotion } from "@/components/site/page-motion";
import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { certificates, certCategories, type CertCategory, type Certificate } from "@/data/content";
import type { LightboxItem } from "@/components/ui/lightbox";

// Loaded on first use, so framer-motion is not part of the initial page JavaScript.
const Lightbox = dynamic(() => import("@/components/ui/lightbox").then((m) => m.Lightbox), { ssr: false });

const sorted = [...certificates].sort((a, b) => b.sort.localeCompare(a.sort));

const toItem = (c: Certificate): LightboxItem => ({
  key: c.id,
  src: c.image.src,
  width: c.image.width,
  height: c.image.height,
  alt: `${c.name}: ${c.type ?? "certificate"} issued by ${c.issuer}`,
  title: c.name,
  subtitle: [c.issuer, c.platform, c.type].filter(Boolean).join(" · "),
  meta: [
    { label: "Issued", value: c.issued },
    ...(c.score ? [{ label: "Score", value: c.score }] : []),
    ...(c.hours ? [{ label: "Study time", value: c.hours }] : []),
    ...(c.validUntil ? [{ label: "Valid until", value: c.validUntil }] : []),
    ...(c.credentialId ? [{ label: "Credential ID", value: c.credentialId }] : []),
  ],
  verifyUrl: c.linkLabel ? undefined : c.verifyUrl,
});

function Card({ c, onView, heading: H = "h3", thumb }: { c: Certificate; onView: () => void; heading?: "h3" | "h2"; thumb: boolean }) {
  return (
    <li>
      {thumb ? (
        <button type="button" className="thumb" onClick={onView} aria-label={`View certificate: ${c.name}`}>
          <span>
            <Image src={c.image.src} alt="" fill sizes="(max-width: 720px) 90vw, (max-width: 900px) 45vw, 360px" />
          </span>
        </button>
      ) : null}
      <H>{c.name}</H>
      <span className="src">
        {c.issuer}
        {c.platform ? ` · ${c.platform}` : ""} · {c.issued}
      </span>
      {c.credentialId ? <span className="src">Credential ID {c.credentialId}</span> : null}
      {c.note ? <span className="src note-l">{c.note}</span> : null}
      <span className="lnks">
        {!thumb ? (
          <button type="button" className="tl" style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }} onClick={onView}>
            View certificate<span className="sr-only">: {c.name}</span>
          </button>
        ) : null}
        {c.verifyUrl ? (
          <a className="tl" href={c.verifyUrl} target="_blank" rel="noopener noreferrer">
            {c.linkLabel ?? "Verify"}
            <span className="sr-only">: {c.name} (opens in a new tab)</span>
            <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </span>
    </li>
  );
}

/** Homepage: the three most recent credentials, then a link to the archive. */
export function CredentialsTeaser() {
  const [view, setView] = useState<number | null>(null);
  const top = sorted.slice(0, 3);
  return (
    <section className="sec" id="credentials" aria-labelledby="cred-h">
      <div className="wrap">
        <header className="sh">
          <h2 className="h2" id="cred-h">
            Credentials
          </h2>
          <Link className="tl" href="/credentials">
            All {certificates.length} credentials <span aria-hidden="true">→</span>
          </Link>
        </header>
        <ul className="cr">
          {top.map((c, i) => (
            <Card key={c.id} c={c} thumb={false} onView={() => setView(i)} />
          ))}
        </ul>
      </div>
        {view !== null ? <Lightbox items={top.map(toItem)} index={view} onIndex={setView} onClose={() => setView(null)} label="Certificate" /> : null}
    </section>
  );
}

type Filter = "All" | CertCategory;

/** /credentials: every credential, filterable, with previews and verification links. */
export function CredentialsArchive() {
  const [f, setF] = useState<Filter>("All");
  const [view, setView] = useState<number | null>(null);
  const list = useMemo(() => (f === "All" ? sorted : sorted.filter((c) => c.category === f)), [f]);
  return (
    <>
      <PageMotion view={f} />
      <div className="filt" role="group" aria-label="Filter credentials by category">
        {(["All", ...certCategories] as Filter[]).map((k) => (
          <button key={k} type="button" aria-pressed={f === k} data-cf={k} onClick={() => setF(k)}>
            {k} <span>{k === "All" ? certificates.length : certificates.filter((c) => c.category === k).length}</span>
          </button>
        ))}
      </div>
      <p className="cnt" role="status" aria-live="polite">
        Showing {list.length} of {certificates.length} credentials{f !== "All" ? ` in ${f}` : ""}, newest first
      </p>
      <ul className="cr cr-grid" key={f}>
        {list.map((c, i) => (
          <Card key={c.id} c={c} heading="h2" thumb onView={() => setView(i)} />
        ))}
      </ul>
        {view !== null ? <Lightbox items={list.map(toItem)} index={view} onIndex={setView} onClose={() => setView(null)} label="Certificate" /> : null}
    </>
  );
}
