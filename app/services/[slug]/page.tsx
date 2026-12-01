import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, serviceSlugs } from "@/content/services";
import { FaqList } from "@/components/shared/FaqList";
import { CtaBand } from "@/components/shared/CtaBand";
import { EpoxyExtras } from "@/components/services/EpoxyExtras";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.description,
    path: `/services/${slug}`,
  });
}

/** Individual service detail page driven by content/services.ts. */
export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <main>
      <section className="s" style={{ paddingTop: 80 }}>
        <div
          className="w g"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
            gap: 40,
            alignItems: "center",
          }}
        >
          <div style={{ gridColumn: "1 / span 6", display: "flex", flexDirection: "column", gap: 22 }}>
            <span className="meta" style={{ color: "var(--accent)" }}>
              Services
            </span>
            <h1 className="d1">{service.hero}</h1>
            <p className="lede" style={{ color: "var(--ink-2)" }}>
              {service.lede}
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link className="btn" href="/quote">
                Get a Quote
              </Link>
              <Link className="btn btn-line" href="/services">
                All services
              </Link>
            </div>
          </div>
          {slug === "epoxy" ? (
            <div style={{ gridColumn: "7 / span 6" }}>
              <video
                src="/media/resin.mp4"
                poster="/media/table-blue-v2.webp"
                autoPlay
                muted
                loop
                playsInline
                style={{ width: "100%", height: "auto", display: "block", borderRadius: 2 }}
                aria-label="Resin pour process video"
              />
            </div>
          ) : (
            service.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="cover"
                src={service.image}
                alt=""
                style={{ gridColumn: "7 / span 6", width: "100%", height: "auto" }}
              />
            )
          )}
        </div>
      </section>

      {service.rows && (
        <section className="s bg-sand">
          <div className="w" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <h2 className="d2">What we build</h2>
            <div style={{ borderBottom: "1px solid var(--line)" }}>
              {service.rows.map((r) => (
                <div
                  className="row"
                  key={r.title}
                  style={{ gridTemplateColumns: "minmax(0, 5fr) minmax(0, 6fr)", pointerEvents: "none" }}
                >
                  <span className="d4">{r.title}</span>
                  <span className="p">{r.body}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {slug === "epoxy" && <EpoxyExtras />}

      <FaqList items={service.faqs} />
      <CtaBand />
    </main>
  );
}
