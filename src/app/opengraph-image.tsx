import { ImageResponse } from "next/og";
import { BRAND } from "@/config/brand";

export const alt = `${BRAND.name} — ${BRAND.campaignTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#eef0f3",
          color: "#17191c",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg width="56" height="56" viewBox="0 0 100 100" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M50 10C27.91 10 10 27.91 10 50c0 18.6 12.69 34.23 29.9 38.72L40 98l30.8-22.4C82.4 68.5 90 55.9 90 42c0-17.67-17.91-32-40-32ZM31 27v44c0 2.5 2 4.5 4.5 4.5h7V49.5l19 21.5c1.5 1.7 3.8 2.5 6.5 2.5V29.5c0-2.5-2-4.5-4.5-4.5h-7v24.5L37.5 28c-1.5-1.7-3.8-2-6.5-2Z"
                fill="#ff4832"
              />
            </svg>
            <span
              style={{
                fontSize: "34px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              {BRAND.name}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "#ffffff",
              border: "2px solid rgba(23,25,28,0.12)",
              fontSize: "20px",
              fontWeight: 600,
              color: "#d42b16",
            }}
          >
            {`Pre-Launch Waitlist · ${BRAND.city}`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              gap: "16px",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            <span>Find it within</span>
            <span style={{ color: "#ff4832" }}>{`${BRAND.radiusKm} km.`}</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              lineHeight: 1.4,
              color: "#434a53",
            }}
          >
            {`${BRAND.tagline} Structured condition grades, exact variant matching, and safe public handovers.`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(23,25,28,0.1)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#57606a",
          }}
        >
          <span>8 Everyday Categories · Indiranagar · Koramangala · HSR Layout</span>
          <span style={{ color: "#17191c", fontWeight: 600 }}>nearo</span>
        </div>
      </div>
    ),
    size
  );
}
