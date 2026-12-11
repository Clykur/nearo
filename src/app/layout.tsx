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
  title: `${BRAND.name} — Upcoming Hyperlocal Marketplace in ${BRAND.city}`,
  description: `${BRAND.tagline} Join the early-access waitlist to buy, sell, and exchange nearly new products within ${BRAND.radiusKm} km in ${BRAND.city}.`,
  alternates: {
    canonical: "/",
  },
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
    description: `${BRAND.tagline} Pre-launch waitlist open for ${BRAND.city} neighbourhoods.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — ${BRAND.campaignTitle}`,
    description: `${BRAND.tagline} Pre-launch waitlist open for ${BRAND.city}.`,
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

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND.name,
    url: BRAND.domain,
    description: `${BRAND.tagline} Launching neighbourhood by neighbourhood in ${BRAND.city}.`,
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-full focus:text-sm focus:font-medium focus:shadow-lg"
          style={{
            backgroundColor: "var(--btn-primary-bg)",
            color: "var(--btn-primary-fg)",
          }}
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
