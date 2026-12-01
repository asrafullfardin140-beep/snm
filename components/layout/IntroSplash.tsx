"use client";

import { useIntroOnce } from "@/hooks/useIntroOnce";
import { siteConfig } from "@/content/site";

/** Full-screen logo reveal shown once per session (matches HTML draft). */
export function IntroSplash() {
  const { show, skip } = useIntroOnce();
  if (!show) return null;

  return (
    <div className="intro" aria-hidden="true" onClick={skip}>
      <div className="intro-stage">
        <div className="intro-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={siteConfig.logo} alt="" />
          <span
            className="intro-shine"
            style={{
              WebkitMaskImage: `url(${siteConfig.logo})`,
              maskImage: `url(${siteConfig.logo})`,
            }}
          />
          <span className="intro-edge" />
        </div>
        <span className="intro-tag meta">{siteConfig.tagline}</span>
      </div>
    </div>
  );
}
