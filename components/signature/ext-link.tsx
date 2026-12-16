import type { ReactNode } from "react";

/** External link with an accessible "opens in a new tab" note. */
export function ExtLink({ href, children, className = "tl" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr"> (opens in a new tab)</span>
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}
