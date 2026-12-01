"use client";

import { useState } from "react";

/** Interactive FAQ accordion matching the HTML draft button pattern. */

export type FaqItem = { q: string; a: string };

export function FaqList({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="s">
      <div className="w g" style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: 40 }}>
        <h2 className="d2" style={{ gridColumn: "1 / span 4" }}>
          Questions people <span className="sf">ask</span>
        </h2>
        <div style={{ gridColumn: "6 / span 7", borderBottom: "1px solid var(--line)" }}>
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className="faq" key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{item.q}</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d={isOpen ? "M3 8h10" : "M3 8h10M8 3v10"} />
                  </svg>
                </button>
                {isOpen && <p className="p" style={{ paddingBottom: 26 }}>{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
