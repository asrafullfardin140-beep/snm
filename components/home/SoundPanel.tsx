"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Port of sound.js: optional soft glass tick as sections enter view.
 * Off by default; Web Audio only (no audio files).
 */
export function SoundPanel() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const onRef = useRef(false);

  useEffect(() => {
    onRef.current = on;
  }, [on]);

  const ac = () => {
    if (!ctxRef.current) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctxRef.current = new Ctx();
    }
    if (ctxRef.current.state === "suspended") ctxRef.current.resume();
    return ctxRef.current;
  };

  const playGlass = (force = false) => {
    if (!onRef.current && !force) return;
    try {
      const c = ac();
      const t = c.currentTime;
      const tone = (f0: number, dur: number, peak: number) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = "sine";
        o.frequency.value = f0;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(c.destination);
        o.start(t);
        o.stop(t + dur + 0.05);
      };
      tone(2400, 0.35, 0.12);
      tone(3600, 0.2, 0.05);
      tone(1200, 0.5, 0.05);
    } catch {
      /* ignore audio failures */
    }
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          const t = e.target as HTMLElement & { __snd?: number };
          if (e.isIntersecting && !t.__snd) {
            t.__snd = 1;
            playGlass();
          }
        });
      },
      { rootMargin: "0px 0px -35% 0px", threshold: 0 },
    );
    const scan = () => {
      document.querySelectorAll("main section").forEach((s, i) => {
        const el = s as HTMLElement & { __i?: number };
        if (i > 0 && el.__i == null) {
          el.__i = i;
          io.observe(el);
        }
      });
    };
    const id = window.setTimeout(() => {
      scan();
    }, 400);
    const interval = window.setInterval(scan, 1000);
    return () => {
      io.disconnect();
      window.clearTimeout(id);
      window.clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="snd-w" data-keep="">
      <div className="snd-p" hidden={!open}>
        <h4>Sound (demo)</h4>
        <p>A soft glass tick as each section arrives. Off by default.</p>
        <div className="snd-t">
          <button
            type="button"
            id="snd-on"
            className={on ? "on" : undefined}
            onClick={() => {
              const next = !on;
              setOn(next);
              if (next) playGlass(true);
            }}
          >
            Scroll sounds: {on ? "on" : "off"}
          </button>
        </div>
        <div className="snd-g">
          <button type="button" onClick={() => playGlass(true)}>
            Glass tick
          </button>
        </div>
      </div>
      <button
        className={on ? "snd-b on" : "snd-b"}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        Sounds
      </button>
    </div>
  );
}
