/**
 * Site-wide configuration for SnM Millwork Manufacturing.
 * Interim contact copy (no bracket placeholders) until real details are supplied.
 */

export const siteConfig = {
  name: "SnM Millwork Manufacturing Inc.",
  shortName: "SnM Millwork",
  tagline: "From Concept to Completion.",
  description:
    "SnM Millwork Manufacturing designs, builds and installs custom millwork, cabinetry, epoxy resin pieces and interior fit-outs for businesses and homes.",
  // Absolute origin used for canonical URLs, sitemap, and Open Graph.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.snmmillwork.com",
  /** Soft interim contact — point people to the quote form until real numbers land. */
  phone: "Prefer to talk? Send a quote and we will call you back.",
  phoneHref: "/quote",
  email: "Use the quote form — we reply by email.",
  emailHref: "/quote",
  address: "Workshop visits by appointment",
  hours: "Weekdays, by appointment",
  serviceArea: "commercial interiors and private homes",
  replyWindow: "a few business days",
  logo: "/media/snm-logo-v3.webp",
  favicon: "/media/favicon-64.png",
  appleIcon: "/media/favicon-180.png",
} as const;

/** Primary and footer navigation links (App Router paths). */
export type NavItem = {
  href: string;
  label: string;
  hasDropdown?: boolean;
};

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/about", label: "About" },
];

export const serviceNav = [
  { href: "/services/millwork", label: "Millwork & Cabinetry" },
  { href: "/services/epoxy", label: "Epoxy & Resin", highlight: true },
  { href: "/services/design", label: "Design & Engineering" },
  { href: "/services/fit-out", label: "Interior Fit-Out" },
  { href: "/services/fabrication", label: "Custom Fabrication" },
  { href: "/services/installation", label: "Installation" },
  { href: "/services/trades", label: "Trade Coordination" },
] as const;

export const footerExplore = [
  { href: "/projects", label: "Projects" },
  { href: "/commercial", label: "Commercial" },
  { href: "/residential", label: "Residential" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/quote", label: "Get a Quote" },
] as const;

/** Rotating hero phrases shared by both homepage variants. */
export const rotWords = [
  "Custom Millwork.",
  "Kitchens & Vanities.",
  "Epoxy River Tables.",
  "Reception Desks.",
  "Feature Walls.",
  "Interior Fit-Outs.",
] as const;
