"use client";

import { useMemo, useState } from "react";
import {
  industries,
  matchProject,
  projectTags,
  projects,
  services,
} from "@/content/projects";
import { Lightbox } from "@/components/shared/Lightbox";
import Link from "next/link";

/** Dual-filter project gallery with lightbox (industry × service). */
export function ProjectsGallery() {
  const [ind, setInd] = useState("all");
  const [svc, setSvc] = useState("all");
  const [lb, setLb] = useState(-1);

  const shown = useMemo(
    () => projects.filter((p) => matchProject(p, ind, svc)),
    [ind, svc],
  );

  const chips = (
    list: [string, string][],
    key: "ind" | "svc",
    current: string,
    set: (id: string) => void,
  ) => {
    const opts: [string, string][] = [["all", "All"], ...list.filter(([id]) =>
      projects.some((p) => (key === "ind" ? p.ind === id : p.svc.includes(id))),
    )];
    return opts.map(([id, label]) => {
      const on = current === id;
      const count = projects.filter((p) =>
        key === "ind" ? matchProject(p, id, svc) : matchProject(p, ind, id),
      ).length;
      return (
        <button
          key={id}
          type="button"
          className={`${on ? "on" : ""}${count === 0 ? " off" : ""}`}
          aria-pressed={on}
          onClick={() => {
            set(id);
            setLb(-1);
          }}
        >
          {label}
        </button>
      );
    });
  };

  const lbItems = shown.map((p) => ({
    src: p.src,
    alt: p.alt,
    name: p.n,
    cat: projectTags(p),
  }));

  return (
    <>
      <section style={{ paddingBottom: 120 }}>
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <div className="pf" role="group" aria-label="Filter projects">
            <div className="pf-row">
              <span className="meta pf-l">Industry</span>
              <div className="pf-list">{chips(industries, "ind", ind, setInd)}</div>
            </div>
            <div className="pf-row">
              <span className="meta pf-l">Service</span>
              <div className="pf-list">{chips(services, "svc", svc, setSvc)}</div>
            </div>
          </div>
          <p className="p" aria-live="polite" style={{ fontSize: 14 }}>
            {shown.length} {shown.length === 1 ? "project" : "projects"}
          </p>
          {shown.length === 0 && (
            <p className="lede" style={{ color: "var(--ink-2)" }}>
              Nothing matches both filters yet. Try another combination.
            </p>
          )}
          <div className="pg">
            {shown.map((p, i) => (
              <figure className="pg-item" key={`${p.n}-${p.src}`}>
                <button
                  type="button"
                  className="pg-btn"
                  aria-label={`Open photo: ${p.n}`}
                  onClick={() => setLb(i)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} loading="lazy" />
                </button>
                <figcaption>
                  <span className="d5">{p.n}</span>
                  <span className="meta">{projectTags(p)}</span>
                  {p.sample && <span className="pg-s">Sample photo</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="s bg-sand">
        <div className="w stk" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 640 }}>
            <h2 className="d2">
              Have a room in <span className="sf">mind?</span>
            </h2>
            <p className="p">Tell us about the space. We&rsquo;ll reply with questions and a budget range.</p>
          </div>
          <Link className="btn pulse" href="/quote">
            Get a Quote
          </Link>
        </div>
      </section>

      {lb >= 0 && (
        <Lightbox
          items={lbItems}
          index={lb}
          onClose={() => setLb(-1)}
          onPrev={() => setLb((i) => (i + shown.length - 1) % shown.length)}
          onNext={() => setLb((i) => (i + 1) % shown.length)}
        />
      )}
    </>
  );
}
