"use client";

import { useEffect } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Port of scroll-fx.js: word/image reveals via IntersectionObserver,
 * plus scroll-scrubbed stacked story panels (.ss).
 */
export function useScrollFx(enabled = true) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!enabled || reduced) return;

    document.documentElement.setAttribute("data-fx", "1");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.setAttribute("data-in", "1");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0 },
    );

    const scan = () => {
      document
        .querySelectorAll("main h2.d2, main h2.d3, main .sw-img, main img.cover, main .cmp")
        .forEach((el) => {
          if (!(el as HTMLElement & { __fx?: number }).__fx) {
            (el as HTMLElement & { __fx?: number }).__fx = 1;
            io.observe(el);
          }
        });
    };

    const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
    let ticking = false;

    const slide = () => {
      ticking = false;
      const sec = document.querySelector("main .ss");
      if (!sec) return;
      const ps = [...sec.querySelectorAll(".ss-p")] as HTMLElement[];
      const r = sec.getBoundingClientRect();
      const p =
        clamp(-r.top / (r.height - window.innerHeight), 0, 1) * (ps.length - 1);
      ps.forEach((el, i) => {
        if (i) el.style.setProperty("--k", clamp(p - (i - 1), 0, 1).toFixed(3));
      });
    };

    const req = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(slide);
      }
    };

    scan();
    slide();
    const interval = window.setInterval(() => {
      scan();
      slide();
    }, 800);

    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);

    return () => {
      io.disconnect();
      window.clearInterval(interval);
      window.removeEventListener("scroll", req);
      window.removeEventListener("resize", req);
      document.documentElement.removeAttribute("data-fx");
    };
  }, [enabled, reduced]);
}
