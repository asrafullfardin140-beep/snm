import Link from "next/link";
import { homeServiceRows, scrollStory, selectedWork } from "@/content/home";
import { reviews } from "@/content/reviews";
import { ReviewsCarousel } from "@/components/shared/ReviewsCarousel";
import { CtaBand } from "@/components/shared/CtaBand";
import { BeforeAfter } from "./BeforeAfter";

/** Shared homepage body sections used by both video and slider heroes. */
export function HomeSections() {
  return (
    <>
      {/* Selected work teaser */}
      <section className="s">
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
          <div className="sw-head">
            <div>
              <span className="meta" style={{ color: "var(--accent)" }}>
                Selected work
              </span>
              <h2 className="d2">
                <span className="wd">
                  <i style={{ ["--i" as string]: 1 }}>Made</i>
                </span>{" "}
                <span className="wd">
                  <i style={{ ["--i" as string]: 2 }}>once,</i>
                </span>{" "}
                <span className="wd">
                  <i style={{ ["--i" as string]: 3 }}>for</i>
                </span>{" "}
                <span className="wd">
                  <i style={{ ["--i" as string]: 4 }}>one</i>
                </span>{" "}
                <span className="wd">
                  <i style={{ ["--i" as string]: 5 }}>room.</i>
                </span>
              </h2>
            </div>
            <Link className="tl" href="/projects">
              See all projects
            </Link>
          </div>
          <div className="sw-grid">
            {selectedWork.map((item) => (
              <Link key={item.src} className={"big" in item && item.big ? "sw-item big" : "sw-item"} href={item.href}>
                <span className="sw-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt={item.alt} loading="lazy" />
                </span>
                <span className="sw-cap">
                  <span className="d5">{item.title}</span>
                  <span className="meta">{item.meta}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll-scrubbed story panels */}
      <section className="ss" aria-label="How we work">
        <div className="ss-stk">
          {scrollStory.map((p) => (
            <article className="ss-p" key={p.step}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} loading="lazy" />
              <div className="ss-t">
                <span className="meta">{p.step}</span>
                <h2 className="d2">
                  {p.title.map((w, i) => (
                    <span className="wd" key={w}>
                      <i style={{ ["--i" as string]: i + 1 }}>{w}</i>
                      {i < p.title.length - 1 ? " " : ""}
                    </span>
                  ))}
                </h2>
                <p>{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Two audiences */}
      <section id="work" className="s" style={{ paddingTop: 0 }}>
        <div className="w g" style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: 40 }}>
          <Link
            href="/commercial"
            style={{ gridColumn: "1 / span 7", textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", gap: 22 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="cover r-32" src="/media/rec1.webp" alt="Office reception desk with a wood-slat feature wall" style={{ height: "auto" }} />
            <h2 className="d3">
              For builders and <span className="sf">designers</span>
            </h2>
            <p className="p">
              Shop drawings, tender pricing and installs that keep to your schedule, for offices, retail, hospitality, healthcare and institutions.
            </p>
            <span className="tl" style={{ alignSelf: "flex-start" }}>
              Commercial work
            </span>
          </Link>
          <Link
            href="/residential"
            style={{
              gridColumn: "8 / span 5",
              marginTop: 160,
              textDecoration: "none",
              color: "inherit",
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="cover r-45" src="/media/clo1.webp" alt="Walk-in dressing room with lit shelving" style={{ height: "auto" }} />
            <h2 className="d3">
              For <span className="sf">homeowners</span>
            </h2>
            <p className="p">Kitchens, vanities, closets and built-ins, measured and made for your home.</p>
            <span className="tl" style={{ alignSelf: "flex-start" }}>
              Residential work
            </span>
          </Link>
        </div>
      </section>

      <BeforeAfter />

      {/* Services rows */}
      <section className="s">
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          <h2 className="d2" style={{ maxWidth: 760 }}>
            Everything from the first sketch to the last <span className="sf">hinge.</span>
          </h2>
          <div style={{ borderBottom: "1px solid var(--line)" }}>
            {homeServiceRows.map((row) => (
              <Link className="row" href={row.href} key={row.href}>
                <span className="d4">{row.title}</span>
                <span className="p">{row.body}</span>
                <span className="tl hm">View</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ReviewsCarousel reviews={reviews} />
      <CtaBand />
    </>
  );
}
