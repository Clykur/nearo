"use client";

import React, { useState } from "react";
import { MapPin, ShieldCheck } from "lucide-react";
import { BRAND } from "@/config/brand";
import { SAMPLE_LISTINGS } from "@/config/data";
import { ProductArtwork } from "./ProductArtwork";
import { Reveal } from "./Reveal";

const PRESETS = [1.5, 2.5, 3.5, 5.0] as const;

export function DistanceSliderDemo() {
  const [maxKm, setMaxKm] = useState<number>(3.5);

  const matching = SAMPLE_LISTINGS.filter((item) => item.distanceKm <= maxKm);

  return (
    <section
      aria-labelledby="distance-demo-heading"
      className="py-12 sm:py-20 lg:py-24 border-b"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="container-nearo space-y-8 sm:space-y-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-[13px] font-medium" style={{ color: "var(--accent-ink)" }}>
                Launch campaign · {BRAND.campaignTitle}
              </p>
              <h2
                id="distance-demo-heading"
                className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
                style={{ color: "var(--text-primary)" }}
              >
                {BRAND.campaignTitle}
              </h2>
              <p className="text-[15px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                {BRAND.campaignLine} Drag the radius slider to filter live Bengaluru
                sample listings by walking or short-ride distance.
              </p>
            </div>

            {/* Distance Slider Controls */}
            <div
              className="w-full lg:w-[420px] rounded-2xl border p-4 sm:p-5 space-y-4"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <div className="flex items-center justify-between">
                <label
                  htmlFor="radius-slider"
                  className="text-[13px] font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Search radius
                </label>
                <span
                  className="font-mono-num text-[20px] font-medium"
                  style={{ color: "var(--accent-ink)" }}
                >
                  {maxKm.toFixed(1)} km
                </span>
              </div>

              <input
                id="radius-slider"
                type="range"
                min={1}
                max={5}
                step={0.5}
                value={maxKm}
                onChange={(e) => setMaxKm(parseFloat(e.target.value))}
                aria-valuetext={`Within ${maxKm.toFixed(1)} kilometres`}
                className="nearo-range"
              />

              <div className="flex items-center justify-between gap-2">
                {PRESETS.map((preset) => {
                  const active = Math.abs(maxKm - preset) < 0.01;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setMaxKm(preset)}
                      className="flex-1 min-h-[40px] rounded-md border text-[12px] font-mono-num cursor-pointer transition-colors duration-150"
                      style={{
                        backgroundColor: active
                          ? "var(--accent-soft)"
                          : "var(--bg-page)",
                        borderColor: active
                          ? "var(--accent)"
                          : "var(--border-hairline)",
                        color: active
                          ? "var(--accent-ink)"
                          : "var(--text-secondary)",
                      }}
                    >
                      {preset.toFixed(1)} km
                    </button>
                  );
                })}
              </div>

              <p className="text-[12px] font-mono-num" style={{ color: "var(--text-muted)" }}>
                Showing {matching.length} of {SAMPLE_LISTINGS.length} listings within{" "}
                {maxKm.toFixed(1)} km
              </p>
            </div>
          </div>
        </Reveal>

        {/* Filtered Listing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SAMPLE_LISTINGS.map((item) => {
            const inRange = item.distanceKm <= maxKm;
            const savingsPct = Math.round(
              ((item.mrpInr - item.priceInr) / item.mrpInr) * 100
            );
            return (
              <article
                key={item.id}
                aria-hidden={!inRange}
                className="rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-[opacity,border-color] duration-200"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: inRange
                    ? "var(--border-strong)"
                    : "var(--border-hairline)",
                  opacity: inRange ? 1 : 0.28,
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <ProductArtwork type={item.iconType} className="w-14 h-14 shrink-0" />
                  <span
                    className="font-mono-num text-[12px] px-2.5 py-1 rounded-md border"
                    style={{
                      backgroundColor: inRange
                        ? "var(--accent-soft)"
                        : "var(--bg-raised)",
                      borderColor: inRange
                        ? "var(--accent)"
                        : "var(--border-hairline)",
                      color: inRange ? "var(--accent-ink)" : "var(--text-muted)",
                    }}
                  >
                    {item.distanceKm.toFixed(1)} km
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[12px]" style={{ color: "var(--text-muted)" }}>
                    <span>{item.category}</span>
                    <span>{item.condition}</span>
                  </div>
                  <h3
                    className="text-[16px] font-medium leading-[1.3]"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[13px]" style={{ color: "var(--text-secondary)" }}>
                    {item.variant}
                  </p>
                </div>

                <div
                  className="pt-3 border-t space-y-2"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <div className="flex items-baseline justify-between">
                    <div className="flex items-baseline gap-2">
                      <span
                        className="font-mono-num text-[18px] font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        ₹{item.priceInr.toLocaleString("en-IN")}
                      </span>
                      <span
                        className="font-mono-num text-[12px] line-through"
                        style={{ color: "var(--text-muted)" }}
                      >
                        ₹{item.mrpInr.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <span
                      className="font-mono-num text-[12px]"
                      style={{ color: "var(--positive)" }}
                    >
                      {savingsPct}% below MRP
                    </span>
                  </div>

                  <div
                    className="flex items-center justify-between text-[12px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin size={13} strokeWidth={1.5} />
                      {item.neighbourhood}
                    </span>
                    <span className="inline-flex items-center gap-1 shrink-0">
                      <ShieldCheck size={13} strokeWidth={1.5} style={{ color: "var(--accent-ink)" }} />
                      {item.sellerRating}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
