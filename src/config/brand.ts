/**
 * Central brand configuration.
 * Change `name`, copy, or launch details here to rebrand the entire site.
 */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://nearo-ashen.vercel.app";

export const BRAND = {
  name: "Nearo",
  tagline: "Discover what you need. Sell what you don't. All within your neighbourhood.",
  vision: "Make every unwanted purchase an opportunity for someone nearby.",
  campaignTitle: "Find It Within 5 KM",
  campaignLine:
    "Don't let your unwanted purchase sit in your wardrobe. Someone nearby might need it.",
  city: "Bengaluru",
  radiusKm: 5,
  domain: SITE_URL,
  email: "hello@nearo.in",
  twitterHandle: "@nearo_in",
  socials: [
    { label: "X (Twitter)", href: "https://x.com/nearo_in" },
    { label: "Instagram", href: "https://instagram.com/nearo.blr" },
    { label: "LinkedIn", href: "https://linkedin.com/company/nearo-in" },
  ],
  navLinks: [
    { label: "Categories", href: "#categories" },
    { label: "Nearby 5 km", href: "#nearby" },
    { label: "Safety", href: "#safety" },
    { label: "Smart Match", href: "#smart-match" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Roadmap", href: "#roadmap" },
  ],
  ctaLabel: "Join the waitlist",
} as const;
