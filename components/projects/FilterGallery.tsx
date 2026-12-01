"use client";

import { useMemo, useState } from "react";
import { Lightbox } from "@/components/shared/Lightbox";

type Item = { c: string; cat: string; name: string; src: string; alt: string };
type Filter = { id: string; label: string };

/** Single-axis filter gallery used on Commercial and Residential pages. */
export function FilterGallery({
  filters,
  items,
  ariaLabel = "Filter gallery",
}: {
  filters: readonly Filter[];
  items: readonly Item[];
  ariaLabel?: string;
}) {
  const [filter, setFilter] = useState("all");
  const [lb, setLb] = useState(-1);

  const shown = useMemo(
    () => items.filter((p) => filter === "all" || p.c === filter),
    [items, filter],
  );

  const lbItems = shown.map((p) => ({
    src: p.src,
    alt: p.alt,
    name: p.name,
    cat: p.cat,
  }));

  return (
    <>
      <div className="pf" role="group" aria-label={ariaLabel}>
        <div className="pf-row">
          <div className="pf-list">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={filter === f.id ? "on" : undefined}
                aria-pressed={filter === f.id}
                onClick={() => {
                  setFilter(f.id);
                  setLb(-1);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="pg">
        {shown.map((p, i) => (
          <figure className="pg-item" key={`${p.name}-${p.src}`}>
            <button
              type="button"
              className="pg-btn"
              aria-label={`Open photo: ${p.name}`}
              onClick={() => setLb(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} loading="lazy" />
            </button>
            <figcaption>
              <span className="d5">{p.name}</span>
              <span className="meta">{p.cat}</span>
            </figcaption>
          </figure>
        ))}
      </div>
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
