import React from "react";
import type { CategoryColourway } from "@/config/categories";

/**
 * Uniform architectural vector illustrations across all categories.
 * Shared geometry, 1.75px charcoal stroke weight, circular stage backdrop,
 * ground baseline, and cohesive 4-tone palette (#17191C, #FFFFFF, #FF4832, #929DA7).
 */
export function CategoryCardArtwork({
  type,
  className = "w-full h-24",
}: {
  type: CategoryColourway["iconType"];
  className?: string;
}) {
  const renderSubject = () => {
    switch (type) {
      case "jacket":
        // Fashion & Clothing: tailored overshirt/jacket + companion folded tee
        return (
          <>
            {/* Tailored jacket */}
            <path
              d="M52 34l12-8h18l12 8 6 12-10 5-3-7v24H59V44l-3 7-10-5 6-12Z"
              fill="#FFFFFF"
              stroke="#17191C"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M66 26l7 10 7-10"
              stroke="#17191C"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="75"
              y="43"
              width="8"
              height="9"
              rx="1.5"
              fill="#FF4832"
              stroke="#17191C"
              strokeWidth="1.5"
            />
            {/* Folded knitwear stack */}
            <rect
              x="98"
              y="56"
              width="34"
              height="12"
              rx="3"
              fill="#17191C"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <rect
              x="101"
              y="45"
              width="28"
              height="11"
              rx="3"
              fill="#929DA7"
              stroke="#17191C"
              strokeWidth="1.75"
            />
          </>
        );

      case "sneakers":
        // Footwear: clean pair of court sneakers
        return (
          <>
            {/* Rear sneaker silhouette */}
            <path
              d="M66 56c0-5 3-11 9-15l10-7 8 6c4 4 10 6 18 6h8c4 0 6 2.5 6 6.5V56H66Z"
              fill="#929DA7"
              stroke="#17191C"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            {/* Foreground white court sneaker */}
            <path
              d="M48 64c0-6 4-14 11-19l13-9 10 8c5 4 12 6 21 6h10c4.5 0 7 3 7 7.5V64H48Z"
              fill="#FFFFFF"
              stroke="#17191C"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <rect
              x="48"
              y="62"
              width="72"
              height="6"
              rx="2"
              fill="#FF4832"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <path
              d="M73 43l5-4M79 47l5-4"
              stroke="#17191C"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </>
        );

      case "phone":
        // Electronics: smartphone + wireless earbuds charging case
        return (
          <>
            {/* Smartphone */}
            <rect
              x="54"
              y="22"
              width="36"
              height="46"
              rx="6"
              fill="#17191C"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <rect
              x="58"
              y="27"
              width="28"
              height="36"
              rx="3"
              fill="#FFFFFF"
            />
            <rect x="62" y="32" width="20" height="14" rx="2.5" fill="#FF4832" />
            <path
              d="M62 52h18M62 57h11"
              stroke="#929DA7"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            {/* Earbuds case */}
            <rect
              x="98"
              y="40"
              width="28"
              height="28"
              rx="7"
              fill="#FFFFFF"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <path
              d="M98 50h28"
              stroke="#17191C"
              strokeWidth="1.5"
            />
            <circle cx="112" cy="57" r="2.5" fill="#FF4832" />
          </>
        );

      case "kettle":
        // Home & Living: gooseneck pour-over kettle + ceramic mug
        return (
          <>
            {/* Gooseneck kettle */}
            <path
              d="M64 38h28l4 30H60l4-30Z"
              fill="#FFFFFF"
              stroke="#17191C"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <rect
              x="67"
              y="32"
              width="22"
              height="6"
              rx="2"
              fill="#17191C"
            />
            <path
              d="M62 58c-8-4-11-12-12-21"
              stroke="#FF4832"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M92 43h6c4 0 6 3 6 7s-2 7-8 7"
              stroke="#17191C"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            {/* Ceramic mug */}
            <rect
              x="108"
              y="48"
              width="19"
              height="20"
              rx="3"
              fill="#929DA7"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <path
              d="M127 53c4 0 4 9 0 9"
              stroke="#17191C"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </>
        );

      case "books":
        // Books & Education: stacked hardcover books + compact calculator
        return (
          <>
            {/* Book stack */}
            <rect
              x="48"
              y="55"
              width="52"
              height="13"
              rx="3"
              fill="#17191C"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <rect
              x="52"
              y="42"
              width="48"
              height="13"
              rx="3"
              fill="#FF4832"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <rect
              x="56"
              y="29"
              width="44"
              height="13"
              rx="3"
              fill="#FFFFFF"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <path
              d="M62 35.5h22M60 48.5h24"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.85"
            />
            {/* Calculator */}
            <rect
              x="106"
              y="32"
              width="26"
              height="36"
              rx="4.5"
              fill="#FFFFFF"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <rect
              x="110"
              y="36"
              width="18"
              height="9"
              rx="1.5"
              fill="#929DA7"
              stroke="#17191C"
              strokeWidth="1.25"
            />
            <circle cx="113" cy="52" r="2" fill="#17191C" />
            <circle cx="119" cy="52" r="2" fill="#17191C" />
            <circle cx="125" cy="52" r="2" fill="#FF4832" />
            <circle cx="113" cy="60" r="2" fill="#17191C" />
            <circle cx="119" cy="60" r="2" fill="#17191C" />
            <circle cx="125" cy="60" r="2" fill="#17191C" />
          </>
        );

      case "watch":
        // Accessories: minimalist wristwatch + padded laptop sleeve
        return (
          <>
            {/* Laptop sleeve */}
            <rect
              x="48"
              y="32"
              width="52"
              height="36"
              rx="6"
              fill="#17191C"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <rect
              x="53"
              y="37"
              width="42"
              height="26"
              rx="3"
              fill="#929DA7"
            />
            <rect
              x="58"
              y="42"
              width="18"
              height="6"
              rx="2"
              fill="#FF4832"
            />
            {/* Minimalist wristwatch */}
            <rect
              x="114"
              y="22"
              width="12"
              height="46"
              rx="3"
              fill="#17191C"
            />
            <circle
              cx="120"
              cy="45"
              r="14"
              fill="#FFFFFF"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <path
              d="M120 37v8l5 4"
              stroke="#FF4832"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );

      case "racquet":
        // Sports & Fitness: badminton racquet + hex dumbbell
        return (
          <>
            {/* Badminton racquet */}
            <ellipse
              cx="74"
              cy="38"
              rx="17"
              ry="20"
              transform="rotate(-24 74 38)"
              fill="#FFFFFF"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <path
              d="M65 32l14 14M70 27l14 14M63 41l15-11M68 46l15-11"
              stroke="#929DA7"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M82 55l10 17"
              stroke="#17191C"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M88 65l4 7"
              stroke="#FF4832"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Hex dumbbell */}
            <rect
              x="104"
              y="55"
              width="24"
              height="6"
              rx="2"
              fill="#929DA7"
              stroke="#17191C"
              strokeWidth="1.5"
            />
            <rect
              x="98"
              y="48"
              width="10"
              height="20"
              rx="3"
              fill="#17191C"
            />
            <rect
              x="124"
              y="48"
              width="10"
              height="20"
              rx="3"
              fill="#FF4832"
              stroke="#17191C"
              strokeWidth="1.5"
            />
          </>
        );

      case "kids":
        // Kids & Baby: geometric stacking rings + wooden building blocks
        return (
          <>
            {/* Montessori stacking rings */}
            <rect
              x="50"
              y="58"
              width="38"
              height="10"
              rx="5"
              fill="#17191C"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <rect
              x="54"
              y="48"
              width="30"
              height="10"
              rx="5"
              fill="#FF4832"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <rect
              x="58"
              y="38"
              width="22"
              height="10"
              rx="5"
              fill="#FFFFFF"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <circle
              cx="69"
              cy="31"
              r="5.5"
              fill="#929DA7"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            {/* Geometric blocks */}
            <rect
              x="98"
              y="48"
              width="20"
              height="20"
              rx="3.5"
              fill="#FFFFFF"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <rect
              x="114"
              y="52"
              width="16"
              height="16"
              rx="3"
              fill="#929DA7"
              stroke="#17191C"
              strokeWidth="1.75"
            />
            <path
              d="M99 48l9-15 9 15H99Z"
              fill="#FF4832"
              stroke="#17191C"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </>
        );
    }
  };

  return (
    <svg viewBox="0 0 180 92" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="172" height="84" rx="10" fill="var(--bg-page)" />
      <circle cx="90" cy="46" r="27" fill="#E3E6EB" />
      {renderSubject()}
      <path
        d="M42 73h96"
        stroke="#17191C"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.18"
      />
    </svg>
  );
}
