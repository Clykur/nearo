import type { Metadata } from "next";
import localFont from "next/font/local";
import { BRAND } from "@/config/brand";
import "./globals.css";

const plusJakarta = localFont({
  src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
});

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
});

const anybodyWdth = localFont({
  src: "../../node_modules/@fontsource-variable/anybody/files/anybody-latin-standard-normal.woff2",
  weight: "100 900",
  variable: "--font-wdth",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: `${BRAND.name} — Hyperlocal Recommerce Marketplace in ${BRAND.city}`,
  description: `${BRAND.tagline} Buy, sell, and exchange unwanted, nearly-new products within ${BRAND.radiusKm} km in ${BRAND.city}.`,
  keywords: [
    "hyperlocal marketplace",
    "recommerce",
    "Bengaluru buy and sell",
    "neighbourhood marketplace",
    "local exchange",
    BRAND.name,
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BRAND.domain,
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.campaignTitle}`,
    description: `${BRAND.tagline} Pilot launching neighbourhood by neighbourhood in ${BRAND.city}.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — ${BRAND.campaignTitle}`,
    description: BRAND.tagline,
    creator: BRAND.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    url: BRAND.domain,
    email: BRAND.email,
    description: BRAND.tagline,
    areaServed: {
      "@type": "City",
      name: BRAND.city,
    },
    sameAs: BRAND.socials.map((s) => s.href),
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} ${anybodyWdth.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen antialiased selection:bg-[var(--accent-soft)] selection:text-[var(--accent-ink)]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
