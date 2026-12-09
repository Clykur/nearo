"use client";

import React, { useState } from "react";
import { Clock, MapPin, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { SAMPLE_LISTINGS } from "@/config/data";
import { ProductArtwork } from "./ProductArtwork";

export function PhoneMockup() {
  const [activeTab, setActiveTab] = useState<"nearby" | "need-it">("nearby");
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_LISTINGS[0].id);

  const feedItems = SAMPLE_LISTINGS.slice(0, 3);
  const selectedItem =
    feedItems.find((item) => item.id === selectedId) ?? feedItems[0];

  return (
    <div className="relative mx-auto w-full max-w-[360px] lg:max-w-[400px] xl:max-w-[420px]">
      {/* Device shell */}
      <div
        className="rounded-[24px] sm:rounded-[28px] border p-2.5 sm:p-3"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-strong)",
          boxShadow: "var(--shadow-md)",
        }}
      >
        <div
          className="rounded-[20px] border overflow-hidden"
          style={{
            backgroundColor: "var(--bg-page)",
            borderColor: "var(--border-hairline)",
          }}
        >
          {/* Phone status & notch */}
          <div className="px-4 pt-3 pb-2 flex items-center justify-between text-[11px] font-mono-num" style={{ color: "var(--text-muted)" }}>
            <span>09:41</span>
            <div
              className="w-16 h-3.5 rounded-full"
              style={{ backgroundColor: "var(--bg-raised)" }}
              aria-hidden="true"
            />
            <span>5 km</span>
          </div>

          {/* Location header */}
          <div className="px-4 pb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <MapPin size={14} strokeWidth={1.5} style={{ color: "var(--accent-ink)" }} />
              <span
                className="text-[13px] font-medium truncate"
                style={{ color: "var(--text-primary)" }}
              >
                Indiranagar, Bengaluru
              </span>
            </div>
            <span
              className="inline-flex items-center gap-1 text-[11px] font-mono-num px-2 py-0.5 rounded-md border shrink-0"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
                color: "var(--text-secondary)",
              }}
            >
              <SlidersHorizontal size={11} strokeWidth={1.5} />
              Within 5 km
            </span>
          </div>

          {/* Interactive mode switcher inside phone */}
          <div className="px-4 pb-3">
            <div
              role="tablist"
              aria-label="App preview mode"
              className="grid grid-cols-2 p-1 rounded-lg border"
              style={{
                backgroundColor: "var(--bg-raised)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "nearby"}
                onClick={() => setActiveTab("nearby")}
                className="h-8 rounded-md text-[12px] font-medium cursor-pointer transition-colors duration-150"
                style={{
                  backgroundColor:
                    activeTab === "nearby" ? "var(--bg-surface)" : "transparent",
                  color:
                    activeTab === "nearby"
                      ? "var(--text-primary)"
                      : "var(--text-muted)",
                }}
              >
                Nearby feed
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "need-it"}
                onClick={() => setActiveTab("need-it")}
                className="h-8 rounded-md text-[12px] font-medium cursor-pointer transition-colors duration-150"
                style={{
                  backgroundColor:
                    activeTab === "need-it" ? "var(--bg-surface)" : "transparent",
                  color:
                    activeTab === "need-it"
                      ? "var(--text-primary)"
                      : "var(--text-muted)",
                }}
              >
                Need It board
              </button>
            </div>
          </div>

          {activeTab === "nearby" ? (
            <div className="px-3 pb-3 space-y-2">
              {feedItems.map((item) => {
                const isSelected = item.id === selectedItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className="w-full text-left p-2.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-colors duration-150"
                    style={{
                      backgroundColor: isSelected
                        ? "var(--bg-surface)"
                        : "var(--bg-raised)",
                      borderColor: isSelected
                        ? "var(--accent)"
                        : "var(--border-hairline)",
                    }}
                  >
                    <ProductArtwork type={item.iconType} className="w-12 h-12 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className="text-[13px] font-medium truncate"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {item.title}
                        </p>
                        <span
                          className="text-[11px] font-mono-num px-1.5 py-0.5 rounded shrink-0"
                          style={{
                            backgroundColor: "var(--accent-soft)",
                            color: "var(--accent-ink)",
                          }}
                        >
                          {item.distanceKm.toFixed(1)} km
                        </span>
                      </div>
                      <p
                        className="text-[11px] truncate mt-0.5"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {item.condition} · {item.variant}
                      </p>
                      <div className="mt-1 flex items-center justify-between">
                        <span
                          className="text-[13px] font-medium font-mono-num"
                          style={{ color: "var(--text-primary)" }}
                        >
                          ₹{item.priceInr.toLocaleString("en-IN")}
                        </span>
                        <span
                          className="text-[11px] inline-flex items-center gap-1"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <ShieldCheck size={12} strokeWidth={1.5} style={{ color: "var(--accent-ink)" }} />
                          OTP verified
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}

              {/* Selected handover card */}
              <div
                className="mt-2 p-3 rounded-xl border space-y-1.5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span style={{ color: "var(--text-muted)" }}>Suggested public handover</span>
                  <span
                    className="inline-flex items-center gap-1 font-mono-num"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    <Clock size={11} strokeWidth={1.5} />
                    30m hold
                  </span>
                </div>
                <p className="text-[12px] font-medium" style={{ color: "var(--text-primary)" }}>
                  {selectedItem.meetupSpot}
                </p>
                <p className="text-[11px]" style={{ color: "var(--text-secondary)" }}>
                  Inspect {selectedItem.title} in person · Pay directly via UPI
                </p>
              </div>
            </div>
          ) : (
            <div className="px-3 pb-3 space-y-2.5">
              <div
                className="p-3 rounded-xl border space-y-2"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--amber)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[11px] font-medium px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: "var(--amber-soft)",
                      color: "var(--amber)",
                    }}
                  >
                    Buyer Need It post
                  </span>
                  <span className="text-[11px] font-mono-num" style={{ color: "var(--text-muted)" }}>
                    Within 5 km
                  </span>
                </div>
                <p className="text-[13px] font-medium" style={{ color: "var(--text-primary)" }}>
                  iPhone 15 · 128 GB
                </p>
                <p className="text-[12px]" style={{ color: "var(--text-secondary)" }}>
                  Condition: Like New or better · Budget up to{" "}
                  <span className="font-mono-num font-medium" style={{ color: "var(--text-primary)" }}>
                    ₹35,000
                  </span>
                </p>
                <div
                  className="pt-2 border-t flex items-center justify-between text-[11px]"
                  style={{ borderColor: "var(--border-hairline)", color: "var(--accent-ink)" }}
                >
                  <span>1 exact match in HSR Layout</span>
                  <span className="font-mono-num">4.6 km</span>
                </div>
              </div>

              <div
                className="p-3 rounded-xl border space-y-1.5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium" style={{ color: "var(--text-primary)" }}>
                    White Court Sneakers · UK 8
                  </span>
                  <span className="text-[11px] font-mono-num" style={{ color: "var(--accent-ink)" }}>
                    1.2 km
                  </span>
                </div>
                <p className="text-[11px]" style={{ color: "var(--text-secondary)" }}>
                  New With Tags · Budget ₹3,800 · Indiranagar
                </p>
              </div>

              <div
                className="p-2.5 rounded-xl border text-center text-[12px]"
                style={{
                  backgroundColor: "var(--bg-raised)",
                  borderColor: "var(--border-hairline)",
                  color: "var(--text-secondary)",
                }}
              >
                Sellers with exact matches respond directly
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
