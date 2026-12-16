import type { Metadata } from "next";
import Link from "next/link";
import { certificates } from "@/data/content";
import { CredentialsArchive } from "@/components/f/credentials";

export const metadata: Metadata = {
  title: "Credentials",
  description: `All ${certificates.length} credentials held by Nizam Zahrani, with certificate previews and verification links: human resources, AI and data, technology, business and language.`,
  alternates: { canonical: "/credentials" },
};

export default function CredentialsPage() {
  const issuers = new Set(certificates.map((c) => c.issuer)).size;
  return (
    <main id="main" tabIndex={-1} className="wrap arc outline-none">
      <nav className="crumb" aria-label="Breadcrumb">
        <Link className="tl" href="/">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Credentials</span>
      </nav>
      <h1>Credentials</h1>
      <p className="mut lead">
        {certificates.length} credentials from {issuers} issuers, newest first. Each certificate can be previewed in full; verification links open the issuer’s page.
      </p>
      <CredentialsArchive />
    </main>
  );
}
