"use client";

import { useEffect, useState } from "react";
import type { Review } from "@/content/reviews";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  reviews: Review[];
  note?: string;
};

/** Auto-advancing review carousel with dots and arrows. */
export function ReviewsCarousel({
  reviews,
  note = "Words from clients who trusted us with their rooms.",
}: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const review = reviews[index];

  useEffect(() => {
    if (reduced || paused) return;
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, 7000);
    return () => window.clearInterval(t);
  }, [reduced, paused, reviews.length]);

  return (
    <section
      className="s bg-sand"
      aria-roledescription="carousel"
      aria-label="Client reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="w g" style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: 40, alignItems: "start" }}>
        <div style={{ gridColumn: "1 / span 4", display: "flex", flexDirection: "column", gap: 20 }}>
          <h2 className="d2">
            <span className="wd">
              <i style={{ ["--i" as string]: 1 }}>What</i>
            </span>{" "}
            <span className="wd">
              <i style={{ ["--i" as string]: 2 }}>clients</i>
            </span>{" "}
            <span className="sf">
              <span className="wd">
                <i style={{ ["--i" as string]: 3 }}>say</i>
              </span>
            </span>
          </h2>
          <p className="p" style={{ fontSize: 15 }}>
            {note}
          </p>
        </div>
        <figure
          className="fade-in"
          style={{ gridColumn: "6 / span 7", margin: 0, display: "flex", flexDirection: "column", gap: 24, minHeight: 300 }}
          aria-live="polite"
        >
          <div className="stars" role="img" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
              </svg>
            ))}
          </div>
          <blockquote className="d3" style={{ margin: 0, fontStyle: "italic", lineHeight: 1.3 }}>
            “{review.q}”
          </blockquote>
          <figcaption style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span className="d5">{review.name}</span>
            <span className="p" style={{ fontSize: 15 }}>
              {review.meta}
            </span>
          </figcaption>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, borderTop: "1px solid var(--line)", paddingTop: 20 }}>
            <div className="dots" role="group" aria-label="Choose a review">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === index ? "dot on" : "dot"}
                  aria-label={`Review ${i + 1}`}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                >
                  <span />
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                type="button"
                className="arrow"
                aria-label="Previous review"
                onClick={() => setIndex((i) => (i + reviews.length - 1) % reviews.length)}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M11 3L5 9l6 6" />
                </svg>
              </button>
              <button
                type="button"
                className="arrow"
                aria-label="Next review"
                onClick={() => setIndex((i) => (i + 1) % reviews.length)}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M7 3l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
