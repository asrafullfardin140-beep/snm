"use client";

import { useEffect } from "react";

export type LightboxItem = {
  src: string;
  alt: string;
  name: string;
  cat: string;
};

type Props = {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

/** Full-screen photo viewer with prev/next and Escape to close. */
export function Lightbox({ items, index, onClose, onPrev, onNext }: Props) {
  const item = items[index];
  const pad = (n: number) => String(n).padStart(2, "0");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Project photo viewer">
      <div className="lb-top">
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span className="meta" style={{ color: "var(--accent)" }}>
            {item.cat}
          </span>
          <span className="d4">{item.name}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <span className="count num">
            {pad(index + 1)} / {pad(items.length)}
          </span>
          <button type="button" className="arrow" aria-label="Close viewer" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>
      </div>
      <div className="lb-mid">
        <button type="button" className="arrow" aria-label="Previous photo" onClick={onPrev}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M11 3L5 9l6 6" />
          </svg>
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.src} alt={item.alt} />
        <button type="button" className="arrow" aria-label="Next photo" onClick={onNext}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M7 3l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
