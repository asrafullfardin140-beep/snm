import Link from "next/link";
import { footerExplore, serviceNav, siteConfig } from "@/content/site";

/** Global footer with river SVG divider and explore / services / contact columns. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <svg
        className="river"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ background: "var(--bg)" }}
      >
        <path
          d="M0 80 C 220 30, 400 118, 640 70 S 980 18, 1190 64 S 1380 102, 1440 58 L1440 120 L0 120 Z"
          fill="#25262B"
        />
        <path
          d="M0 80 C 220 30, 400 118, 640 70 S 980 18, 1190 64 S 1380 102, 1440 58"
          fill="none"
          stroke="#0D999E"
          strokeWidth="4"
        />
      </svg>
      <div className="ftr">
        <div className="w ftr-g">
          <div className="ftr-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.logo}
              alt={siteConfig.name}
              width={200}
              height={66}
              style={{ width: 200, height: "auto" }}
            />
            <p className="ftr-tag">
              Custom millwork, epoxy resin and interior fit-outs.
              <br />
              {siteConfig.tagline}
            </p>
          </div>
          <nav aria-label="Footer">
            <h2 className="meta">Explore</h2>
            {footerExplore.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div>
            <h2 className="meta">Services</h2>
            {serviceNav.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
          <div>
            <h2 className="meta">Contact</h2>
            <Link href="/quote">Get a Quote</Link>
            <span className="ftr-note">{siteConfig.address}</span>
            <span className="ftr-note">{siteConfig.hours}</span>
          </div>
        </div>
        <div className="w ftr-b">
          <span>
            © {year} {siteConfig.name}
          </span>
          <span>Made once, for one room.</span>
        </div>
      </div>
    </footer>
  );
}
