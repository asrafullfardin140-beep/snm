import Link from "next/link";
import { serviceNav } from "@/content/site";
import { CtaBand } from "@/components/shared/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "One partner from concept to completion: millwork and cabinetry, epoxy and resin, design and engineering, fabrication, installation, interior fit-out and trade coordination.",
  path: "/services",
});

const featured = [
  {
    href: "/services/millwork",
    title: "Millwork & Cabinetry",
    body: "Cabinets, panelling, counters and architectural woodwork.",
    src: "/media/kit1.webp",
  },
  {
    href: "/services/epoxy",
    title: "Epoxy & Resin",
    body: "River tables, bar tops and one-of-one feature pieces.",
    src: "/media/table-blue-v2.webp",
    sig: true,
  },
  {
    href: "/services/design",
    title: "Design & Engineering",
    body: "Concepts, 3D models and shop drawings you approve first.",
    src: "/media/cad1.webp",
  },
  {
    href: "/services/fit-out",
    title: "Interior Fit-Out",
    body: "Complete interiors with one site lead.",
    src: "/media/off2.webp",
  },
];

const delivery = [
  { href: "/services/fabrication", title: "Custom Fabrication", src: "/media/shop1.webp", body: "CNC, assembly and finishing under one roof." },
  { href: "/services/installation", title: "Installation", src: "/media/install-crew.webp", body: "Our crew fits what we build." },
  { href: "/services/trades", title: "Trade Coordination", src: "/media/library/ai-fitout-sanding.webp", body: "Electrical and plumbing through one lead." },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="s" style={{ paddingTop: 80 }}>
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 900 }}>
          <span className="meta" style={{ color: "var(--accent)" }}>
            Custom Millwork. Innovative Design. Complete Building Solutions.
          </span>
          <h1 className="d1">
            One partner, from concept to <span className="sf">completion.</span>
          </h1>
          <p className="lede" style={{ color: "var(--ink-2)" }}>
            Design, manufacturing, installation and trade coordination under one roof — so you are not chasing three shops for one room.
          </p>
        </div>
      </section>

      <section className="s" style={{ paddingTop: 0 }}>
        <div className="w g" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 28 }}>
          {featured.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="svc-card"
              style={{
                textDecoration: "none",
                color: "inherit",
                display: "flex",
                flexDirection: "column",
                gap: 16,
                background: s.sig ? "var(--deep-teal)" : undefined,
                padding: s.sig ? 20 : 0,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="cover" src={s.src} alt="" style={{ height: "auto" }} />
              <span className="d4">{s.title}</span>
              <span className="p">{s.body}</span>
              <span className="tl">View</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="s bg-sand">
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <h2 className="d2">How we deliver</h2>
          <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 28 }}>
            {delivery.map((s) => (
              <Link key={s.href} href={s.href} className="svc-card" style={{ textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", gap: 14 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="cover" src={s.src} alt="" style={{ height: "auto" }} />
                <span className="d5">{s.title}</span>
                <span className="p">{s.body}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="s">
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <h2 className="d2">All services</h2>
          <div style={{ borderBottom: "1px solid var(--line)" }}>
            {serviceNav.map((s) => (
              <Link className="row" href={s.href} key={s.href}>
                <span className="d4">{s.label}</span>
                <span className="p">From Concept to Completion.</span>
                <span className="tl hm">View</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
