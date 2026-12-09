"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND } from "@/config/brand";
import { BrandMark } from "./BrandMark";

interface BrandLogoLinkProps {
  size?: number;
  gradientId: string;
  onNavigate?: () => void;
  className?: string;
  children?: React.ReactNode;
}

export function BrandLogoLink({
  size = 34,
  gradientId,
  onNavigate,
  className = "",
  children,
}: BrandLogoLinkProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const content = (
    <>
      <BrandMark size={size} gradientId={gradientId} />
      <span className="font-display">{BRAND.name}</span>
      {children}
    </>
  );

  if (isHome) {
    return (
      <a
        href="#hero"
        onClick={onNavigate}
        className={className}
        style={{ color: "var(--text-primary)" }}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href="/#hero"
      onClick={onNavigate}
      className={className}
      style={{ color: "var(--text-primary)" }}
    >
      {content}
    </Link>
  );
}
