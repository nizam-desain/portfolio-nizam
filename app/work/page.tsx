import type { Metadata } from "next";
import Link from "next/link";
import { WorkArchive } from "@/components/f/work-archive";

export const metadata: Metadata = {
  title: "All work",
  description: "Eight projects by Nizam Zahrani: professional business and functional analysis at Mattel Indonesia, followed by competitions, proposals and coursework.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main id="main" tabIndex={-1} className="wrap arc outline-none">
      <nav className="crumb" aria-label="Breadcrumb">
        <Link className="tl" href="/">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">All work</span>
      </nav>
      <h1>All work</h1>
      <p className="mut lead">Eight projects. Professional work at Mattel Indonesia first, then competitions, proposals and coursework.</p>
      <WorkArchive />
    </main>
  );
}
