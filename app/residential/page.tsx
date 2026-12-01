import Link from "next/link";
import { FilterGallery } from "@/components/projects/FilterGallery";
import { ReviewsCarousel } from "@/components/shared/ReviewsCarousel";
import { CtaBand } from "@/components/shared/CtaBand";
import { costGuide, residentialFilters, residentialGallery, residentialReviews } from "@/content/residential";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Custom Kitchens, Closets and Built-ins",
  description:
    "Kitchens, vanities, closets, built-ins and resin pieces designed with you, made in our shop and installed by the people who built them.",
  path: "/residential",
});

export default function ResidentialPage() {
  return (
    <main>
      <section className="s" style={{ paddingTop: 80 }}>
        <div className="w g" style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: 40, alignItems: "center" }}>
          <div style={{ gridColumn: "1 / span 6", display: "flex", flexDirection: "column", gap: 24 }}>
            <span className="meta" style={{ color: "var(--accent)" }}>
              Residential
            </span>
            <h1 className="d1">Made for the way you live at home.</h1>
            <p className="lede" style={{ color: "var(--ink-2)" }}>
              Kitchens, vanities, closets, built-ins and resin pieces — designed with you, made in our shop, installed by our crew.
            </p>
            <div className="stk" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link className="btn" href="/quote">
                Book a consultation
              </Link>
              <a className="btn btn-line" href="#gallery">
                See our homes
              </a>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="cover" src="/media/kit1.webp" alt="Kitchen with wood and black cabinetry" style={{ gridColumn: "7 / span 6", height: "auto" }} />
        </div>
      </section>

      <section className="s">
        <div className="w g" style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: 40 }}>
          <div style={{ gridColumn: "1 / span 8", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 24 }}>
            {[
              { href: "/projects", src: "/media/kit2.webp", t: "Kitchens" },
              { href: "/projects", src: "/media/van1.webp", t: "Vanities" },
              { href: "/projects", src: "/media/clo1.webp", t: "Closets" },
              { href: "/projects", src: "/media/tv2.webp", t: "Built-ins" },
              { href: "/services/epoxy", src: "/media/t1.webp", t: "Resin" },
            ].map((r) => (
              <Link key={r.t} href={r.href} style={{ textDecoration: "none", color: "inherit" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="cover" src={r.src} alt={r.t} style={{ height: "auto", marginBottom: 12 }} />
                <span className="d5">{r.t}</span>
              </Link>
            ))}
          </div>
          <aside style={{ gridColumn: "10 / span 3" }}>
            <h2 className="d4" style={{ marginBottom: 16 }}>
              Typical cost guide
            </h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {costGuide.map((c) => (
                <li key={c.label} style={{ display: "flex", justifyContent: "space-between", gap: 12, borderBottom: "1px solid var(--line)", paddingBottom: 10 }}>
                  <span className="meta">{c.label}</span>
                  <span className="p" style={{ fontSize: 14 }}>
                    {c.range}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section id="gallery" className="s bg-sand">
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <h2 className="d2">Homes we have finished</h2>
          <FilterGallery filters={residentialFilters} items={residentialGallery} ariaLabel="Filter residential projects" />
        </div>
      </section>

      <ReviewsCarousel reviews={residentialReviews} />
      <CtaBand title="Start with a conversation." body="Share photos of the room or a rough sketch. We will reply with next steps." />
    </main>
  );
}
