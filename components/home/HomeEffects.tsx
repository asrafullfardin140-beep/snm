"use client";

import { useScrollFx } from "@/hooks/useScrollFx";

/** Enables homepage scroll reveals (word rise, curtain images, story scrub). */
export function HomeEffects() {
  useScrollFx(true);
  return null;
}
