import React from "react";
import type { SampleListing } from "@/config/data";

/**
 * Custom architectural line+surface SVG illustrations for sample products.
 * No stock photography; uses the active theme palette tokens.
 */
export function ProductArtwork({
  type,
  className = "w-14 h-14",
}: {
  type: SampleListing["iconType"];
  className?: string;
}) {
  switch (type) {
    case "sneakers":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="68"
            height="68"
            rx="12"
            fill="var(--bg-raised)"
            stroke="var(--border-hairline)"
          />
          <path
            d="M17 48c0-3 2-8 6-11l8-6 6 5c4 3 9 4 15 4h7c3 0 5 2 5 5v4H17v-1Z"
            fill="var(--bg-surface)"
            stroke="var(--text-primary)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M17 49h47v4c0 2-1.5 3-3.5 3H20.5c-2 0-3.5-1-3.5-3v-4Z"
            fill="var(--accent-soft)"
            stroke="var(--accent-ink)"
            strokeWidth="1.4"
          />
          <path d="M32 34l4-4M36 37l4-4" stroke="var(--accent-ink)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="68"
            height="68"
            rx="12"
            fill="var(--bg-raised)"
            stroke="var(--border-hairline)"
          />
          <rect
            x="26"
            y="14"
            width="28"
            height="52"
            rx="6"
            fill="var(--bg-surface)"
            stroke="var(--text-primary)"
            strokeWidth="1.6"
          />
          <rect x="35" y="18" width="10" height="2.5" rx="1.25" fill="var(--text-muted)" />
          <rect x="30" y="25" width="20" height="12" rx="3" fill="var(--accent-soft)" stroke="var(--accent-ink)" strokeWidth="1.2" />
          <path d="M31 44h18M31 49h12" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "keyboard":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="68"
            height="68"
            rx="12"
            fill="var(--bg-raised)"
            stroke="var(--border-hairline)"
          />
          <rect
            x="14"
            y="26"
            width="52"
            height="28"
            rx="5"
            fill="var(--bg-surface)"
            stroke="var(--text-primary)"
            strokeWidth="1.6"
          />
          <rect x="19" y="31" width="6" height="5" rx="1" fill="var(--accent-soft)" stroke="var(--accent-ink)" strokeWidth="1" />
          <rect x="28" y="31" width="6" height="5" rx="1" fill="var(--bg-raised)" />
          <rect x="37" y="31" width="6" height="5" rx="1" fill="var(--bg-raised)" />
          <rect x="46" y="31" width="6" height="5" rx="1" fill="var(--bg-raised)" />
          <rect x="55" y="31" width="6" height="5" rx="1" fill="var(--bg-raised)" />
          <rect x="19" y="39" width="8" height="5" rx="1" fill="var(--bg-raised)" />
          <rect x="30" y="39" width="20" height="5" rx="1" fill="var(--bg-raised)" />
          <rect x="53" y="39" width="8" height="5" rx="1" fill="var(--amber-soft)" stroke="var(--amber)" strokeWidth="1" />
        </svg>
      );
    case "kettle":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="68"
            height="68"
            rx="12"
            fill="var(--bg-raised)"
            stroke="var(--border-hairline)"
          />
          <path
            d="M27 31h20l3 23H24l3-23Z"
            fill="var(--bg-surface)"
            stroke="var(--text-primary)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M29 31c0-3 3.5-5 8-5s8 2 8 5" stroke="var(--text-primary)" strokeWidth="1.5" />
          <path d="M25 46c-5-2-7-8-8-16" stroke="var(--accent-ink)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M47 34h6c3 0 5 2 5 6s-2 7-7 7" stroke="var(--text-primary)" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="21" y="54" width="32" height="4" rx="2" fill="var(--accent-soft)" stroke="var(--accent-ink)" strokeWidth="1.2" />
        </svg>
      );
    case "jacket":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="68"
            height="68"
            rx="12"
            fill="var(--bg-raised)"
            stroke="var(--border-hairline)"
          />
          <path
            d="M32 20l8 4 8-4 12 8-4 10-6-3v24H30V35l-6 3-4-10 12-8Z"
            fill="var(--bg-surface)"
            stroke="var(--text-primary)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M40 24v35" stroke="var(--accent-ink)" strokeWidth="1.4" strokeDasharray="2.5 2" />
          <rect x="33" y="42" width="4" height="7" rx="1" fill="var(--accent-soft)" />
        </svg>
      );
    case "racquet":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="68"
            height="68"
            rx="12"
            fill="var(--bg-raised)"
            stroke="var(--border-hairline)"
          />
          <ellipse
            cx="47"
            cy="31"
            rx="13"
            ry="16"
            transform="rotate(35 47 31)"
            fill="var(--bg-surface)"
            stroke="var(--text-primary)"
            strokeWidth="1.6"
          />
          <path d="M41 25l12 12M47 21l7 19M38 30l17 3" stroke="var(--accent-ink)" strokeWidth="1" opacity="0.7" />
          <path d="M36 44L21 61" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M25 56l-4 5" stroke="var(--accent-ink)" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
}
