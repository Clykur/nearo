"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  MapPin,
  Minus,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { BRAND } from "@/config/brand";
import {
  CATEGORY_COLOURWAYS,
} from "@/config/categories";
import {
  COMPARISON_ROWS,
  CONDITION_GRADES,
  PROHIBITED_ITEMS,
  SAMPLE_LISTINGS,
  TRUST_SAFEGUARDS,
  VALUE_PROPOSITIONS,
} from "@/config/data";
import {
  getExperienceState,
  setActiveCategory,
  stepActiveCategory,
  subscribeExperience,
} from "@/lib/categoryStore";
import { Stage } from "@/components/Stage";
import { WaitlistForm } from "@/components/WaitlistForm";
import { CategoryCardArtwork } from "@/components/CategoryCardArtwork";
import { CustomSelect } from "@/components/CustomSelect";

function StaticParcelFallback() {
  const [idx, setIdx] = useState(getExperienceState().activeCategoryIndex);
  useEffect(() => subscribeExperience((s) => setIdx(s.activeCategoryIndex)), []);
  const cat = CATEGORY_COLOURWAYS[idx];

  return (
    <div
      className="lg:hidden only-reduced-motion-poster mx-auto w-full max-w-[280px] rounded-2xl border p-3.5 space-y-2.5"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-strong)",
      }}
    >
      <CategoryCardArtwork type={cat.iconType} className="w-full h-20" />
      <div className="min-w-0">
        <span
          className="text-[11px] font-mono-num block"
          style={{ color: "var(--accent-ink)" }}
        >
          Within 5 km · {cat.name}
        </span>
        <p className="text-[13px] font-medium truncate" style={{ color: "var(--text-primary)" }}>
          {cat.sampleItem}
        </p>
      </div>
    </div>
  );
}

export function ExperienceStages() {
  const [activeIdx, setActiveIdx] = useState(
    getExperienceState().activeCategoryIndex
  );
  const [radiusKm, setRadiusKm] = useState(3.5);
  const [nearbyCategory, setNearbyCategory] = useState("All");
  const [strictUk8, setStrictUk8] = useState(true);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const unsub = subscribeExperience((s) =>
      setActiveIdx(s.activeCategoryIndex)
    );
    try {
      const c = document.createElement("canvas");
      setHasWebGL(Boolean(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setHasWebGL(false);
    }
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (window.scrollY < window.innerHeight * 0.9) {
        if (e.key === "ArrowLeft") {
          stepActiveCategory(-1);
        } else if (e.key === "ArrowRight") {
          stepActiveCategory(1);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      unsub();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const activeCategory = CATEGORY_COLOURWAYS[activeIdx];
  const filteredListings = SAMPLE_LISTINGS.filter(
    (l) =>
      l.distanceKm <= radiusKm &&
      (nearbyCategory === "All" || l.category === nearbyCategory)
  );

  return (
    <>
      {/* 1. HERO + WAITLIST (intro) */}
      <Stage
        id="hero"
        beat="hero"
        height={135}
        back={
          <div className="h-full w-full flex items-center justify-center relative">
            {/* Coral atmospheric wash behind the hero parcel matching palette reference */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 72% 58%, rgba(255, 72, 50, 0.22), transparent 54%)",
              }}
            />
            <p
              data-velocity-text
              className="font-wdth text-[18vw] lg:text-[15vw] font-bold leading-none tracking-[-0.04em] select-none opacity-[0.06]"
              style={{ color: "var(--text-primary)" }}
            >
              {activeCategory.shortLabel}
            </p>
          </div>
        }
        front={
          <div className="h-full container-nearo flex items-center pt-16 pb-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end lg:items-center w-full">
              <div className="lg:col-span-6 space-y-3.5 sm:space-y-4 pointer-events-auto relative z-10">
                <div
                  className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] px-3 py-1 rounded-full border"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-hairline)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                  <span>
                    {BRAND.city} hyperlocal pilot · Find It Within 5 KM
                  </span>
                </div>

                <h1
                  className="font-display text-[28px] sm:text-[42px] lg:text-[50px] xl:text-[56px] font-medium leading-[1.06] tracking-[-0.025em]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Discover what you need. Sell what you don&apos;t.{" "}
                  <span style={{ color: "var(--coral)" }}>
                    All within your neighbourhood.
                  </span>
                </h1>

                <p
                  className="text-[14px] sm:text-[16px] leading-[1.55] max-w-xl"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Buy, sell, and exchange unwanted, nearly-new or unused products
                  with neighbours within 5 km. Not a fashion-resale app, not
                  classifieds spam.
                </p>

                {(!hasWebGL || reducedMotion) && <StaticParcelFallback />}

                <WaitlistForm variant="hero" inputId="hero-waitlist-email" />
              </div>

              {/* Right spacer for 3D parcel + bottom-right category switcher card */}
              <div className="lg:col-span-6 flex flex-col items-end justify-end lg:min-h-[380px] relative z-20">
                <div
                  className="pointer-events-auto w-full sm:w-[360px] rounded-2xl border p-3.5 sm:p-4 space-y-2.5 backdrop-blur-md shadow-sm"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-strong)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span
                      className="font-mono-num font-medium truncate"
                      style={{ color: "var(--accent-ink)" }}
                    >
                      0{activeIdx + 1} / 0{CATEGORY_COLOURWAYS.length} ·{" "}
                      {activeCategory.name}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepActiveCategory(-1);
                        }}
                        aria-label="Previous category parcel"
                        className="w-9 h-9 rounded-lg border inline-flex items-center justify-center cursor-pointer transition-colors hover:opacity-80 active:scale-95"
                        style={{
                          backgroundColor: "var(--bg-page)",
                          borderColor: "var(--steel)",
                          color: "var(--text-primary)",
                        }}
                      >
                        <ArrowLeft size={15} strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepActiveCategory(1);
                        }}
                        aria-label="Next category parcel"
                        className="w-9 h-9 rounded-lg border inline-flex items-center justify-center cursor-pointer transition-colors hover:opacity-80 active:scale-95"
                        style={{
                          backgroundColor: "var(--bg-page)",
                          borderColor: "var(--steel)",
                          color: "var(--text-primary)",
                        }}
                      >
                        <ArrowRight size={15} strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>

                  {/* Quick category dots */}
                  <div className="flex items-center gap-1.5">
                    {CATEGORY_COLOURWAYS.map((cat, idx) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCategory(idx)}
                        aria-label={`Select ${cat.name}`}
                        className="h-1.5 rounded-full cursor-pointer transition-[width,background-color] duration-150"
                        style={{
                          width: idx === activeIdx ? "22px" : "8px",
                          backgroundColor:
                            idx === activeIdx ? "var(--accent)" : "var(--steel)",
                        }}
                      />
                    ))}
                  </div>

                  <CategoryCardArtwork
                    type={activeCategory.iconType}
                    className="hidden sm:block w-full h-16"
                  />

                  <p
                    className="text-[14px] font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {activeCategory.sampleItem}
                  </p>
                  <div className="flex items-center justify-between text-[12px]">
                    <span
                      className="font-mono-num"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      ₹{activeCategory.samplePriceInr.toLocaleString("en-IN")} ·{" "}
                      {activeCategory.sampleCondition} ·{" "}
                      {activeCategory.typicalDistanceKm} km
                    </span>
                    <span
                      className="text-[11px] font-mono-num"
                      style={{ color: "var(--accent-ink)" }}
                    >
                      {activeCategory.savingLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* 2. PROBLEM STORY (story) */}
      <Stage
        id="story"
        beat="story"
        height={175}
        back={
          <div className="h-full container-nearo flex items-center">
            <p
              data-velocity-text
              className="font-wdth text-[16vw] lg:text-[13vw] font-bold leading-none tracking-[-0.04em] opacity-[0.07]"
              style={{ color: "var(--text-primary)" }}
            >
              WARDROBE
            </p>
          </div>
        }
        front={
          <div className="h-full container-nearo flex items-end pb-5 lg:items-center lg:pb-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div
                className="lg:col-span-6 pointer-events-auto rounded-2xl border p-4 sm:p-8 space-y-3 sm:space-y-4 backdrop-blur-md"
                style={{
                  backgroundColor: "var(--bg-nav)",
                  borderColor: "var(--border-strong)",
                }}
              >
                <p
                  className="text-[12px] font-mono-num"
                  style={{ color: "var(--accent-ink)" }}
                >
                  01 · The Problem &amp; Vision
                </p>
                <h2
                  className="font-display text-[24px] sm:text-[34px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  {BRAND.campaignLine}
                </h2>
                <p
                  className="text-[14px] sm:text-[15px] leading-[1.6]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  People buy online, and items often don&apos;t fit or match.
                  Returns mean pickup scheduling and refund delays. Meanwhile
                  someone nearby is searching for that exact product—and
                  nothing connects the two.
                </p>
                <p
                  className="text-[13px] font-medium pt-2 border-t"
                  style={{
                    borderColor: "var(--border-hairline)",
                    color: "var(--text-primary)",
                  }}
                >
                  Vision: &ldquo;{BRAND.vision}&rdquo;
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  {VALUE_PROPOSITIONS.map((vp) => (
                    <div
                      key={vp.role}
                      className="rounded-xl border p-3"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-hairline)",
                      }}
                    >
                      <span
                        className="text-[11px] font-mono-num"
                        style={{ color: "var(--accent-ink)" }}
                      >
                        {vp.role}
                      </span>
                      <p
                        className="text-[12px] font-medium mt-0.5"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {vp.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="hidden lg:block lg:col-span-6" />
            </div>
          </div>
        }
      />

      {/* 3. 8 CATEGORIES TOUR (range) */}
      <Stage
        id="categories"
        beat="range"
        height={200}
        back={
          <div className="h-full container-nearo flex items-center justify-center">
            <p
              data-velocity-text
              className="font-wdth text-[15vw] lg:text-[12vw] font-bold leading-none tracking-[-0.04em] opacity-[0.07] text-center"
              style={{ color: "var(--text-primary)" }}
            >
              6 PARCELS · 8 CATEGORIES
            </p>
          </div>
        }
        front={
          <div className="h-full container-nearo flex flex-col justify-between pt-20 pb-5 sm:pt-22 sm:pb-6">
            <div className="max-w-lg space-y-1.5 pointer-events-auto">
              <p
                className="text-[12px] font-mono-num"
                style={{ color: "var(--accent-ink)" }}
              >
                02 · Multi-category recommerce
              </p>
              <h2
                className="font-display text-[22px] sm:text-[30px] font-medium leading-[1.15]"
                style={{ color: "var(--text-primary)" }}
              >
                Six colourways covering all eight everyday categories
              </h2>
              <p
                className="text-[12px] sm:text-[13px]"
                style={{ color: "var(--text-secondary)" }}
              >
                Scroll or select any category to spin and swap the centred 3D
                parcel (Accessories and Sports &amp; Fitness ship as sticker
                variants).
              </p>
            </div>

            <div className="pointer-events-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {CATEGORY_COLOURWAYS.map((cat, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(idx)}
                    className="text-left rounded-xl border p-2.5 sm:p-3 cursor-pointer transition-colors duration-150 backdrop-blur-md space-y-2"
                    style={{
                      backgroundColor: isSelected
                        ? "var(--bg-surface)"
                        : "var(--bg-nav)",
                      borderColor: isSelected
                        ? "var(--accent)"
                        : "var(--border-hairline)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          backgroundColor: isSelected
                            ? "var(--accent)"
                            : "var(--steel)",
                        }}
                      />
                      <span
                        className="font-mono-num text-[10px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <CategoryCardArtwork
                      type={cat.iconType}
                      className="w-full h-12 sm:h-16 lg:h-20"
                    />
                    <div>
                      <p
                        className="text-[12px] sm:text-[13px] font-medium truncate"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {cat.name}
                      </p>
                      <p
                        className="text-[11px] truncate"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {cat.stickerExtra ? `+ ${cat.stickerExtra}` : cat.savingLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        }
      />

      {/* 4. FIND IT WITHIN 5 KM RADAR + BENGALURU MAP DIVE (radar, dive, deep) */}
      <Stage
        id="nearby"
        beat="map-dive"
        height={230}
        back={
          <div className="h-full container-nearo flex items-center">
            <p
              data-velocity-text
              className="font-wdth text-[16vw] lg:text-[13vw] font-bold leading-none tracking-[-0.04em] opacity-[0.08]"
              style={{ color: "var(--accent-ink)" }}
            >
              WITHIN 5 KM
            </p>
          </div>
        }
        front={
          <div className="h-full container-nearo flex items-end pb-5 lg:items-center lg:pb-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div
                className="lg:col-span-6 pointer-events-auto rounded-2xl border p-4 sm:p-7 space-y-3 sm:space-y-4 backdrop-blur-md"
                style={{
                  backgroundColor: "var(--bg-nav)",
                  borderColor: "var(--border-strong)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-[12px] font-mono-num"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    03 · {BRAND.campaignTitle}
                  </span>
                  <div className="flex items-center gap-2">
                    <CustomSelect
                      id="nearby-category-filter"
                      label="Filter by category"
                      hideLabel
                      compact
                      value={nearbyCategory}
                      onChange={setNearbyCategory}
                      className="w-40"
                      options={[
                        { value: "All", label: "All categories" },
                        { value: "Footwear", label: "Footwear" },
                        { value: "Electronics", label: "Electronics" },
                        { value: "Home & Living", label: "Home & Living" },
                        { value: "Fashion & Clothing", label: "Fashion" },
                        { value: "Sports & Fitness", label: "Sports" },
                      ]}
                    />
                    <span
                      className="font-mono-num text-[14px] font-medium inline-flex items-center gap-1"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <SlidersHorizontal size={14} strokeWidth={1.5} />
                      {radiusKm.toFixed(1)} km
                    </span>
                  </div>
                </div>

                <h2
                  className="font-display text-[22px] sm:text-[30px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Your neighbourhood, not a distant warehouse
                </h2>

                <label htmlFor="stage-radius-slider" className="sr-only">
                  Filter Bengaluru listings within kilometres
                </label>
                <input
                  id="stage-radius-slider"
                  type="range"
                  min={1.5}
                  max={5}
                  step={0.5}
                  value={radiusKm}
                  onChange={(e) => setRadiusKm(parseFloat(e.target.value))}
                  className="nearo-range"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[220px] overflow-y-auto pr-1">
                  {filteredListings.length === 0 ? (
                    <p
                      className="sm:col-span-2 text-[12px] py-3 px-3 rounded-xl border"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-hairline)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      No sample items in {nearbyCategory} within{" "}
                      {radiusKm.toFixed(1)} km — drag the slider toward 5.0 km.
                    </p>
                  ) : (
                    filteredListings.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border p-3 flex items-center justify-between gap-2"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-hairline)",
                        }}
                      >
                        <div className="min-w-0">
                          <p
                            className="text-[12px] font-medium truncate"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {item.title}
                          </p>
                          <p
                            className="text-[11px] truncate"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {item.neighbourhood} · {item.condition}
                          </p>
                        </div>
                        <span
                          className="font-mono-num text-[11px] px-2 py-0.5 rounded shrink-0"
                          style={{
                            backgroundColor: "var(--accent-soft)",
                            color: "var(--accent-ink)",
                          }}
                        >
                          {item.distanceKm.toFixed(1)} km
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="hidden lg:block lg:col-span-6" />
            </div>
          </div>
        }
      />

      {/* 5. READ THE LISTING: CONDITION GRADES + TRUST & SAFETY (read) */}
      <Stage
        id="safety"
        beat="read"
        height={220}
        back={
          <div className="h-full container-nearo flex items-center justify-end">
            <p
              data-velocity-text
              className="font-wdth text-[15vw] lg:text-[12vw] font-bold leading-none tracking-[-0.04em] opacity-[0.08]"
              style={{ color: "var(--text-primary)" }}
            >
              READ LISTING
            </p>
          </div>
        }
        front={
          <div className="h-full container-nearo flex items-end pb-5 lg:items-center lg:pb-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div
                className="lg:col-span-6 pointer-events-auto rounded-2xl border p-4 sm:p-7 space-y-3 sm:space-y-4 backdrop-blur-md"
                style={{
                  backgroundColor: "var(--bg-nav)",
                  borderColor: "var(--border-strong)",
                }}
              >
                <div className="flex items-center gap-2 text-[12px] font-mono-num" style={{ color: "var(--accent-ink)" }}>
                  <ShieldCheck size={15} strokeWidth={1.5} />
                  <span>04 · Condition grades &amp; Trust &amp; Safety</span>
                </div>

                <h2
                  className="font-display text-[22px] sm:text-[30px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Every parcel turns to reveal its structured listing sheet
                </h2>

                {/* 5 Mandatory condition grades */}
                <div className="flex flex-wrap gap-1.5">
                  {CONDITION_GRADES.map((g) => (
                    <span
                      key={g.grade}
                      className="text-[11px] font-mono-num px-2.5 py-1 rounded-md border"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-hairline)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {g.grade}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TRUST_SAFEGUARDS.slice(0, 4).map((s) => (
                    <div
                      key={s.title}
                      className="rounded-xl border p-3 space-y-1"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-hairline)",
                      }}
                    >
                      <p
                        className="text-[12px] font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {s.title}
                      </p>
                      <p
                        className="text-[11px] leading-[1.45]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {s.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div
                  className="rounded-xl border p-3 flex items-start gap-2.5 text-[11px]"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--negative)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <AlertTriangle
                    size={15}
                    strokeWidth={1.5}
                    className="shrink-0 mt-0.5"
                    style={{ color: "var(--negative)" }}
                  />
                  <span>
                    <strong style={{ color: "var(--text-primary)" }}>
                      Prohibited:
                    </strong>{" "}
                    {PROHIBITED_ITEMS.join(" · ")}.
                  </span>
                </div>
              </div>
              <div className="hidden lg:block lg:col-span-6" />
            </div>
          </div>
        }
      />

      {/* 6. SMART MATCH + NEED-IT BOARD (spot, burst, pop, match) */}
      <Stage
        id="smart-match"
        beat="smart-match"
        height={230}
        back={
          <div className="h-full container-nearo flex items-center justify-center">
            <p
              data-velocity-text
              className="font-wdth text-[18vw] lg:text-[15vw] font-bold leading-none tracking-[-0.04em] opacity-[0.07]"
              style={{ color: "var(--text-primary)" }}
            >
              SMART MATCH
            </p>
          </div>
        }
        front={
          <div className="h-full container-nearo flex items-end pb-5 lg:items-center lg:pb-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div className="hidden lg:block lg:col-span-5" />
              <div
                className="lg:col-span-7 pointer-events-auto rounded-2xl border p-4 sm:p-7 space-y-3 sm:space-y-4 backdrop-blur-md"
                style={{
                  backgroundColor: "var(--bg-nav)",
                  borderColor: "var(--border-strong)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-[12px] font-mono-num"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    05 · Smart Match &amp; Need-It board
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveCategory(activeIdx === 1 ? 2 : 1)}
                      className="text-[11px] font-mono-num px-2.5 py-1 rounded-md border cursor-pointer"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--steel)",
                        color: "var(--text-primary)",
                      }}
                    >
                      Parcel: {activeIdx === 2 ? "iPhone 15" : "Sneakers UK 8"}
                    </button>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={strictUk8}
                      onClick={() => setStrictUk8((v) => !v)}
                      className="text-[12px] px-2.5 py-1 rounded-md border cursor-pointer"
                      style={{
                        backgroundColor: strictUk8
                          ? "var(--accent-soft)"
                          : "var(--bg-surface)",
                        borderColor: strictUk8
                          ? "var(--accent)"
                          : "var(--border-hairline)",
                        color: strictUk8
                          ? "var(--accent-ink)"
                          : "var(--text-secondary)",
                      }}
                    >
                      UK 8 strict lock: {strictUk8 ? "ON" : "OFF"}
                    </button>
                  </div>
                </div>

                <h2
                  className="font-display text-[22px] sm:text-[28px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  A UK 7 shoe is never an &ldquo;exact match&rdquo; for UK 8
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {activeCategory.matchNotes.map((m) => (
                    <div
                      key={`${m.distanceKm}-${m.text}`}
                      className="rounded-xl border p-3 space-y-1"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor:
                          m.type === "Exact"
                            ? "var(--accent)"
                            : "var(--amber)",
                      }}
                    >
                      <span
                        className="font-mono-num text-[11px] font-medium"
                        style={{
                          color:
                            m.type === "Exact"
                              ? "var(--accent-ink)"
                              : "var(--amber)",
                        }}
                      >
                        {m.distanceKm.toFixed(1)} km · {m.type}
                      </span>
                      <p
                        className="text-[12px]"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {m.text}
                      </p>
                    </div>
                  ))}
                </div>

                {!strictUk8 && (
                  <p
                    className="text-[12px]"
                    style={{ color: "var(--negative)" }}
                  >
                    Excluded example: UK 7 request at 1.8 km is automatically
                    filtered out when strict variant lock is active.
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setActiveCategory(2)}
                  className="w-full text-left rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer transition-colors duration-150"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: activeIdx === 2 ? "var(--accent)" : "var(--amber)",
                  }}
                >
                  <div>
                    <span
                      className="text-[11px] font-mono-num"
                      style={{ color: "var(--amber)" }}
                    >
                      Need-It buyer post (tap to preview parcel)
                    </span>
                    <p
                      className="text-[13px] font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      iPhone 15 · 128 GB · Like New or better · Budget ₹35,000 ·
                      Within 5 km
                    </p>
                  </div>
                  <span
                    className="text-[11px] font-mono-num shrink-0"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Instant seller ping
                  </span>
                </button>
              </div>
            </div>
          </div>
        }
      />

      {/* 7. COMPARISON VS GENERIC CLASSIFIEDS (orbit, hold) */}
      <Stage
        id="compare"
        beat="compare"
        height={180}
        back={
          <div className="h-full container-nearo flex items-center">
            <p
              data-velocity-text
              className="font-wdth text-[14vw] lg:text-[11vw] font-bold leading-none tracking-[-0.04em] opacity-[0.07]"
              style={{ color: "var(--text-primary)" }}
            >
              NOT CLASSIFIEDS
            </p>
          </div>
        }
        front={
          <div className="h-full container-nearo flex items-end pb-5 lg:items-center lg:pb-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div className="hidden lg:block lg:col-span-5" />
              <div
                className="lg:col-span-7 pointer-events-auto rounded-2xl border p-4 sm:p-7 space-y-3 sm:space-y-4 backdrop-blur-md"
                style={{
                  backgroundColor: "var(--bg-nav)",
                  borderColor: "var(--border-strong)",
                }}
              >
                <p
                  className="text-[12px] font-mono-num"
                  style={{ color: "var(--accent-ink)" }}
                >
                  06 · Why not generic classifieds
                </p>
                <h2
                  className="font-display text-[22px] sm:text-[30px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Structured matching vs. bulletin-board noise
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {COMPARISON_ROWS.map((row) => (
                    <div
                      key={row.feature}
                      className="rounded-xl border p-3 space-y-1.5"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-hairline)",
                      }}
                    >
                      <p
                        className="text-[13px] font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {row.feature}
                      </p>
                      <p
                        className="text-[11px] flex items-center gap-1.5"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <Minus size={12} strokeWidth={1.5} />
                        {row.classifieds}
                      </p>
                      <p
                        className="text-[11px] flex items-center gap-1.5"
                        style={{ color: "var(--accent-ink)" }}
                      >
                        <Check size={12} strokeWidth={1.75} />
                        {row.nearo}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* 8. RESERVE & PHONE HANDOVER (reserve, phone, handover) */}
      <Stage
        id="handover"
        beat="handover"
        height={230}
        back={
          <div className="h-full container-nearo flex items-end justify-end pb-12">
            <p
              data-velocity-text
              className="font-wdth text-[12vw] lg:text-[9vw] font-bold leading-none tracking-[-0.04em] opacity-[0.04]"
              style={{ color: "var(--text-primary)" }}
            >
              HANDOVER
            </p>
          </div>
        }
        front={
          <div className="h-full container-nearo flex items-end pb-5 lg:items-center lg:pb-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div
                className="lg:col-span-5 lg:max-w-[440px] pointer-events-auto rounded-2xl border p-4 sm:p-6 space-y-3 backdrop-blur-md"
                style={{
                  backgroundColor: "var(--bg-nav)",
                  borderColor: "var(--border-strong)",
                }}
              >
                <div className="flex items-center justify-between text-[12px] font-mono-num">
                  <span style={{ color: "var(--accent-ink)" }}>
                    07 · Quick Handover
                  </span>
                  <span
                    className="inline-flex items-center gap-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Clock size={13} strokeWidth={1.5} />
                    Reserve lock · 30m hold
                  </span>
                </div>

                <h2
                  className="font-display text-[22px] sm:text-[30px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Held for one buyer. Inspected before you pay.
                </h2>

                <div className="space-y-2.5 text-[13px]">
                  {[
                    {
                      title: "1. Agree a safe public spot",
                      detail:
                        "Meet at a busy café, metro gate, or apartment visitor lobby—exact home addresses stay private.",
                    },
                    {
                      title: "2. Time-limited reservation",
                      detail:
                        "One item can never be double-sold while a buyer is walking or riding over.",
                    },
                    {
                      title: "3. Inspect, pay directly, confirm",
                      detail:
                        "Direct UPI or cash payment at launch after in-person inspection; platform payments arrive in later phases.",
                    },
                  ].map((step) => (
                    <div
                      key={step.title}
                      className="rounded-xl border p-3"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-hairline)",
                      }}
                    >
                      <p
                        className="font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {step.title}
                      </p>
                      <p
                        className="text-[12px] mt-0.5"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div
                  className="pt-2 flex items-center justify-between text-[12px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} strokeWidth={1.5} style={{ color: "var(--accent-ink)" }} />
                    {activeCategory.pickupSpot}
                  </span>
                  <a
                    href="#waitlist"
                    className="font-medium underline underline-offset-4"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    Join Bengaluru waitlist
                  </a>
                </div>
              </div>
              <div className="hidden lg:block lg:col-span-7" />
            </div>
          </div>
        }
      />
    </>
  );
}
