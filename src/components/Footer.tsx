import React from "react";
import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MapPin } from "lucide-react";
import { BRAND } from "@/config/brand";
import { BrandLogoLink } from "./BrandLogoLink";

function XBrandIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInBrandIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative z-[5] border-t py-12 sm:py-16"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="container-nearo space-y-10">
        <h2 className="sr-only">Footer navigation and contact</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Pilot Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <BrandLogoLink
                size={34}
                gradientId="footer"
                className="inline-flex items-center gap-2.5 text-[18px] font-semibold tracking-[-0.02em]"
              />
              <span
                className="inline-flex items-center gap-1 text-[11px] font-mono-num px-2.5 py-0.5 rounded-full border"
                style={{
                  backgroundColor: "var(--bg-page)",
                  borderColor: "var(--border-hairline)",
                  color: "var(--text-secondary)",
                }}
              >
                <MapPin size={11} strokeWidth={1.75} style={{ color: "var(--accent-ink)" }} />
                {BRAND.radiusKm} km hyperlocal
              </span>
            </div>

            <p
              className="text-[14px] leading-[1.6] max-w-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              {BRAND.tagline}
            </p>

            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 text-[13px] font-medium px-3.5 py-2 rounded-xl border transition-colors duration-150 hover:border-[var(--accent)]"
              style={{
                backgroundColor: "var(--bg-page)",
                borderColor: "var(--border-hairline)",
                color: "var(--text-primary)",
              }}
            >
              <Mail size={15} strokeWidth={1.5} style={{ color: "var(--accent-ink)" }} />
              <span>{BRAND.email}</span>
            </a>
          </div>

          {/* Structured Links */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-[13.5px]">
            <div className="space-y-3">
              <h3
                className="font-mono-num text-[11px] uppercase tracking-wider font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                Explore
              </h3>
              <ul className="space-y-2.5" style={{ color: "var(--text-secondary)" }}>
                {BRAND.navLinks.slice(0, 5).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={`/${link.href}`}
                      className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3
                className="font-mono-num text-[11px] uppercase tracking-wider font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                Company &amp; Legal
              </h3>
              <ul className="space-y-2.5" style={{ color: "var(--text-secondary)" }}>
                <li>
                  <Link
                    href="/#roadmap"
                    className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
                  >
                    Roadmap
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#faq"
                    className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#waitlist"
                    className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
                  >
                    Join waitlist
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
                  >
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
                  >
                    Terms of service
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h3
                className="font-mono-num text-[11px] uppercase tracking-wider font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                Connect
              </h3>
              <ul className="space-y-2" style={{ color: "var(--text-secondary)" }}>
                <li>
                  <a
                    href={BRAND.socials[0].href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 min-h-[36px] hover:text-[var(--text-primary)] transition-colors group"
                  >
                    <span
                      className="w-8 h-8 rounded-lg border inline-flex items-center justify-center transition-colors group-hover:border-[var(--accent)]"
                      style={{
                        backgroundColor: "var(--bg-page)",
                        borderColor: "var(--border-hairline)",
                      }}
                    >
                      <XBrandIcon />
                    </span>
                    <span>X (Twitter)</span>
                    <ArrowUpRight size={13} className="opacity-50 group-hover:opacity-100" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.socials[1].href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 min-h-[36px] hover:text-[var(--text-primary)] transition-colors group"
                  >
                    <span
                      className="w-8 h-8 rounded-lg border inline-flex items-center justify-center transition-colors group-hover:border-[var(--accent)]"
                      style={{
                        backgroundColor: "var(--bg-page)",
                        borderColor: "var(--border-hairline)",
                      }}
                    >
                      <Instagram size={15} strokeWidth={1.6} />
                    </span>
                    <span>Instagram</span>
                    <ArrowUpRight size={13} className="opacity-50 group-hover:opacity-100" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.socials[2].href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 min-h-[36px] hover:text-[var(--text-primary)] transition-colors group"
                  >
                    <span
                      className="w-8 h-8 rounded-lg border inline-flex items-center justify-center transition-colors group-hover:border-[var(--accent)]"
                      style={{
                        backgroundColor: "var(--bg-page)",
                        borderColor: "var(--border-hairline)",
                      }}
                    >
                      <LinkedInBrandIcon />
                    </span>
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} className="opacity-50 group-hover:opacity-100" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className="pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px]"
          style={{ borderColor: "var(--border-hairline)", color: "var(--text-muted)" }}
        >
          <p>
            © {year} {BRAND.name}. Meet in public places. Inspect before you pay.
          </p>
          <p>
            {BRAND.name} · {BRAND.radiusKm} km Hyperlocal Marketplace
          </p>
        </div>
      </div>
    </footer>
  );
}
