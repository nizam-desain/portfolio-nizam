import Link from "next/link";
import { profile } from "@/data/content";
import { ZMark } from "@/components/site/z-mark";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap in">
        <span>
          <ZMark size={18} />© 2026 {profile.name} · Cikarang, Indonesia
        </span>
        <ul>
          <li>
            <a className="tl" href="#main">
              Back to top<span aria-hidden="true"> ↑</span>
            </a>
          </li>
          <li>
            <Link className="tl" href="/work">
              All work
            </Link>
          </li>
          <li>
            <Link className="tl" href="/credentials">
              Credentials
            </Link>
          </li>
          <li>
            <a className="tl" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span><span aria-hidden="true"> ↗</span>
            </a>
          </li>
          <li>
            <a className="tl" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span><span aria-hidden="true"> ↗</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
