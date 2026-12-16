import Image from "next/image";
import Link from "next/link";
import { certificates } from "@/data/content";
import { credentialsTop } from "@/data/signature";
import { Render } from "@/components/signature/miniature/render";
import { ExtLink } from "@/components/signature/ext-link";

/** Six credentials chosen for business analysis, management and strategy. The full collection is /credentials. */
export function CredentialsTop() {
  const top = credentialsTop.map((id) => certificates.find((c) => c.id === id)!).filter(Boolean);
  return (
    <section className="sec cr41" id="credentials" aria-labelledby="cred-h">
      <div className="wrap">
        <header className="sh">
          <p className="chap" data-in="letters"><span className="chap-n">05</span>Credentials</p>
          <h2 className="h2" id="cred-h" data-in="mask">The digital <em>collection</em></h2>
          <p className="sh-p">Six picked for business analysis, management and strategy. {certificates.length} in the full collection.</p>
        </header>
        <div className="cr41-in">
          <div className="cr41-stack" aria-hidden="true">
            {top.slice(0, 4).map((c, i) => (
              <span key={c.id} className="cs" style={{ ["--i" as string]: i }}>
                <Image src={c.image.src} alt="" width={c.image.width} height={c.image.height} sizes="16rem" />
              </span>
            ))}
            <Render name="obj-docs" className="cs-docs" small={280} sizes="8.5rem" />
          </div>
          <ul className="cr41-list rail" aria-label="Selected credentials">
            {top.map((c, i) => (
              <li key={c.id}>
                <button type="button" className="cr-th" data-tilt data-c41={i} aria-label={`View certificate: ${c.name}`}>
                  <Image src={c.image.src} alt="" width={c.image.width} height={c.image.height} sizes="(max-width: 45em) 60vw, 240px" />
                </button>
                <h3>{c.name}</h3>
                <p className="mut">{c.issuer} · {c.issued}</p>
                {c.verifyUrl && <ExtLink href={c.verifyUrl}>Verify</ExtLink>}
              </li>
            ))}
          </ul>
        </div>
        <p className="cr41-all">
          <Link className="btn btn-s mag" href="/credentials">Open the full collection ({certificates.length})</Link>
        </p>
      </div>
    </section>
  );
}
