import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { company, siteUrl } from "@/data/company";

const heading = localFont({
  src: [
    { path: "../fonts/BarlowCondensed-SemiBold.ttf", weight: "600" },
    { path: "../fonts/BarlowCondensed-Bold.ttf", weight: "700" },
    { path: "../fonts/BarlowCondensed-ExtraBold.ttf", weight: "800" },
  ],
  variable: "--font-heading",
  display: "swap",
});
const body = localFont({
  src: "../fonts/SourceSans3-Variable.ttf",
  variable: "--font-body",
  weight: "200 900",
  display: "swap",
});
const display = localFont({
  src: "../fonts/BodoniModa-Variable.ttf",
  variable: "--font-display",
  weight: "400 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Millennium Manufacturing Group | Metal Presswork, Machining & Assembly UK", template: "%s | Millennium Manufacturing Group" },
  description: "Millennium Manufacturing Group provides pressed metal components, machined parts, tube and wire forms, welded assemblies, and single-source manufacturing solutions from the West Midlands.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: company.name,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Millennium Manufacturing Group" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/source/mmg-logo.png", apple: "/images/source/mmg-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: siteUrl,
    logo: `${siteUrl}/images/source/mmg-logo.png`,
    email: company.email,
    telephone: "+44 121 553 7491",
    address: company.facilities.map((facility) => ({ "@type": "PostalAddress", streetAddress: facility.lines.slice(0, -2).join(", "), addressLocality: facility.lines.at(-2), postalCode: facility.lines.at(-1), addressCountry: "GB" })),
  };
  return (
    <html lang="en-GB" className={`${heading.variable} ${body.variable} ${display.variable}`}>
      <body>
        <a href="#main-content" className="fixed left-3 top-3 z-[100] -translate-y-24 bg-white px-4 py-3 font-bold text-mmg-charcoal focus:translate-y-0">Skip to main content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
