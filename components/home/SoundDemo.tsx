"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Optional workshop sound demo (off by default).
 * Soft glass tick when each homepage section enters the viewport.
 */
export function SoundDemo() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const onRef = useRef(false);

  useEffect(() => {
    onRef.current = on;
  }, [on]);

  useEffect(() => {
    const ac = () => {
      if (!ctxRef.current) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        ctxRef.current = new Ctx();
      }
      if (ctxRef.current.state === "suspended") ctxRef.current.resume();
      return ctxRef.current;
    };

    const glass = (c: AudioContext, t: number) => {
      const tone = (f: number, v: number, d: number) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = "sine";
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(v, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(c.destination);
        o.start(t);
        o.stop(t + d + 0.05);
      };
      tone(2400, 0.12, 0.35);
      tone(3600, 0.05, 0.2);
      tone(1200, 0.05, 0.5);
    };

    const play = (force = false) => {
      if (!onRef.current && !force) return;
      try {
        const c = ac();
        glass(c, c.currentTime);
      } catch {
        /* ignore autoplay / AudioContext errors */
      }
    };

    (window as unknown as { __snmPlayGlass?: (f?: boolean) => void }).__snmPlayGlass = play;

    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          const t = e.target as HTMLElement & { __snd?: number };
          if (e.isIntersecting && !t.__snd) {
            t.__snd = 1;
            play();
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
    scan();
    const id = window.setInterval(scan, 1000);

    return () => {
      io.disconnect();
      window.clearInterval(id);
      delete (window as unknown as { __snmPlayGlass?: unknown }).__snmPlayGlass;
    };
  }, []);

  const toggleOn = () => {
    const next = !on;
    setOn(next);
    if (next) (window as unknown as { __snmPlayGlass?: (f?: boolean) => void }).__snmPlayGlass?.(true);
  };

  return (
    <div className="snd-w" data-keep="">
      {!open ? null : (
        <div className="snd-p">
          <h4>Sound (demo)</h4>
          <p>A soft glass tick as each section arrives. Off by default.</p>
          <div className="snd-t">
            <button type="button" id="snd-on" className={on ? "on" : undefined} onClick={toggleOn}>
              Scroll sounds: {on ? "on" : "off"}
            </button>
          </div>
          <div className="snd-g">
            <button
              type="button"
              onClick={() => (window as unknown as { __snmPlayGlass?: (f?: boolean) => void }).__snmPlayGlass?.(true)}
            >
              Glass tick
            </button>
          </div>
        </div>
      )}
      <button
        className={`snd-b${on ? " on" : ""}`}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        Sounds
      </button>
    </div>
  );
}
