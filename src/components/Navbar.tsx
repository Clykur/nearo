"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import { BrandMark } from "./BrandMark";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  const isHome = pathname === "/";
  const resolveHref = (hash: string) => (isHome ? hash : `/${hash}`);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 inset-x-0 z-50 border-b backdrop-blur-md"
      style={{
        backgroundColor: "var(--bg-nav)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="container-nearo h-16 flex items-center justify-between gap-3">
        <Link
          href={isHome ? "#" : "/"}
          className="inline-flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.02em] shrink-0"
          style={{ color: "var(--text-primary)" }}
        >
          <BrandMark size={34} />
          <span className="font-display">{BRAND.name}</span>
          <span
            className="hidden sm:inline-block text-[12px] font-normal px-2 py-0.5 rounded-md border"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              color: "var(--text-secondary)",
            }}
          >
            {BRAND.city} pilot
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {BRAND.navLinks.map((link) => (
            <Link
              key={link.href}
              href={resolveHref(link.href)}
              className="text-[13.5px] font-normal whitespace-nowrap text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={resolveHref("#waitlist")}
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-full text-[13px] font-medium transition-[background-color,transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
            style={{
              backgroundColor: "var(--btn-primary-bg)",
              color: "var(--btn-primary-fg)",
            }}
          >
            {BRAND.ctaLabel}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden w-10 h-10 rounded-full border inline-flex items-center justify-center cursor-pointer transition-colors hover:opacity-85 active:scale-95"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              color: "var(--text-primary)",
            }}
          >
            {mobileOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t px-4 py-4 space-y-1 shadow-lg"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          {BRAND.navLinks.map((link) => (
            <Link
              key={link.href}
              href={resolveHref(link.href)}
              onClick={() => setMobileOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl text-[15px] font-medium transition-colors hover:bg-[var(--bg-page)]"
              style={{ color: "var(--text-primary)" }}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              href={resolveHref("#waitlist")}
              onClick={() => setMobileOpen(false)}
              className="w-full min-h-[44px] rounded-full text-[14px] font-medium inline-flex items-center justify-center transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--btn-primary-bg)",
                color: "var(--btn-primary-fg)",
              }}
            >
              {BRAND.ctaLabel}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
