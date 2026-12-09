"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import { BrandMark } from "./BrandMark";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 border-b backdrop-blur-md"
      style={{
        backgroundColor: "var(--bg-nav)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="container-nearo h-16 flex items-center justify-between gap-3">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.02em] shrink-0"
          style={{ color: "var(--text-primary)" }}
        >
          <BrandMark size={36} />
          <span className="font-display">{BRAND.name}</span>
          <span
            className="hidden sm:inline-block text-[12px] font-normal px-2 py-0.5 rounded-md border"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--steel)",
              color: "var(--text-secondary)",
            }}
          >
            {BRAND.city} pilot
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {BRAND.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-normal whitespace-nowrap transition-colors duration-150 hover:opacity-75"
              style={{ color: "var(--text-secondary)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#waitlist"
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-full text-[13px] font-medium transition-[background-color,transform] duration-150 active:scale-[0.98]"
            style={{
              backgroundColor: "var(--btn-primary-bg)",
              color: "var(--btn-primary-fg)",
            }}
          >
            {BRAND.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            className="lg:hidden w-10 h-10 rounded-full border inline-flex items-center justify-center cursor-pointer"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--steel)",
              color: "var(--text-primary)",
            }}
          >
            {mobileOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t px-4 py-4 space-y-1.5"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          {BRAND.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center min-h-[44px] px-2 rounded-lg text-[15px]"
              style={{ color: "var(--text-primary)" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#waitlist"
            onClick={() => setMobileOpen(false)}
            className="mt-2 w-full min-h-[44px] rounded-full text-[14px] font-medium inline-flex items-center justify-center"
            style={{
              backgroundColor: "var(--btn-primary-bg)",
              color: "var(--btn-primary-fg)",
            }}
          >
            {BRAND.ctaLabel}
          </a>
        </div>
      )}
    </header>
  );
}
