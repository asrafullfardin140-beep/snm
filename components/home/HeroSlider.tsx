"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { homeSliderSlides } from "@/content/home";
import { rotWords, siteConfig } from "@/content/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Homepage variant B: fade-based image hero (matches .hero-slider CSS). */
export function HeroSlider() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [rot, setRot] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const reduced = useReducedMotion();
  const n = homeSliderSlides.length;
  const pad = (x: number) => String(x).padStart(2, "0");

  const prev = useCallback(() => setSlide((s) => (s + n - 1) % n), [n]);
  const next = useCallback(() => setSlide((s) => (s + 1) % n), [n]);

  useEffect(() => {
    if (reduced || paused) return;
    const t = window.setInterval(next, 4500);
    return () => window.clearInterval(t);
  }, [reduced, paused, next]);

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setRot((r) => r + 1), 3200);
    return () => window.clearInterval(t);
  }, [reduced]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    startX.current = e.clientX;
    setPaused(true);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - startX.current;
    setDragging(false);
    if (dx > 60) prev();
    else if (dx < -60) next();
    setPaused(false);
  };

  return (
    <section
      className={dragging ? "slider hero-slider dragging" : "slider hero-slider"}
      aria-roledescription="carousel"
      aria-label="Featured projects"
      tabIndex={0}
      onKeyDown={onKey}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div className="track">
        {homeSliderSlides.map((s, i) => (
          <figure
            key={s.src}
            className={i === slide ? `slide on ${s.kb}` : "slide"}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
            style={{ margin: 0 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} draggable={false} />
            <figcaption className="slide-tag">
              <span className="meta" style={{ color: "var(--accent)" }}>
                {s.kind}
              </span>
              <span className="d5">{s.name}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="hero-shade" />
      <div className="hs-c">
        <div className="w">
          <h1 className="d1 rot-h" style={{ maxWidth: 980 }}>
            <span className="sr-only">
              We design, build and install custom millwork, kitchens and vanities, epoxy river tables, reception desks, feature walls and interior fit-outs.
            </span>
            <span aria-hidden="true">
              We design, build &amp; install
              <span className="rot">
                {rotWords.map((w, i) => {
                  const c = rot % rotWords.length;
                  const p = (c + rotWords.length - 1) % rotWords.length;
                  const cls = i === c ? "on" : i === p && rot ? "out" : "";
                  return (
                    <span key={w} className={cls}>
                      {w}
                    </span>
                  );
                })}
              </span>
            </span>
          </h1>
          <div className="hero-actions stk">
            <p className="lede hero-lede">
              Designed, built in our own shop and installed by one team — for {siteConfig.serviceArea}.
            </p>
            <div className="hero-ctas">
              <Link className="btn" href="/quote">
                Get a Quote
              </Link>
              <a className="btn btn-line" href="#work">
                See our work
              </a>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="arrow edge l" aria-label="Previous slide" onClick={prev}>
        <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M11 3L5 9l6 6" />
        </svg>
      </button>
      <button type="button" className="arrow edge r" aria-label="Next slide" onClick={next}>
        <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M7 3l6 6-6 6" />
        </svg>
      </button>
      <div className="sl-foot">
        <div className="dots" role="group" aria-label="Choose a slide">
          {homeSliderSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === slide ? "dot on" : "dot"}
              aria-label={`Slide ${i + 1}`}
              aria-pressed={i === slide}
              onClick={() => setSlide(i)}
            >
              <span />
            </button>
          ))}
        </div>
        <span className="count num" aria-live="polite">
          {pad(slide + 1)} / {pad(n)}
        </span>
      </div>
    </section>
  );
}
