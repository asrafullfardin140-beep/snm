"use client";

import { useMemo, useState } from "react";
import { Lightbox, type LightboxItem } from "@/components/shared/Lightbox";

export type GalleryShot = {
  c: string;
  cat: string;
  name: string;
  src: string;
  alt: string;
};

type Filter = { id: string; label: string };

/** Single-dimension filter gallery + lightbox used by Commercial and Residential. */
export function FilterGallery({
  filters,
  shots,
  ariaLabel = "Filter gallery",
}: {
  filters: readonly Filter[];
  shots: readonly GalleryShot[];
  ariaLabel?: string;
}) {
  const [filter, setFilter] = useState("all");
  const [lb, setLb] = useState(-1);

  const shown = useMemo(
    () => (filter === "all" ? [...shots] : shots.filter((s) => s.c === filter)),
    [filter, shots],
  );

  const items: LightboxItem[] = shown.map((s) => ({
    src: s.src,
    alt: s.alt,
    name: s.name,
    cat: s.cat,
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
          <figure className="pg-item" key={`${p.src}-${i}`}>
            <button type="button" className="pg-btn" aria-label={`Open photo: ${p.name}`} onClick={() => setLb(i)}>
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
          items={items}
          index={lb}
          onClose={() => setLb(-1)}
          onPrev={() => setLb((i) => (i + shown.length - 1) % shown.length)}
          onNext={() => setLb((i) => (i + 1) % shown.length)}
        />
      )}
    </>
  );
}
