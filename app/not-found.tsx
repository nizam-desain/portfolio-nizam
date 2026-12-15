import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="wrap arc outline-none">
      <p className="kick">Error 404</p>
      <h1>This page isn’t in the process map.</h1>
      <p className="mut lead">The address may have changed. The work and credentials are still a click away.</p>
      <p className="acts">
        <Link className="btn btn-p" href="/">
          Back to the homepage
        </Link>
        <Link className="tl" href="/work">
          All work
        </Link>
      </p>
    </main>
  );
}
