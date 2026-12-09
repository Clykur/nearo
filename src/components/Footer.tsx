import React from "react";
import Link from "next/link";
import { Globe, Instagram, Mail, Share2 } from "lucide-react";
import { BRAND } from "@/config/brand";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative z-[5] py-10 sm:py-14"
      style={{ backgroundColor: "var(--bg-page)" }}
    >
      <div className="container-nearo space-y-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="space-y-3 max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              <BrandMark size={32} />
              <span className="font-display">{BRAND.name}</span>
            </Link>
            <p className="text-[13.5px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
              {BRAND.tagline} Launching neighbourhood by neighbourhood in {BRAND.city}.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-[13px]">
            <div className="space-y-2.5">
              <h3 className="font-medium" style={{ color: "var(--text-primary)" }}>
                Product
              </h3>
              <ul className="space-y-2" style={{ color: "var(--text-secondary)" }}>
                {BRAND.navLinks.map((link) => (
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

            <div className="space-y-2.5">
              <h3 className="font-medium" style={{ color: "var(--text-primary)" }}>
                Legal
              </h3>
              <ul className="space-y-2" style={{ color: "var(--text-secondary)" }}>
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
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 col-span-2 sm:col-span-1">
              <h3 className="font-medium" style={{ color: "var(--text-primary)" }}>
                Connect
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${BRAND.email}`}
                  aria-label={`Email ${BRAND.name}`}
                  title={`Email ${BRAND.email}`}
                  className="w-10 h-10 rounded-lg border inline-flex items-center justify-center transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-hairline)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <Mail size={16} strokeWidth={1.5} />
                </a>
                <a
                  href={BRAND.socials[0].href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${BRAND.name} on ${BRAND.socials[0].label}`}
                  title={BRAND.socials[0].label}
                  className="w-10 h-10 rounded-lg border inline-flex items-center justify-center transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-hairline)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <Share2 size={16} strokeWidth={1.5} />
                </a>
                <a
                  href={BRAND.socials[1].href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${BRAND.name} on ${BRAND.socials[1].label}`}
                  title={BRAND.socials[1].label}
                  className="w-10 h-10 rounded-lg border inline-flex items-center justify-center transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-hairline)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <Instagram size={16} strokeWidth={1.5} />
                </a>
                <a
                  href={BRAND.socials[2].href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${BRAND.name} on ${BRAND.socials[2].label}`}
                  title={BRAND.socials[2].label}
                  className="w-10 h-10 rounded-lg border inline-flex items-center justify-center transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-hairline)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <Globe size={16} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          className="pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px]"
          style={{ borderColor: "var(--border-hairline)", color: "var(--text-muted)" }}
        >
          <p>
            © {year} {BRAND.name}. Meet in public places. Inspect before you pay.
          </p>
          <p>
            {BRAND.city} {BRAND.radiusKm} km Pilot · Neighbourhood-by-neighbourhood rollout
          </p>
        </div>
      </div>
    </footer>
  );
}
