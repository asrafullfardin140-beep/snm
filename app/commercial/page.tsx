import Link from "next/link";
import { FilterGallery } from "@/components/projects/FilterGallery";
import { ReviewsCarousel } from "@/components/shared/ReviewsCarousel";
import { CtaBand } from "@/components/shared/CtaBand";
import { commercialFilters, commercialGallery, commercialLogos, commercialReviews } from "@/content/commercial";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Commercial Millwork and Fit-Outs",
  description:
    "Reception desks, retail fixtures, feature walls and full interior fit-outs for contractors, designers and businesses, built in our own shop and installed by our own crew.",
  path: "/commercial",
});

export default function CommercialPage() {
  const logos = [...commercialLogos, ...commercialLogos];

  return (
    <main>
      <section className="s" style={{ paddingTop: 80 }}>
        <div className="w g" style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: 40, alignItems: "center" }}>
          <div style={{ gridColumn: "1 / span 6", display: "flex", flexDirection: "column", gap: 24 }}>
            <span className="meta" style={{ color: "var(--accent)" }}>
              Commercial
            </span>
            <h1 className="d1">Commercial millwork that arrives on schedule and installs clean.</h1>
            <p className="lede" style={{ color: "var(--ink-2)" }}>
              Reception desks, retail fixtures, feature walls and full fit-outs for contractors, designers and businesses.
            </p>
            <div className="stk" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link className="btn" href="/quote">
                Request a tender quote
              </Link>
              <a className="btn btn-line" href="#gallery">
                See commercial work
              </a>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="cover"
            src="/media/wall-day.webp"
            alt="Live-edge wood feature wall with a resin river"
            style={{ gridColumn: "7 / span 6", height: "auto" }}
          />
        </div>
      </section>

      {/* Logo marquee placeholders */}
      <section className="s-sm" aria-label="Clients">
        <div className="marquee" aria-hidden="true">
          <div className="mq-track">
            {logos.map((name, i) => (
              <span key={`${name}-${i}`} className="meta">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="s">
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <h2 className="d2">
            What contractors <span className="sf">get.</span>
          </h2>
          <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 32 }}>
            {[
              ["Tender-ready pricing", "Clear line items from your drawings, so bids stay comparable."],
              ["Shop drawings in house", "We engineer the details and send drawings for approval."],
              ["One crew", "The people who built it install it, on your schedule."],
            ].map(([t, b]) => (
              <div key={t}>
                <h3 className="d4">{t}</h3>
                <p className="p">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="s bg-sand">
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <h2 className="d2">Selected commercial work</h2>
          <FilterGallery filters={commercialFilters} items={commercialGallery} ariaLabel="Filter commercial projects" />
        </div>
      </section>

      <ReviewsCarousel reviews={commercialReviews} />
      <CtaBand title="Send us your drawings." body="Upload a set with your tender date. We reply with questions and pricing." />
    </main>
  );
}
