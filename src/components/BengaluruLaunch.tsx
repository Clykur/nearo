"use client";

import React from "react";
import { Building2, GraduationCap, MapPin, QrCode } from "lucide-react";
import { BRAND } from "@/config/brand";
import { BENGALURU_NEIGHBOURHOODS } from "@/config/data";
import { Reveal } from "./Reveal";

export function BengaluruLaunch() {
  return (
    <section
      aria-labelledby="bengaluru-heading"
      className="relative z-[5] py-12 sm:py-20 lg:py-24 border-b"
      style={{
        backgroundColor: "var(--bg-page)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="container-nearo space-y-10 sm:space-y-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-[12px] font-mono-num" style={{ color: "var(--accent-ink)" }}>
                11 · {BRAND.city} launch rollout
              </p>
              <h2
                id="bengaluru-heading"
                className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em]"
                style={{ color: "var(--text-primary)" }}
              >
                Neighbourhood by neighbourhood across {BRAND.city}
              </h2>
              <p className="text-[15px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                Hyperlocal liquidity works best when density starts close together. We
                are opening {BRAND.city} cluster by cluster, starting with dense
                residential streets, campuses, and gated apartments.
              </p>
            </div>

            <a
              href="#waitlist"
              className="inline-flex items-center justify-center h-11 px-5 rounded-xl border text-[14px] font-medium shrink-0 transition-[background-color,transform] duration-150 hover:bg-[var(--accent-soft)] active:scale-[0.98]"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              Be among the first 100
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Neighbourhood Rollout Waves */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BENGALURU_NEIGHBOURHOODS.map((area, idx) => {
              const waveOne = area.wave === "Wave 1";
              return (
                <Reveal key={area.name} delay={idx * 0.03} className="h-full">
                  <div
                    className="h-full rounded-xl border p-5 space-y-2"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: waveOne
                        ? "var(--border-strong)"
                        : "var(--border-hairline)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 text-[15px] font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        <MapPin
                          size={15}
                          strokeWidth={1.5}
                          style={{
                            color: waveOne
                              ? "var(--accent-ink)"
                              : "var(--text-muted)",
                          }}
                        />
                        {area.name}
                      </span>
                      <span
                        className="font-mono-num text-[11px] px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: waveOne
                            ? "var(--accent-soft)"
                            : "var(--bg-raised)",
                          color: waveOne
                            ? "var(--accent-ink)"
                            : "var(--text-muted)",
                        }}
                      >
                        {area.wave}
                      </span>
                    </div>
                    <p
                      className="text-[13px] leading-[1.5]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {area.focus}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Community Onboarding Channels */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Reveal delay={0.05}>
              <div
                className="rounded-xl border p-5 flex items-start gap-4"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: "var(--bg-raised)",
                    borderColor: "var(--border-hairline)",
                    color: "var(--accent-ink)",
                  }}
                >
                  <GraduationCap size={18} strokeWidth={1.5} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-[15px] font-medium" style={{ color: "var(--text-primary)" }}>
                    Campus ambassadors
                  </h3>
                  <p className="text-[13px] leading-[1.55]" style={{ color: "var(--text-secondary)" }}>
                    Student leads across Bengaluru colleges seeding textbooks, electronics,
                    and hostel gear right on campus.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div
                className="rounded-xl border p-5 flex items-start gap-4"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: "var(--bg-raised)",
                    borderColor: "var(--border-hairline)",
                    color: "var(--accent-ink)",
                  }}
                >
                  <QrCode size={18} strokeWidth={1.5} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-[15px] font-medium" style={{ color: "var(--text-primary)" }}>
                    Apartment QR onboarding
                  </h3>
                  <p className="text-[13px] leading-[1.55]" style={{ color: "var(--text-secondary)" }}>
                    Scan-to-join noticeboard codes for gated apartments so neighbours trade
                    inside their tower lobby without shipping or gate hassles.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.11}>
              <div
                className="rounded-xl border p-5 flex items-start gap-4"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--accent)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--accent)",
                    color: "var(--accent-ink)",
                  }}
                >
                  <Building2 size={18} strokeWidth={1.5} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-[15px] font-medium" style={{ color: "var(--text-primary)" }}>
                    Be among the first 100
                  </h3>
                  <p className="text-[13px] leading-[1.55]" style={{ color: "var(--text-secondary)" }}>
                    Early Bengaluru members receive founding neighbour priority when
                    their 5 km radius goes live, with zero listing fees at launch.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
