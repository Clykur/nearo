import React from "react";

/**
 * Pure transparent-background Nearo loop-arrow "N" logo mark.
 * Uses a deterministic gradientId prop to stay 100% SSR/hydration identical
 * while avoiding duplicate SVG gradient IDs across instances.
 */
export function BrandMark({
  size = 36,
  gradientId = "default",
}: {
  size?: number;
  gradientId?: string;
}) {
  const gradId = `nearo-loop-grad-${gradientId}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="12"
          y1="86"
          x2="88"
          y2="14"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F03C24" />
          <stop offset="32%" stopColor="#FF7A28" />
          <stop offset="58%" stopColor="#D6DF1E" />
          <stop offset="100%" stopColor="#10A84A" />
        </linearGradient>
      </defs>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M50 10C27.91 10 10 27.91 10 50c0 18.6 12.69 34.23 29.9 38.72L40 98l30.8-22.4C82.4 68.5 90 55.9 90 42c0-17.67-17.91-32-40-32ZM31 27v44c0 2.5 2 4.5 4.5 4.5h7V49.5l19 21.5c1.5 1.7 3.8 2.5 6.5 2.5V29.5c0-2.5-2-4.5-4.5-4.5h-7v24.5L37.5 28c-1.5-1.7-3.8-2-6.5-2Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}
