import Link from "next/link";
import type { Metadata } from "next";

/** Custom 404 — kept out of the Google index. */
export const metadata: Metadata = {
  title: "Page not found | SnM Millwork Manufacturing",
  description:
    "The page you were looking for isn't here. Find SnM Millwork Manufacturing's services, projects and quote form instead.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main>
      <section className="s" style={{ paddingTop: 120, paddingBottom: 120 }}>
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 720 }}>
          <span className="meta" style={{ color: "var(--accent)" }}>
            Error 404
          </span>
          <h1 className="d1">This page isn&apos;t here.</h1>
          <p className="lede" style={{ color: "var(--ink-2)" }}>
            The link may be old or mistyped. Here is where to go instead.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link className="btn" href="/">
              Back to home
            </Link>
            <Link className="btn btn-line" href="/quote">
              Get a Quote
            </Link>
          </div>
          <nav aria-label="Popular pages" style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 24 }}>
            <Link className="tl" href="/commercial">
              Commercial
            </Link>
            <Link className="tl" href="/residential">
              Residential
            </Link>
            <Link className="tl" href="/services">
              Services
            </Link>
            <Link className="tl" href="/services/epoxy">
              Epoxy &amp; Resin
            </Link>
            <Link className="tl" href="/about">
              About
            </Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
