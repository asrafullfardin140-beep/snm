"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { mainNav, serviceNav, siteConfig } from "@/content/site";

type HeaderProps = {
  /** Transparent header over dark hero (home pages). */
  over?: boolean;
};

/** Site header with desktop nav, services dropdown, and mobile drawer. */
export function Header({ over = false }: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" || pathname === "/home-slider" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={over ? "hdr over" : "hdr"}>
      <div className="w hdr-in">
        <Link className="logo" href="/" aria-label={`${siteConfig.name}, home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={siteConfig.logo} alt={siteConfig.name} width={210} height={72} />
        </Link>

        <nav className="nav" aria-label="Main">
          {mainNav.map((item) =>
            "hasDropdown" in item && item.hasDropdown ? (
              <div className="dd" key={item.href}>
                <Link href={item.href} aria-haspopup="true" className={isCurrent(item.href) ? "cur" : undefined}>
                  {item.label}{" "}
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M2 3.5l3 3 3-3" />
                  </svg>
                </Link>
                <div className="menu">
                  {serviceNav.map((s) => (
                    <Link key={s.href} href={s.href} className={"highlight" in s && s.highlight ? "sig" : undefined}>
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={isCurrent(item.href) ? "cur" : undefined}
                aria-current={isCurrent(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ),
          )}
          <Link className="btn" href="/quote">
            Get a Quote
          </Link>
        </nav>

        <Link className="btn hdr-q" href="/quote">
          Get a Quote
        </Link>

        <button
          className="burger"
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M2 6h16M2 14h16" />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="mnav" aria-label="Mobile">
          {mainNav.map((item) =>
            "hasDropdown" in item && item.hasDropdown ? (
              <details className="mnav-dd" key={item.href}>
                <summary>
                  Services
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M3 6l5 5 5-5" />
                  </svg>
                </summary>
                <div className="mnav-sub">
                  <Link href="/services" onClick={() => setMenuOpen(false)}>
                    All services
                  </Link>
                  {serviceNav.map((s) => (
                    <Link key={s.href} href={s.href} onClick={() => setMenuOpen(false)}>
                      {s.label}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ),
          )}
          <Link className="btn" href="/quote" onClick={() => setMenuOpen(false)}>
            Get a Quote
          </Link>
        </nav>
      )}
    </header>
  );
}
