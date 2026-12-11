"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Minus,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { BRAND } from "@/config/brand";
import { CATEGORY_COLOURWAYS } from "@/config/categories";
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
  setSmartMatchCategory,
  stepActiveCategory,
  subscribeExperience,
} from "@/lib/categoryStore";
import { trackEvent } from "@/lib/analytics";
import { Stage } from "@/components/Stage";
import { WaitlistForm } from "@/components/WaitlistForm";
import { CategoryCardArtwork } from "@/components/CategoryCardArtwork";
import { CustomSelect } from "@/components/CustomSelect";

const RADIUS_PRESETS = [1.5, 2.5, 3.5, 5.0] as const;

const STAGE_CARD_STYLE: React.CSSProperties = {
  backgroundColor: "var(--bg-card)",
  borderColor: "var(--border-strong)",
  boxShadow: "var(--shadow-md)",
};

function StaticParcelFallback() {
  const [idx, setIdx] = useState(getExperienceState().activeCategoryIndex);
  useEffect(() => subscribeExperience((s) => setIdx(s.activeCategoryIndex)), []);
  const cat = CATEGORY_COLOURWAYS[idx];

  return (
    <div
      className="lg:hidden mx-auto w-full max-w-[300px] rounded-2xl border p-3.5 space-y-2.5"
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
        <p
          className="text-[13px] font-medium truncate"
          style={{ color: "var(--text-primary)" }}
        >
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
  const [smartMatchIdx, setSmartMatchIdx] = useState<1 | 2>(
    getExperienceState().smartMatchIndex
  );
  const [radiusKm, setRadiusKm] = useState(3.5);
  const [nearbyCategory, setNearbyCategory] = useState("All");
  const [strictUk8, setStrictUk8] = useState(true);
  const [selectedGradeIdx, setSelectedGradeIdx] = useState(1);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const unsub = subscribeExperience((s) => {
      setActiveIdx(s.activeCategoryIndex);
      setSmartMatchIdx(s.smartMatchIndex);
    });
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
  const smartMatchCategory = CATEGORY_COLOURWAYS[smartMatchIdx];
  const selectedGrade = CONDITION_GRADES[selectedGradeIdx] ?? CONDITION_GRADES[1];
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
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 72% 58%, rgba(255, 72, 50, 0.2), transparent 54%)",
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
          <div className="pt-16 pb-8 lg:py-0 lg:pt-16 lg:pb-6 lg:h-full container-nearo lg:flex lg:items-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start lg:items-center w-full">
              {/* Mobile/Tablet dedicated visual showcase window above hero copy so 3D parcel never covers text */}
              <div className="lg:hidden w-full pt-2">
                {hasWebGL && !reducedMotion ? (
                  <div
                    className="h-[185px] sm:h-[210px] w-full"
                    aria-hidden="true"
                  />
                ) : (
                  <StaticParcelFallback />
                )}
              </div>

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
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--accent)" }}
                    aria-hidden="true"
                  />
                  <span>
                    Upcoming in {BRAND.city} · {BRAND.campaignTitle}
                  </span>
                </div>

                <h1
                  className="font-display text-[26px] min-[375px]:text-[30px] sm:text-[42px] lg:text-[48px] xl:text-[54px] font-medium leading-[1.08] tracking-[-0.025em]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Discover what you need. Sell what you don&apos;t.{" "}
                  <span style={{ color: "var(--accent-ink)" }}>
                    All within your neighbourhood.
                  </span>
                </h1>

                <p
                  className="text-[14px] sm:text-[16px] leading-[1.55] max-w-xl"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Buy, sell, and exchange unwanted, nearly new products with
                  neighbours within 5 km, with structured condition grades, exact
                  variant matching, and safe public handovers.
                </p>

                <WaitlistForm variant="hero" inputId="hero-waitlist-email" />
              </div>

              {/* Right spacer for 3D parcel + category switcher card */}
              <div className="lg:col-span-6 flex flex-col items-stretch sm:items-start lg:items-end justify-end lg:min-h-[380px] relative z-20">
                <div
                  className="pointer-events-auto w-full sm:w-[380px] rounded-2xl border p-3.5 sm:p-4 space-y-2 backdrop-blur-md"
                  style={STAGE_CARD_STYLE}
                >
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span
                      className="font-mono-num font-medium truncate"
                      style={{ color: "var(--accent-ink)" }}
                    >
                      {String(activeIdx + 1).padStart(2, "0")} /{" "}
                      {String(CATEGORY_COLOURWAYS.length).padStart(2, "0")} ·{" "}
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

                  {/* Quick category dots with accessible tap targets */}
                  <div className="flex items-center gap-0.5" role="group" aria-label="Choose preview category">
                    {CATEGORY_COLOURWAYS.map((cat, idx) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCategory(idx)}
                        aria-label={`Select ${cat.name}`}
                        aria-pressed={idx === activeIdx}
                        className="min-h-[28px] min-w-[24px] px-1 cursor-pointer flex items-center justify-center"
                      >
                        <span
                          className="block h-1.5 rounded-full transition-[width,background-color] duration-150"
                          style={{
                            width: idx === activeIdx ? "20px" : "8px",
                            backgroundColor:
                              idx === activeIdx ? "var(--accent)" : "var(--steel)",
                          }}
                        />
                      </button>
                    ))}
                  </div>

                  <CategoryCardArtwork
                    type={activeCategory.iconType}
                    className="hidden sm:block w-full h-14"
                  />

                  <p
                    className="text-[14px] font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {activeCategory.sampleItem}
                  </p>
                  <div className="flex items-center justify-between gap-2 text-[11.5px] sm:text-[12px]">
                    <span
                      className="font-mono-num truncate"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      ₹{activeCategory.samplePriceInr.toLocaleString("en-IN")} ·{" "}
                      {activeCategory.sampleCondition} ·{" "}
                      {activeCategory.typicalDistanceKm.toFixed(1)} km
                    </span>
                    <span
                      className="text-[11px] font-mono-num whitespace-nowrap shrink-0"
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
        className="scroll-mt-20"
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
          <div className="pt-[30svh] sm:pt-[29svh] pb-8 lg:py-0 lg:h-full container-nearo lg:flex lg:items-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div
                className="lg:col-span-6 lg:max-h-[calc(100svh-5.5rem)] lg:overflow-y-auto pointer-events-auto rounded-2xl border p-4 sm:p-7 space-y-3 sm:space-y-4 backdrop-blur-md"
                style={STAGE_CARD_STYLE}
              >
                <p
                  className="text-[12px] font-mono-num"
                  style={{ color: "var(--accent-ink)" }}
                >
                  01 · Why Nearo exists
                </p>
                <h2
                  className="font-display text-[22px] sm:text-[32px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  {BRAND.campaignLine}
                </h2>
                <p
                  className="text-[14px] sm:text-[15px] leading-[1.6]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Online orders often miss the mark on fit or feel. Return
                  pickups and refund loops take days, so unworn items stay
                  tucked away while someone a few streets over is searching for
                  that exact product.
                </p>
                <p
                  className="text-[13px] font-medium pt-2.5 border-t"
                  style={{
                    borderColor: "var(--border-hairline)",
                    color: "var(--text-primary)",
                  }}
                >
                  Vision: &ldquo;{BRAND.vision}&rdquo;
                </p>
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2.5 pt-1">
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
                        className="text-[12.5px] font-medium mt-0.5 leading-[1.35]"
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
        className="scroll-mt-20"
        back={
          <div className="h-full container-nearo flex items-center justify-center">
            <p
              data-velocity-text
              className="font-wdth text-[15vw] lg:text-[12vw] font-bold leading-none tracking-[-0.04em] opacity-[0.07] text-center"
              style={{ color: "var(--text-primary)" }}
            >
              8 CATEGORIES
            </p>
          </div>
        }
        front={
          <div className="pt-[29svh] sm:pt-[28svh] pb-8 lg:pt-20 lg:pb-6 lg:h-full container-nearo flex flex-col justify-between gap-4 sm:gap-5">
            <div className="max-w-lg space-y-2 pointer-events-auto max-lg:rounded-2xl max-lg:border max-lg:border-[var(--border-hairline)] max-lg:bg-[var(--bg-card)] max-lg:p-4 max-lg:backdrop-blur-md">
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
                Eight everyday categories, matched nearby
              </h2>
              <p
                className="text-[13.5px] leading-[1.55]"
                style={{ color: "var(--text-secondary)" }}
              >
                From wrong-size footwear and unworn fashion to electronics,
                kitchen gear, textbooks, and kids&apos; essentials—select a
                category to preview sample local listings.
              </p>
            </div>

            <div className="pointer-events-auto grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CATEGORY_COLOURWAYS.map((cat, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(idx)}
                    aria-pressed={isSelected}
                    className="text-left rounded-xl border p-2.5 sm:p-3 cursor-pointer transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 backdrop-blur-md space-y-2"
                    style={{
                      backgroundColor: isSelected
                        ? "var(--bg-surface)"
                        : "var(--bg-card)",
                      borderColor: isSelected
                        ? "var(--accent)"
                        : "var(--border-hairline)",
                      boxShadow: isSelected ? "var(--shadow-sm)" : "none",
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
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <CategoryCardArtwork
                      type={cat.iconType}
                      className="w-full h-12 sm:h-14 lg:h-14"
                    />
                    <div className="min-w-0">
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
                        {cat.stickerExtra ?? cat.savingLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        }
      />

      {/* 4. FIND IT WITHIN 5 KM RADAR + BENGALURU MAP DIVE */}
      <Stage
        id="nearby"
        beat="map-dive"
        height={145}
        className="scroll-mt-20"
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
          <div className="pt-[26svh] sm:pt-[25svh] pb-6 lg:py-0 lg:h-full container-nearo lg:flex lg:items-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div
                className="lg:col-span-6 lg:max-h-[calc(100svh-5.5rem)] lg:overflow-y-auto pointer-events-auto rounded-2xl border p-4 sm:p-6 space-y-3 sm:space-y-3.5 backdrop-blur-md"
                style={STAGE_CARD_STYLE}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <span
                    className="text-[12px] font-mono-num"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    03 · {BRAND.campaignTitle}
                  </span>
                  <div className="flex items-center justify-between sm:justify-end gap-2.5">
                    <CustomSelect
                      id="nearby-category-filter"
                      label="Filter by category"
                      hideLabel
                      compact
                      value={nearbyCategory}
                      onChange={setNearbyCategory}
                      className="min-w-0 flex-1 sm:flex-none sm:w-44"
                      options={[
                        { value: "All", label: "All categories" },
                        { value: "Fashion & Clothing", label: "Fashion" },
                        { value: "Footwear", label: "Footwear" },
                        { value: "Electronics", label: "Electronics" },
                        { value: "Accessories", label: "Accessories" },
                        { value: "Home & Living", label: "Home & Living" },
                        { value: "Books & Education", label: "Books" },
                        { value: "Sports & Fitness", label: "Sports" },
                        { value: "Kids & Baby", label: "Kids & Baby" },
                      ]}
                    />
                    <span
                      className="font-mono-num text-[14px] font-medium inline-flex items-center gap-1 shrink-0"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <SlidersHorizontal size={14} strokeWidth={1.5} />
                      {radiusKm.toFixed(1)} km
                    </span>
                  </div>
                </div>

                <h2
                  className="font-display text-[22px] sm:text-[28px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Your neighbourhood, not a distant warehouse
                </h2>
                <p
                  className="text-[13px] leading-[1.5]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Preview how verified items will be sorted within walking or
                  short-ride distance. Filter sample listings by radius or
                  category.
                </p>

                <div className="space-y-2">
                  <label htmlFor="stage-radius-slider" className="sr-only">
                    Filter nearby listings within kilometres
                  </label>
                  <div className="min-h-[32px] flex items-center">
                    <input
                      id="stage-radius-slider"
                      type="range"
                      min={1.5}
                      max={5}
                      step={0.5}
                      value={radiusKm}
                      onChange={(e) => setRadiusKm(parseFloat(e.target.value))}
                      aria-valuetext={`Within ${radiusKm.toFixed(1)} kilometres`}
                      className="nearo-range"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {RADIUS_PRESETS.map((preset) => {
                        const active = Math.abs(radiusKm - preset) < 0.01;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setRadiusKm(preset)}
                            className="min-h-[36px] px-2.5 rounded-md border text-[11px] font-mono-num cursor-pointer transition-colors duration-150"
                            style={{
                              backgroundColor: active
                                ? "var(--accent-soft)"
                                : "var(--bg-surface)",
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
                    <span
                      className="text-[11px] font-mono-num"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Sample preview · {filteredListings.length} of{" "}
                      {SAMPLE_LISTINGS.length} nearby
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                      {radiusKm.toFixed(1)} km. Select 5.0 km or switch category.
                    </p>
                  ) : (
                    filteredListings.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border p-3 flex items-center justify-between gap-2.5"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-hairline)",
                        }}
                      >
                        <div className="min-w-0">
                          <p
                            className="text-[12.5px] font-medium truncate"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {item.title}
                          </p>
                          <p
                            className="text-[11px] truncate"
                            style={{ color: "var(--text-muted)" }}
                          >
                            ₹{item.priceInr.toLocaleString("en-IN")} ·{" "}
                            {item.neighbourhood}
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

      {/* 5. READ THE LISTING: CONDITION GRADES + TRUST & SAFETY */}
      <Stage
        id="safety"
        beat="read"
        height={220}
        className="scroll-mt-20"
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
          <div className="pt-[30svh] sm:pt-[29svh] pb-8 lg:py-0 lg:h-full container-nearo lg:flex lg:items-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div
                className="lg:col-span-6 lg:max-h-[calc(100svh-5.5rem)] lg:overflow-y-auto pointer-events-auto rounded-2xl border p-4 sm:p-6 space-y-3 backdrop-blur-md"
                style={STAGE_CARD_STYLE}
              >
                <div
                  className="flex items-center gap-2 text-[12px] font-mono-num"
                  style={{ color: "var(--accent-ink)" }}
                >
                  <ShieldCheck size={15} strokeWidth={1.5} />
                  <span>04 · Trust, safety &amp; condition grades</span>
                </div>

                <h2
                  className="font-display text-[22px] sm:text-[28px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Structured condition grades and safe public handovers
                </h2>
                <p
                  className="text-[13px] leading-[1.5]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Every listing declares an honest condition grade upfront, keeps
                  your home address private, and locks reservations for one buyer
                  at a time.
                </p>

                {/* 5 Mandatory condition grades with interactive definition */}
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Condition grade definitions">
                    {CONDITION_GRADES.map((g, idx) => {
                      const active = idx === selectedGradeIdx;
                      return (
                        <button
                          key={g.grade}
                          type="button"
                          onClick={() => setSelectedGradeIdx(idx)}
                          aria-pressed={active}
                          className="text-[11px] font-mono-num px-2.5 py-1.5 rounded-md border cursor-pointer transition-colors duration-150"
                          style={{
                            backgroundColor: active
                              ? "var(--accent-soft)"
                              : "var(--bg-surface)",
                            borderColor: active
                              ? "var(--accent)"
                              : "var(--border-hairline)",
                            color: active
                              ? "var(--accent-ink)"
                              : "var(--text-primary)",
                          }}
                        >
                          {g.grade}
                        </button>
                      );
                    })}
                  </div>
                  <p
                    className="text-[12px] leading-[1.45]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <strong style={{ color: "var(--text-primary)" }}>
                      {selectedGrade.grade}:
                    </strong>{" "}
                    {selectedGrade.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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

                {/* Remaining 3 safeguards shown cleanly so nothing is omitted */}
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-0.5 text-[11.5px]">
                  {TRUST_SAFEGUARDS.slice(4).map((s) => (
                    <span
                      key={s.title}
                      className="inline-flex items-center gap-1.5"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <CheckCircle2
                        size={13}
                        strokeWidth={1.75}
                        className="shrink-0"
                        style={{ color: "var(--accent-ink)" }}
                      />
                      {s.title}
                    </span>
                  ))}
                </div>

                <div
                  className="rounded-xl border p-3 flex items-start gap-2.5 text-[11.5px]"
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

      {/* 6. SMART MATCH + NEED IT BOARD */}
      <Stage
        id="smart-match"
        beat="smart-match"
        height={220}
        className="scroll-mt-20"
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
          <div className="pt-[30svh] sm:pt-[29svh] pb-8 lg:py-0 lg:h-full container-nearo lg:flex lg:items-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div className="hidden lg:block lg:col-span-5" />
              <div
                className="lg:col-span-7 lg:max-h-[calc(100svh-5.5rem)] lg:overflow-y-auto pointer-events-auto rounded-2xl border p-4 sm:p-6 space-y-3 sm:space-y-3.5 backdrop-blur-md"
                style={STAGE_CARD_STYLE}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span
                    className="text-[12px] font-mono-num"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    05 · Smart Match &amp; Need It board
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSmartMatchCategory(smartMatchIdx === 1 ? 2 : 1)}
                      className="text-[11px] font-mono-num px-2.5 py-1.5 rounded-md border cursor-pointer transition-colors hover:opacity-85"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--steel)",
                        color: "var(--text-primary)",
                      }}
                    >
                      Example: {smartMatchIdx === 2 ? "iPhone 15" : "Sneakers UK 8"}
                    </button>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={strictUk8}
                      onClick={() => setStrictUk8((v) => !v)}
                      className="text-[12px] px-2.5 py-1.5 rounded-md border cursor-pointer transition-colors"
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
                      Strict variant lock: {strictUk8 ? "ON" : "OFF"}
                    </button>
                  </div>
                </div>

                <h2
                  className="font-display text-[22px] sm:text-[28px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  {smartMatchIdx === 2
                    ? "A 64 GB phone is never an \u201cexact match\u201d for 128 GB"
                    : "A UK 7 shoe is never an \u201cexact match\u201d for UK 8"}
                </h2>
                <p
                  className="text-[13px] leading-[1.5]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Hard filters lock category, model, size, budget, and 5 km
                  distance before ranking nearby buyers, or let buyers post what
                  they want on the Need It board.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {smartMatchCategory.matchNotes.map((m) => (
                    <div
                      key={`${m.distanceKm}-${m.text}`}
                      className="rounded-xl border p-3 space-y-1"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor:
                          m.type === "Exact"
                            ? "var(--accent)"
                            : "var(--border-strong)",
                      }}
                    >
                      <span
                        className="font-mono-num text-[11px] font-medium"
                        style={{
                          color:
                            m.type === "Exact"
                              ? "var(--accent-ink)"
                              : "var(--text-secondary)",
                        }}
                      >
                        {m.distanceKm.toFixed(1)} km · {m.type}
                      </span>
                      <p
                        className="text-[12px] leading-[1.45]"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {m.text}
                      </p>
                    </div>
                  ))}
                </div>

                {strictUk8 ? (
                  <p
                    className="text-[12px] px-3 py-2 rounded-lg border flex items-center gap-2"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-hairline)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <Check
                      size={14}
                      strokeWidth={1.75}
                      className="shrink-0"
                      style={{ color: "var(--positive)" }}
                    />
                    <span>
                      {smartMatchIdx === 2
                        ? "Excluded automatically: 64 GB request at 1.8 km is filtered out before ranking."
                        : "Excluded automatically: UK 7 buyer at 1.8 km is filtered out before ranking."}
                    </span>
                  </p>
                ) : (
                  <p
                    className="text-[12px] px-3 py-2 rounded-lg border flex items-center gap-2"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--negative)",
                      color: "var(--negative)",
                    }}
                  >
                    <AlertTriangle
                      size={14}
                      strokeWidth={1.75}
                      className="shrink-0"
                    />
                    <span>
                      {smartMatchIdx === 2
                        ? "Without strict lock: 64 GB mismatch at 1.8 km would mix into your buyer feed."
                        : "Without strict lock: UK 7 mismatch at 1.8 km would mix into your buyer feed."}
                    </span>
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setSmartMatchCategory(smartMatchIdx === 2 ? 1 : 2)}
                  className="w-full text-left rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer transition-colors duration-150"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor:
                      smartMatchIdx === 2 ? "var(--accent)" : "var(--border-strong)",
                  }}
                >
                  <div className="space-y-0.5">
                    <span
                      className="text-[11px] font-mono-num block"
                      style={{ color: "var(--accent-ink)" }}
                    >
                      Need It buyer request · Tap to switch preview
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
                    Instant seller ping →
                  </span>
                </button>
              </div>
            </div>
          </div>
        }
      />

      {/* 7. COMPARISON VS GENERIC CLASSIFIEDS */}
      <Stage
        id="compare"
        beat="compare"
        height={180}
        className="scroll-mt-20"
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
          <div className="pt-[30svh] sm:pt-[29svh] pb-8 lg:py-0 lg:h-full container-nearo lg:flex lg:items-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div className="hidden lg:block lg:col-span-5" />
              <div
                className="lg:col-span-7 lg:max-h-[calc(100svh-5.5rem)] lg:overflow-y-auto pointer-events-auto rounded-2xl border p-4 sm:p-6 space-y-3 sm:space-y-4 backdrop-blur-md"
                style={STAGE_CARD_STYLE}
              >
                <p
                  className="text-[12px] font-mono-num"
                  style={{ color: "var(--accent-ink)" }}
                >
                  06 · Why not generic classifieds
                </p>
                <h2
                  className="font-display text-[22px] sm:text-[28px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Structured matching vs. bulletin board noise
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
                        className="text-[11.5px] leading-[1.4] flex items-start gap-1.5"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <Minus
                          size={13}
                          strokeWidth={1.5}
                          className="shrink-0 mt-0.5"
                        />
                        <span>{row.classifieds}</span>
                      </p>
                      <p
                        className="text-[11.5px] leading-[1.4] flex items-start gap-1.5"
                        style={{ color: "var(--accent-ink)" }}
                      >
                        <Check
                          size={13}
                          strokeWidth={1.75}
                          className="shrink-0 mt-0.5"
                        />
                        <span>{row.nearo}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* 8. RESERVE & PHONE HANDOVER */}
      <Stage
        id="handover"
        beat="handover"
        height={220}
        className="scroll-mt-20"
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
          <div className="pt-[30svh] sm:pt-[29svh] pb-10 lg:py-0 lg:h-full container-nearo lg:flex lg:items-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
              <div
                className="lg:col-span-5 lg:max-w-[440px] lg:max-h-[calc(100svh-5.5rem)] lg:overflow-y-auto pointer-events-auto rounded-2xl border p-4 sm:p-6 space-y-3 backdrop-blur-md"
                style={STAGE_CARD_STYLE}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono-num">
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
                  className="font-display text-[22px] sm:text-[28px] font-medium leading-[1.15]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Held for one buyer. Inspected before you pay.
                </h2>

                <div className="space-y-2.5 text-[13px]">
                  {[
                    {
                      title: "1. Agree a safe public spot",
                      detail:
                        "Meet at a busy café, metro gate, or apartment visitor lobby. Exact home addresses stay private.",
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
                        className="text-[12px] mt-0.5 leading-[1.45]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div
                  className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[12px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      size={13}
                      strokeWidth={1.5}
                      className="shrink-0"
                      style={{ color: "var(--accent-ink)" }}
                    />
                    Sample meetup: {activeCategory.pickupSpot}
                  </span>
                  <a
                    href="#waitlist"
                    onClick={() =>
                      trackEvent("waitlist_cta_click", {
                        location: "handover_link",
                      })
                    }
                    className="inline-flex items-center gap-1 min-h-[36px] font-medium underline underline-offset-4"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    Join the waitlist
                    <ArrowRight size={13} strokeWidth={1.75} />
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
