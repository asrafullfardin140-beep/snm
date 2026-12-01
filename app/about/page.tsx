import { pageMetadata } from "@/lib/seo";
import { CtaBand } from "@/components/shared/CtaBand";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "A workshop that designs, builds and installs its own work. Meet the team behind SnM Millwork Manufacturing.",
  path: "/about",
});

/** About — interim story without bracket placeholders. */
export default function AboutPage() {
  return (
    <main>
      <section className="s" style={{ paddingTop: 80 }}>
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 820 }}>
          <span className="meta" style={{ color: "var(--accent)" }}>
            About SnM
          </span>
          <h1 className="d1">
            A workshop that still signs its <span className="sf">work.</span>
          </h1>
          <p className="lede" style={{ color: "var(--ink-2)" }}>
            SnM Millwork Manufacturing designs, builds and installs custom millwork, cabinetry, epoxy resin pieces and
            interior fit-outs under one roof. One team owns the drawings, the shop floor and the install — so the finish
            you approve is the finish that lands on site.
          </p>
        </div>
      </section>

      <section className="s" style={{ paddingTop: 0 }}>
        <div className="w g" style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="cover"
            src="/media/install-crew.webp"
            alt="SnM install crew"
            style={{ gridColumn: "1 / span 7", height: "auto" }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="cover"
            src="/media/library/ai-fitout-sanding.webp"
            alt="Sanding in the shop"
            style={{ gridColumn: "8 / span 5", height: "auto" }}
          />
        </div>
      </section>

      <section className="s bg-sand">
        <div className="w g" style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: 40 }}>
          <blockquote className="d3" style={{ gridColumn: "1 / span 7", margin: 0, fontStyle: "italic" }}>
            “Every piece leaves with our name on it. That is why we measure twice, cut once, and install it ourselves.”
          </blockquote>
          <div style={{ gridColumn: "9 / span 4" }}>
            <span className="d5">The SnM shop</span>
            <p className="p">Craft first. Schedule second. Both matter.</p>
          </div>
        </div>
      </section>

      <section className="s">
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <h2 className="d2">
            How we work <span className="sf">together.</span>
          </h2>
          <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 32 }}>
            {[
              { t: "Warm", b: "Clear updates, respectful sites, and a team you can talk to." },
              { t: "Bold", b: "We take on shapes and finishes other shops turn down." },
              { t: "Refined", b: "Joints, hardware and finishes checked before anything leaves the shop." },
            ].map((v) => (
              <div key={v.t} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <h3 className="d4">{v.t}</h3>
                <p className="p">{v.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="s bg-ebony">
        <div className="w">
          <h2 className="d2" style={{ marginBottom: 40 }}>
            The shop
          </h2>
          <dl className="g" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 28 }}>
            {[
              ["Design to install", "Drawings, fabrication and fitting by one crew"],
              ["Materials", "Hardwoods, veneers, laminates and epoxy resin"],
              ["Visits", "Workshop tours by appointment"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="meta" style={{ color: "var(--accent)" }}>
                  {k}
                </dt>
                <dd className="d5" style={{ margin: "8px 0 0" }}>
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand
        title="Come see the shop."
        body="Book a visit or send a project. We are glad to walk you through the work in progress."
      />
    </main>
  );
}
