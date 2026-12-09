import React from "react";
import Link from "next/link";
import { Globe, Mail, Share2 } from "lucide-react";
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
            <a
              href="#"
              className="inline-flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              <BrandMark size={32} />
              <span className="font-display">{BRAND.name}</span>
            </a>
            <p className="text-[13px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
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
                    <a href={link.href} className="hover:underline underline-offset-4">
                      {link.label}
                    </a>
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
                  <Link href="/privacy" className="hover:underline underline-offset-4">
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:underline underline-offset-4">
                    Terms of service
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="hover:underline underline-offset-4"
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
              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${BRAND.email}`}
                  aria-label={`Email ${BRAND.name}`}
                  className="w-9 h-9 rounded-lg border inline-flex items-center justify-center transition-colors duration-150"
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
                  aria-label={`${BRAND.name} on X`}
                  className="w-9 h-9 rounded-lg border inline-flex items-center justify-center transition-colors duration-150"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-hairline)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <Share2 size={16} strokeWidth={1.5} />
                </a>
                <a
                  href={BRAND.socials[2].href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${BRAND.name} on LinkedIn`}
                  className="w-9 h-9 rounded-lg border inline-flex items-center justify-center transition-colors duration-150"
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
            3D Parcel: Bespoke procedural 3-mesh geometry &amp; CanvasTexture (Three.js) ·{" "}
            {BRAND.city} {BRAND.radiusKm} KM Pilot
          </p>
        </div>
      </div>
    </footer>
  );
}
