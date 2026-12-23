import { Deck } from "./deck";
import Link from "next/link";
import { certificates } from "@/data/content";
import { credentialsTop } from "@/data/signature";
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
        <Deck cards={top}/>
        <p className="cr41-all">
          <Link className="btn btn-s mag" href="/credentials">Open the full collection ({certificates.length})</Link>
        </p>
      </div>
    </section>
  );
}
