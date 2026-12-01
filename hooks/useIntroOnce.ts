"use client";

import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

const KEY = "snmIntro";

/**
 * Shows the logo intro once per browser session.
 * Skipped entirely when the user prefers reduced motion.
 */
export function useIntroOnce() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reduced) return;
    try {
      if (sessionStorage.getItem(KEY) === "1") return;
      sessionStorage.setItem(KEY, "1");
    } catch {
      return;
    }
    setShow(true);
    const t = window.setTimeout(() => setShow(false), 3200);
    return () => window.clearTimeout(t);
  }, [reduced]);

  const skip = useCallback(() => setShow(false), []);

  return { show, skip };
}
