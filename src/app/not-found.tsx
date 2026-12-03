import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="container not-found">
      <p className="eyebrow">404 / A SMALL DETOUR</p>
      <h1>
        This page
        <br />
        <em>isn’t here.</em>
      </h1>
      <p>There’s still plenty to explore.</p>
      <Link className="button button-light" href="/work">
        Explore the work
      </Link>
    </main>
  );
}
