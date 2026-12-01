"use client";

import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { IntroSplash } from "./IntroSplash";
import { usePointerTilt } from "@/hooks/usePointerTilt";

/**
 * Client shell: intro splash, header (over on home heroes), page, footer.
 * Demo homepage switcher and sound panel are removed for production polish.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const over = pathname === "/" || pathname === "/home-slider";
  usePointerTilt(true);

  return (
    <div
      className="site-root"
      style={{
        background: "var(--bg)",
        color: "var(--ink)",
        fontFamily: "Inter, system-ui, sans-serif",
        position: "relative",
      }}
    >
      <IntroSplash />
      <Header over={over} />
      {children}
      <Footer />
    </div>
  );
}
