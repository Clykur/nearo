import React from "react";
import type { CategoryColourway } from "@/config/categories";

/**
 * Clean, consistent multi-item illustrations representing each category's products.
 * Matches the palette (#17191C Midnight Charcoal, #929DA7 Cool Steel Grey, #FF4832 Coral Orange, #C8995E Kraft).
 */
export function CategoryCardArtwork({
  type,
  className = "w-full h-24",
}: {
  type: CategoryColourway["iconType"];
  className?: string;
}) {
  switch (type) {
    case "jacket":
      // Fashion & Clothing: neatly folded clothes stack + small sneaker + sunglasses accessory
      return (
        <svg viewBox="0 0 180 92" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="172" height="84" rx="10" fill="var(--bg-page)" />
          {/* Folded denim & knit sweater stack */}
          <rect x="20" y="50" width="66" height="18" rx="4" fill="#17191C" />
          <rect x="26" y="55" width="54" height="3" rx="1.5" fill="#929DA7" opacity="0.5" />
          <rect x="22" y="33" width="62" height="17" rx="4" fill="#FF4832" />
          <path d="M40 33h26v6c0 4-26 4-26 0v-6Z" fill="#FAF9F6" />
          {/* Folded scarf / tee on top */}
          <rect x="26" y="20" width="54" height="13" rx="3.5" fill="#929DA7" />
          {/* Companion shoe & sunglasses accessory */}
          <path
            d="M100 66c0-4 3-10 8-13l10-6 7 6c4 3 10 4 16 4h6c3 0 5 2 5 5v4H100Z"
            fill="#FFFFFF"
            stroke="#17191C"
            strokeWidth="1.6"
          />
          <rect x="100" y="64" width="52" height="4" rx="1.5" fill="#FF4832" />
          {/* Sunglasses */}
          <rect x="106" y="24" width="18" height="12" rx="4" fill="#17191C" />
          <rect x="128" y="24" width="18" height="12" rx="4" fill="#17191C" />
          <path d="M124 28h4" stroke="#17191C" strokeWidth="2" />
        </svg>
      );

    case "sneakers":
      // Footwear: clean pair of court sneakers
      return (
        <svg viewBox="0 0 180 92" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="172" height="84" rx="10" fill="var(--bg-page)" />
          {/* Back sneaker */}
          <path
            d="M46 58c0-5 4-12 10-16l12-8 9 7c5 4 12 6 20 6h9c4 0 7 3 7 7v4H46Z"
            fill="#E3E6EB"
            stroke="#17191C"
            strokeWidth="1.5"
          />
          {/* Foreground white court sneaker */}
          <path
            d="M28 66c0-6 5-15 12-20l14-10 11 8c6 5 14 7 24 7h11c5 0 8 3 8 8v7H28Z"
            fill="#FFFFFF"
            stroke="#17191C"
            strokeWidth="1.75"
          />
          <rect x="28" y="63" width="80" height="6" rx="2" fill="#FF4832" />
          <path d="M58 43l6-5M64 47l6-5" stroke="#17191C" strokeWidth="1.6" strokeLinecap="round" />
          {/* Shoe box / tag detail */}
          <rect x="122" y="26" width="34" height="40" rx="5" fill="#17191C" />
          <text x="139" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="700">
            UK 8
          </text>
        </svg>
      );

    case "phone":
      // Electronics: smartphone + wireless earbuds case + compact keyboard
      return (
        <svg viewBox="0 0 180 92" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="172" height="84" rx="10" fill="var(--bg-page)" />
          {/* Phone */}
          <rect x="24" y="16" width="38" height="60" rx="7" fill="#17191C" />
          <rect x="28" y="21" width="30" height="50" rx="4" fill="#FFFFFF" />
          <rect x="32" y="27" width="22" height="16" rx="3" fill="#FF4832" />
          <path d="M32 50h22M32 56h15" stroke="#929DA7" strokeWidth="2" strokeLinecap="round" />
          {/* Wireless earbuds case */}
          <rect x="74" y="44" width="32" height="32" rx="9" fill="#FFFFFF" stroke="#17191C" strokeWidth="1.6" />
          <path d="M74 55h32" stroke="#929DA7" strokeWidth="1.4" />
          <circle cx="90" cy="63" r="3" fill="#FF4832" />
          {/* Compact keyboard */}
          <rect x="114" y="34" width="46" height="42" rx="6" fill="#17191C" />
          <rect x="119" y="40" width="8" height="7" rx="1.5" fill="#FF4832" />
          <rect x="130" y="40" width="8" height="7" rx="1.5" fill="#929DA7" />
          <rect x="141" y="40" width="14" height="7" rx="1.5" fill="#FFFFFF" />
          <rect x="119" y="51" width="36" height="7" rx="1.5" fill="#FFFFFF" />
          <rect x="119" y="62" width="36" height="7" rx="1.5" fill="#929DA7" />
        </svg>
      );

    case "kettle":
      // Home & Living: gooseneck pour kettle + warm desk lamp + ceramic mug
      return (
        <svg viewBox="0 0 180 92" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="172" height="84" rx="10" fill="var(--bg-page)" />
          {/* Gooseneck kettle */}
          <path
            d="M34 38h28l4 32H30l4-32Z"
            fill="#17191C"
            stroke="#17191C"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M32 58c-8-4-11-12-12-22" stroke="#FF4832" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M62 44h7c4 0 6 3 6 7s-2 7-8 7" stroke="#17191C" strokeWidth="2.2" strokeLinecap="round" />
          {/* Warm desk lamp */}
          <path d="M108 70h26" stroke="#17191C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M121 70V42" stroke="#929DA7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M104 42h34l-6-18h-22l-6 18Z" fill="#FF4832" stroke="#17191C" strokeWidth="1.5" />
          {/* Ceramic mug */}
          <rect x="144" y="50" width="18" height="20" rx="3" fill="#FFFFFF" stroke="#17191C" strokeWidth="1.5" />
          <path d="M162 55c4 0 4 9 0 9" stroke="#17191C" strokeWidth="1.5" />
        </svg>
      );

    case "books":
      // Books & Education: stacked textbooks + spiral notebook + calculator
      return (
        <svg viewBox="0 0 180 92" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="172" height="84" rx="10" fill="var(--bg-page)" />
          {/* Stack of 3 crisp textbooks */}
          <rect x="22" y="56" width="76" height="16" rx="3" fill="#17191C" />
          <rect x="28" y="61" width="46" height="5" rx="1.5" fill="#929DA7" />
          <rect x="26" y="40" width="70" height="16" rx="3" fill="#FF4832" />
          <rect x="34" y="45" width="42" height="5" rx="1.5" fill="#FFFFFF" />
          <rect x="30" y="25" width="64" height="15" rx="3" fill="#FFFFFF" stroke="#17191C" strokeWidth="1.5" />
          {/* Calculator */}
          <rect x="114" y="24" width="40" height="48" rx="6" fill="#17191C" />
          <rect x="120" y="30" width="28" height="12" rx="2" fill="#929DA7" />
          <circle cx="124" cy="50" r="3" fill="#FFFFFF" />
          <circle cx="134" cy="50" r="3" fill="#FFFFFF" />
          <circle cx="144" cy="50" r="3" fill="#FF4832" />
          <circle cx="124" cy="61" r="3" fill="#FFFFFF" />
          <circle cx="134" cy="61" r="3" fill="#FFFFFF" />
          <circle cx="144" cy="61" r="3" fill="#FFFFFF" />
        </svg>
      );

    case "kids":
      // Kids & Baby: wooden toy blocks + plush teddy + Montessori stacking rings
      return (
        <svg viewBox="0 0 180 92" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="172" height="84" rx="10" fill="var(--bg-page)" />
          {/* Stacking rings */}
          <rect x="24" y="60" width="38" height="10" rx="5" fill="#17191C" />
          <rect x="28" y="50" width="30" height="10" rx="5" fill="#FF4832" />
          <rect x="32" y="40" width="22" height="10" rx="5" fill="#929DA7" />
          <circle cx="43" cy="34" r="6" fill="#C8995E" />
          {/* Plush teddy bear */}
          <circle cx="82" cy="32" r="7" fill="#C8995E" />
          <circle cx="102" cy="32" r="7" fill="#C8995E" />
          <circle cx="92" cy="40" r="14" fill="#C8995E" stroke="#17191C" strokeWidth="1.4" />
          <ellipse cx="92" cy="60" rx="16" ry="13" fill="#C8995E" stroke="#17191C" strokeWidth="1.4" />
          <circle cx="87" cy="38" r="2" fill="#17191C" />
          <circle cx="97" cy="38" r="2" fill="#17191C" />
          <ellipse cx="92" cy="44" rx="5" ry="3.5" fill="#FAF9F6" />
          {/* Wooden toy blocks */}
          <rect x="124" y="48" width="22" height="22" rx="4" fill="#FF4832" />
          <text x="135" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
            A
          </text>
          <rect x="148" y="48" width="20" height="22" rx="4" fill="#17191C" />
          <text x="158" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
            B
          </text>
          <path d="M135 48l11-18 11 18H135Z" fill="#929DA7" />
        </svg>
      );
  }
}
