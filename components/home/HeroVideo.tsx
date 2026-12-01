"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { rotWords, siteConfig } from "@/content/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Homepage variant A: looping background video hero with rotating phrases. */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [rot, setRot] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduced) {
      v.pause();
      setPlaying(false);
      return;
    }
    v.play().catch(() => {});
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setRot((r) => r + 1), 3200);
    return () => window.clearInterval(t);
  }, [reduced]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) v.pause();
    else v.play();
    setPlaying(!playing);
  };

  return (
    <section className="hero" aria-label="Introduction">
      <video
        ref={videoRef}
        poster="/media/hero-poster.webp"
        src="/media/hero.mp4"
        preload="auto"
        autoPlay
        muted
        playsInline
        loop
        aria-hidden="true"
      />
      <div className="hero-shade" />
      <div className="w hero-c">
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
      <button
        type="button"
        className="vid-btn"
        aria-label={playing ? "Pause background video" : "Play background video"}
        onClick={toggle}
      >
        {playing ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <rect x="2" y="1" width="3.5" height="12" />
            <rect x="8.5" y="1" width="3.5" height="12" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d="M3 1l10 6-10 6z" />
          </svg>
        )}
      </button>
    </section>
  );
}
