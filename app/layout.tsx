import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { siteConfig } from "@/content/site";
import { organizationJsonLd } from "@/lib/seo";
import "@/styles/globals.css";

/**
 * Root layout: Inter font, global CSS, SEO defaults, Organization JSON-LD,
 * and the shared SiteShell (header/footer/intro).
 */

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.shortName} | Custom Millwork, Cabinetry and Epoxy Resin`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  robots: { index: true, follow: true },
  icons: {
    icon: siteConfig.favicon,
    apple: siteConfig.appleIcon,
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: siteConfig.name,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = organizationJsonLd();

  return (
    <html lang="en" className={inter.variable}>
      <body style={{ margin: 0, background: "#FFFFFF", fontFamily: "Inter, system-ui, sans-serif" }}>
        {/* Structured data for Google rich results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
