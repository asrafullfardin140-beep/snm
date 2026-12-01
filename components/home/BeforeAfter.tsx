"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Interactive before/after compare with auto demo on first intersect. */
export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);
  const hinted = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = boxRef.current;
    if (!el || hinted.current || reduced || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting || hinted.current) return;
        hinted.current = true;
        io.disconnect();
        let stop = false;
        ["pointerdown", "keydown", "touchstart"].forEach((ev) =>
          el.addEventListener(ev, () => {
            stop = true;
          }, { once: true }),
        );
        const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
        const keys: [number, number][] = [
          [0, 50],
          [700, 68],
          [1500, 34],
          [2200, 50],
        ];
        const t0 = Date.now();
        const step = () => {
          if (stop) return;
          const t = Date.now() - t0;
          const i = keys.findIndex((k) => k[0] > t);
          if (i === -1) {
            setPos(50);
            return;
          }
          const [ta, pa] = keys[i - 1];
          const [tb, pb] = keys[i];
          setPos(Math.round((pa + (pb - pa) * ease((t - ta) / (tb - ta))) * 2) / 2);
          window.setTimeout(step, 16);
        };
        window.setTimeout(step, 350);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section className="s bg-ebony" aria-labelledby="c2c-h">
      <div className="w" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
        <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: 40, alignItems: "end" }}>
          <div style={{ gridColumn: "1 / span 7", display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="meta" style={{ color: "var(--accent)" }}>
              Recent project · Restaurant feature wall
            </span>
            <h2 id="c2c-h" className="d2">
              One wall, start to finish.
            </h2>
          </div>
          <p className="p" style={{ gridColumn: "8 / span 5" }}>
            A resin river feature wall for a restaurant dining room. Drawn, built in our shop and installed by our own crew.
          </p>
        </div>
        <div className="cmp" ref={boxRef} style={{ ["--pos" as string]: `${pos}%` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="cmp-after" src="/media/cmp-after.webp" alt="After: the finished resin river feature wall above the dining booths" loading="lazy" />
          <div className="cmp-before">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/cmp-before-v2.webp" alt="Before: the bare dining room wall as our crew starts the install" loading="lazy" />
          </div>
          <span className="cmp-tag cmp-l meta">Before</span>
          <span className="cmp-tag cmp-r meta">After</span>
          <span className="cmp-line" aria-hidden="true">
            <span className="cmp-knob">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M8 6l-5 5 5 5M14 6l5 5-5 5" />
              </svg>
            </span>
          </span>
          <input
            className="cmp-range"
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={pos}
            aria-label="Before and after: drag to compare"
            onChange={(e) => setPos(Number(e.target.value))}
          />
        </div>
        <div className="cmp-foot">
          <span>
            <span className="meta" style={{ color: "var(--ink-2)" }}>
              Before
            </span>{" "}
            The bare wall, install under way
          </span>
          <span className="p cmp-hint">Drag the line to compare</span>
          <span style={{ textAlign: "right" }}>
            <span className="meta" style={{ color: "var(--accent)" }}>
              After
            </span>{" "}
            The finished resin river wall
          </span>
        </div>
      </div>
    </section>
  );
}
