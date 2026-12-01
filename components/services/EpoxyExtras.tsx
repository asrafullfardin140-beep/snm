"use client";

import { useState } from "react";
import { epoxyGallery, epoxyResins, epoxyWoods } from "@/content/services";
import { Lightbox } from "@/components/shared/Lightbox";

/** Epoxy page colour sampler + gallery with lightbox. */
export function EpoxyExtras() {
  const [wood, setWood] = useState<keyof typeof epoxyWoods>("walnut");
  const [resin, setResin] = useState<keyof typeof epoxyResins>("teal");
  const [lb, setLb] = useState(-1);
  const w = epoxyWoods[wood];
  const r = epoxyResins[resin];

  const items = epoxyGallery.map((g) => ({
    src: g.src,
    alt: g.alt,
    name: g.name,
    cat: g.cat,
  }));

  return (
    <>
      <section className="s bg-sand">
        <div className="w g" style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: 40, alignItems: "center" }}>
          <div style={{ gridColumn: "1 / span 5", display: "flex", flexDirection: "column", gap: 20 }}>
            <h2 className="d2">
              Pick a wood and a <span className="sf">resin.</span>
            </h2>
            <p className="p">A quick sampler so you can see how colours sit together. Final slabs are chosen in person or from photos.</p>
            <div className="q-group">
              <span className="meta q-label">Wood</span>
              <div className="q-chips">
                {(Object.keys(epoxyWoods) as (keyof typeof epoxyWoods)[]).map((k) => (
                  <button key={k} type="button" className={`q-chip${wood === k ? " on" : ""}`} onClick={() => setWood(k)}>
                    {epoxyWoods[k].label}
                  </button>
                ))}
              </div>
            </div>
            <div className="q-group">
              <span className="meta q-label">Resin</span>
              <div className="q-chips">
                {(Object.keys(epoxyResins) as (keyof typeof epoxyResins)[]).map((k) => (
                  <button key={k} type="button" className={`q-chip${resin === k ? " on" : ""}`} onClick={() => setResin(k)}>
                    {epoxyResins[k].label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div
            style={{
              gridColumn: "7 / span 6",
              height: 280,
              borderRadius: 4,
              background: `linear-gradient(105deg, ${w.hex} 0 42%, ${r.hex} 42% 58%, ${w.hex} 58% 100%)`,
              boxShadow: `inset 0 0 0 1px ${w.grain}`,
            }}
            aria-label={`${w.label} with ${r.label} resin river`}
          />
        </div>
      </section>

      <section className="s">
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <h2 className="d2">Recent resin pieces</h2>
          <div className="pg">
            {epoxyGallery.map((p, i) => (
              <figure className="pg-item" key={p.src}>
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
        </div>
      </section>

      {lb >= 0 && (
        <Lightbox
          items={items}
          index={lb}
          onClose={() => setLb(-1)}
          onPrev={() => setLb((i) => (i + items.length - 1) % items.length)}
          onNext={() => setLb((i) => (i + 1) % items.length)}
        />
      )}
    </>
  );
}
