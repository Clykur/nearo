"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, MapPin, ShieldAlert, Sliders } from "lucide-react";
import { SMART_MATCH_BUYERS } from "@/config/data";
import { ProductArtwork } from "./ProductArtwork";
import { EASING, Reveal } from "./Reveal";

export function SmartMatchDemo() {
  const prefersReduced = useReducedMotion();
  const [strictSizeFilter, setStrictSizeFilter] = useState(true);
  const [selectedBuyerId, setSelectedBuyerId] = useState<string>(SMART_MATCH_BUYERS[0].id);

  const visibleBuyers = strictSizeFilter
    ? SMART_MATCH_BUYERS.filter((b) => b.matchType !== "Excluded")
    : SMART_MATCH_BUYERS;

  const activeBuyer =
    SMART_MATCH_BUYERS.find((b) => b.id === selectedBuyerId) ?? SMART_MATCH_BUYERS[0];

  return (
    <section
      aria-labelledby="smart-match-heading"
      className="py-12 sm:py-20 lg:py-24 border-b"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="container-nearo space-y-8 sm:space-y-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-[13px] font-medium" style={{ color: "var(--accent-ink)" }}>
                Smart Match engine
              </p>
              <h2
                id="smart-match-heading"
                className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
                style={{ color: "var(--text-primary)" }}
              >
                Hard variant filters first. Smart ranking second.
              </h2>
              <p className="text-[15px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                When a seller lists white sneakers in UK 8 for ₹3,500, Smart Match enforces
                hard rules on category, model, size, price, and distance—then ranks local
                demand by similarity, condition, seller reliability, and freshness.{" "}
                <span style={{ color: "var(--text-primary)" }} className="font-medium">
                  A UK 7 shoe is never an &ldquo;exact match&rdquo; for UK 8.
                </span>
              </p>
            </div>

            {/* Interactive toggle proving strict size rule */}
            <div
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-3 px-3.5 py-2.5 rounded-xl border self-start lg:self-auto"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <Sliders size={16} strokeWidth={1.5} style={{ color: "var(--accent-ink)" }} />
              <span className="text-[13px]" style={{ color: "var(--text-secondary)" }}>
                Strict size lock (UK 8 only)
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={strictSizeFilter}
                onClick={() => setStrictSizeFilter((prev) => !prev)}
                className="w-11 h-6 rounded-full p-0.5 cursor-pointer transition-colors duration-150"
                style={{
                  backgroundColor: strictSizeFilter
                    ? "var(--accent)"
                    : "var(--bg-raised)",
                }}
              >
                <span
                  className="block w-5 h-5 rounded-full transition-transform duration-150"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    transform: strictSizeFilter ? "translateX(20px)" : "translateX(0px)",
                  }}
                />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left column: Seller listing + Need It card example */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <Reveal>
              <div
                className="rounded-2xl border p-5 space-y-4"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="flex items-center justify-between text-[12px]">
                  <span style={{ color: "var(--text-muted)" }}>Active seller listing</span>
                  <span
                    className="font-mono-num px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent-ink)",
                    }}
                  >
                    Origin · 0.0 km
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <ProductArtwork type="sneakers" className="w-16 h-16 shrink-0" />
                  <div className="min-w-0 space-y-1">
                    <h3
                      className="text-[17px] font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      White Sneakers · UK 8
                    </h3>
                    <p className="text-[13px]" style={{ color: "var(--text-secondary)" }}>
                      New With Tags · Indiranagar 12th Main
                    </p>
                    <p
                      className="text-[16px] font-medium font-mono-num"
                      style={{ color: "var(--text-primary)" }}
                    >
                      ₹3,500
                    </p>
                  </div>
                </div>

                <div
                  className="pt-3 border-t grid grid-cols-3 gap-2 text-[12px]"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <div>
                    <span className="block" style={{ color: "var(--text-muted)" }}>
                      Hard size
                    </span>
                    <span className="font-mono-num font-medium" style={{ color: "var(--text-primary)" }}>
                      UK 8 exact
                    </span>
                  </div>
                  <div>
                    <span className="block" style={{ color: "var(--text-muted)" }}>
                      Radius cap
                    </span>
                    <span className="font-mono-num font-medium" style={{ color: "var(--text-primary)" }}>
                      5.0 km
                    </span>
                  </div>
                  <div>
                    <span className="block" style={{ color: "var(--text-muted)" }}>
                      Matches found
                    </span>
                    <span className="font-mono-num font-medium" style={{ color: "var(--accent-ink)" }}>
                      {strictSizeFilter ? "3 valid" : "3 valid + 1 excluded"}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Buyer match cards */}
            <Reveal delay={0.06}>
              <div className="space-y-2.5">
                {visibleBuyers.map((buyer) => {
                  const isSelected = buyer.id === activeBuyer.id;
                  const isExcluded = buyer.matchType === "Excluded";
                  const isExact = buyer.matchType === "Exact";
                  return (
                    <button
                      key={buyer.id}
                      type="button"
                      onClick={() => setSelectedBuyerId(buyer.id)}
                      className="w-full text-left rounded-xl border p-3.5 cursor-pointer transition-colors duration-150"
                      style={{
                        backgroundColor: isSelected
                          ? "var(--bg-surface)"
                          : "var(--bg-page)",
                        borderColor: isSelected
                          ? isExcluded
                            ? "var(--negative)"
                            : isExact
                            ? "var(--accent)"
                            : "var(--amber)"
                          : "var(--border-hairline)",
                        opacity: isExcluded ? 0.68 : 1,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[14px] font-medium"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {buyer.name}
                          </span>
                          <span className="text-[12px]" style={{ color: "var(--text-muted)" }}>
                            {buyer.neighbourhood}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className="text-[11px] font-mono-num px-2 py-0.5 rounded"
                            style={{
                              backgroundColor: isExcluded
                                ? "var(--bg-raised)"
                                : isExact
                                ? "var(--accent-soft)"
                                : "var(--amber-soft)",
                              color: isExcluded
                                ? "var(--negative)"
                                : isExact
                                ? "var(--accent-ink)"
                                : "var(--amber)",
                            }}
                          >
                            {buyer.distanceKm.toFixed(1)} km · {buyer.matchType}
                          </span>
                        </div>
                      </div>
                      <p className="mt-1.5 text-[12px]" style={{ color: "var(--text-secondary)" }}>
                        {buyer.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* Need It card example required by prompt */}
            <Reveal delay={0.1}>
              <div
                className="rounded-xl border p-4 space-y-1.5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--amber)",
                }}
              >
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-medium" style={{ color: "var(--amber)" }}>
                    Need It card example
                  </span>
                  <span className="font-mono-num" style={{ color: "var(--text-muted)" }}>
                    Demand-first alert
                  </span>
                </div>
                <p className="text-[13px] font-medium" style={{ color: "var(--text-primary)" }}>
                  iPhone 15 · 128 GB · Like New or better · Budget ₹35,000 · Within 5 km
                </p>
                <p className="text-[12px]" style={{ color: "var(--text-secondary)" }}>
                  Sellers listing an unlocked 128 GB iPhone 15 inside 5 km receive an instant match prompt.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right column: Stylised Bengaluru Neighbourhood Map */}
          <Reveal className="lg:col-span-7" delay={0.05}>
            <div
              className="h-full lg:min-h-[480px] rounded-2xl border p-4 sm:p-6 flex flex-col justify-between gap-4"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[13px]" style={{ color: "var(--text-secondary)" }}>
                  <MapPin size={16} strokeWidth={1.5} style={{ color: "var(--accent-ink)" }} />
                  <span>East Bengaluru Smart Match radar (5 km radius)</span>
                </div>
                <div className="flex items-center gap-4 text-[12px]">
                  <span className="inline-flex items-center gap-1.5" style={{ color: "var(--text-secondary)" }}>
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                    Exact
                  </span>
                  <span className="inline-flex items-center gap-1.5" style={{ color: "var(--text-secondary)" }}>
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--amber)" }} />
                    Similar
                  </span>
                </div>
              </div>

              {/* Stylised Cartographic Map Canvas */}
              <div
                className="relative flex-1 aspect-[3/2] lg:aspect-auto lg:min-h-[360px] rounded-xl border overflow-hidden"
                style={{
                  backgroundColor: "var(--bg-inset)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <svg
                  viewBox="0 0 600 400"
                  className="w-full h-full block"
                  role="img"
                  aria-label="Stylised neighbourhood map showing seller pin in center and matched buyers at 1.2 km, 2.5 km, and 4.1 km"
                >
                  {/* Subtle street grid */}
                  <g stroke="var(--border-hairline)" strokeWidth="1">
                    <line x1="0" y1="80" x2="600" y2="80" />
                    <line x1="0" y1="160" x2="600" y2="160" />
                    <line x1="0" y1="240" x2="600" y2="240" />
                    <line x1="0" y1="320" x2="600" y2="320" />
                    <line x1="120" y1="0" x2="120" y2="400" />
                    <line x1="240" y1="0" x2="240" y2="400" />
                    <line x1="360" y1="0" x2="360" y2="400" />
                    <line x1="480" y1="0" x2="480" y2="400" />
                    {/* Diagonal 100ft Rd / Outer Ring arterial lines */}
                    <path d="M 40 360 L 540 50" strokeWidth="1.5" />
                    <path d="M 100 30 L 490 370" strokeWidth="1.2" />
                  </g>

                  {/* Neighbourhood labels */}
                  <g
                    fill="var(--text-muted)"
                    fontSize="11"
                    fontFamily="var(--font-mono), monospace"
                    opacity="0.7"
                  >
                    <text x="26" y="42">Ulsoor</text>
                    <text x="456" y="42">Indiranagar</text>
                    <text x="34" y="370">Domlur</text>
                    <text x="430" y="370">Jeevanbheemanagar</text>
                  </g>

                  {/* Distance rings centered at (300, 200) */}
                  <circle
                    cx="300"
                    cy="200"
                    r="65"
                    fill="none"
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="300"
                    cy="200"
                    r="125"
                    fill="none"
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="300"
                    cy="200"
                    r="182"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.25"
                    strokeDasharray="5 4"
                    opacity="0.75"
                  />
                  <g
                    fill="var(--text-muted)"
                    fontSize="10"
                    fontFamily="var(--font-mono), monospace"
                  >
                    <text x="306" y="138">1.5 km</text>
                    <text x="306" y="78">3.0 km</text>
                    <text x="306" y="24" fill="var(--accent-ink)">5.0 km</text>
                  </g>

                  {/* Connection lines from Seller center (300, 200) to buyers */}
                  {visibleBuyers.map((buyer) => {
                    const bx = (buyer.coords.x / 100) * 600;
                    const by = (buyer.coords.y / 100) * 400;
                    const isExcluded = buyer.matchType === "Excluded";
                    const strokeColor = isExcluded
                      ? "var(--negative)"
                      : buyer.matchType === "Exact"
                      ? "var(--accent)"
                      : "var(--amber)";
                    return (
                      <line
                        key={`line-${buyer.id}`}
                        x1="300"
                        y1="200"
                        x2={bx}
                        y2={by}
                        stroke={strokeColor}
                        strokeWidth={buyer.id === activeBuyer.id ? "2" : "1.25"}
                        strokeDasharray={isExcluded ? "3 4" : "none"}
                        opacity={buyer.id === activeBuyer.id ? 0.95 : 0.45}
                      />
                    );
                  })}

                  {/* Seller origin node */}
                  <g transform="translate(300, 200)">
                    <circle r="16" fill="var(--accent-soft)" />
                    <circle r="7" fill="var(--accent)" stroke="var(--bg-surface)" strokeWidth="2" />
                    <rect
                      x="-46"
                      y="14"
                      width="92"
                      height="22"
                      rx="6"
                      fill="var(--bg-surface)"
                      stroke="var(--border-strong)"
                    />
                    <text
                      x="0"
                      y="29"
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="11"
                      fontFamily="var(--font-inter), sans-serif"
                      fontWeight="500"
                    >
                      Seller · UK 8
                    </text>
                  </g>

                  {/* Buyer pins */}
                  {visibleBuyers.map((buyer, idx) => {
                    const bx = (buyer.coords.x / 100) * 600;
                    const by = (buyer.coords.y / 100) * 400;
                    const isExcluded = buyer.matchType === "Excluded";
                    const isExact = buyer.matchType === "Exact";
                    const pinColor = isExcluded
                      ? "var(--negative)"
                      : isExact
                      ? "var(--accent)"
                      : "var(--amber)";
                    const isSelected = buyer.id === activeBuyer.id;

                    return (
                      <motion.g
                        key={buyer.id}
                        transform={`translate(${bx}, ${by})`}
                        initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.35, delay: idx * 0.06, ease: EASING }}
                        onClick={() => setSelectedBuyerId(buyer.id)}
                        className="cursor-pointer"
                      >
                        {isSelected && (
                          <circle
                            r="18"
                            fill="none"
                            stroke={pinColor}
                            strokeWidth="1.5"
                            opacity="0.7"
                          />
                        )}
                        <circle
                          r="8"
                          fill={pinColor}
                          stroke="var(--bg-surface)"
                          strokeWidth="2"
                        />
                        <rect
                          x="-58"
                          y="-34"
                          width="116"
                          height="22"
                          rx="6"
                          fill="var(--bg-surface)"
                          stroke={isSelected ? pinColor : "var(--border-strong)"}
                        />
                        <text
                          x="0"
                          y="-19"
                          textAnchor="middle"
                          fill="var(--text-primary)"
                          fontSize="11"
                          fontFamily="var(--font-mono), monospace"
                        >
                          {buyer.distanceKm.toFixed(1)} km · {buyer.matchType}
                        </text>
                      </motion.g>
                    );
                  })}
                </svg>
              </div>

              {/* Selected buyer inspection footer */}
              <div
                className="rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{
                  backgroundColor: "var(--bg-page)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 text-[13px] font-medium" style={{ color: "var(--text-primary)" }}>
                    {activeBuyer.matchType === "Excluded" ? (
                      <ShieldAlert size={15} strokeWidth={1.5} style={{ color: "var(--negative)" }} />
                    ) : (
                      <Check size={15} strokeWidth={1.5} style={{ color: "var(--accent-ink)" }} />
                    )}
                    <span>
                      {activeBuyer.name} ({activeBuyer.neighbourhood}) — {activeBuyer.requestedSize}
                    </span>
                  </div>
                  <p className="text-[12px]" style={{ color: "var(--text-secondary)" }}>
                    {activeBuyer.note}
                  </p>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <span className="block text-[11px]" style={{ color: "var(--text-muted)" }}>
                    Match score
                  </span>
                  <span
                    className="font-mono-num text-[16px] font-medium"
                    style={{
                      color:
                        activeBuyer.matchType === "Excluded"
                          ? "var(--negative)"
                          : "var(--accent-ink)",
                    }}
                  >
                    {activeBuyer.score > 0 ? `${activeBuyer.score}/100` : "Filtered out"}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
