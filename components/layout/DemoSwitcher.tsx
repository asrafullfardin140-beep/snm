"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Demo-only A/B switcher between video and slider homepage variants.
 * Hidden on non-home routes by CSS on small screens; always available on homes.
 */
export function DemoSwitcher() {
  const pathname = usePathname();
  const isVideo = pathname === "/";
  const isSlider = pathname === "/home-slider";
  if (!isVideo && !isSlider) return null;

  return (
    <nav className="demo-switch" aria-label="Homepage version">
      <span>Homepage:</span>
      <Link href="/" className={isVideo ? "on" : undefined} aria-current={isVideo ? "page" : undefined}>
        A · Video
      </Link>
      <Link
        href="/home-slider"
        className={isSlider ? "on" : undefined}
        aria-current={isSlider ? "page" : undefined}
      >
        B · Slider
      </Link>
    </nav>
  );
}
