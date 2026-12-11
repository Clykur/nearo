export type AnalyticsEventName =
  | "page_view"
  | "waitlist_cta_click"
  | "waitlist_form_start"
  | "waitlist_submit_success"
  | "waitlist_submit_error";

export type DeviceCategory = "mobile" | "tablet" | "desktop";

export interface CampaignAttribution {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  referrerHost?: string;
}

export interface AnalyticsPayload {
  event: AnalyticsEventName;
  deviceCategory: DeviceCategory;
  attribution: CampaignAttribution;
  properties: Record<string, string | number | boolean>;
  timestamp: string;
}

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, unknown>
    ) => void;
    va?: (
      type: "event",
      params: { name: string; data?: Record<string, string | number | boolean> }
    ) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function getDeviceCategory(width?: number): DeviceCategory {
  const vw =
    typeof width === "number"
      ? width
      : typeof window !== "undefined"
      ? window.innerWidth
      : 1440;
  if (vw < 768) return "mobile";
  if (vw < 1024) return "tablet";
  return "desktop";
}

export function readCampaignAttribution(): CampaignAttribution {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const sanitizeParam = (key: string) =>
    params.get(key)?.trim().slice(0, 40) || undefined;

  let referrerHost: string | undefined;
  if (document.referrer) {
    try {
      const refUrl = new URL(document.referrer);
      if (refUrl.hostname && refUrl.hostname !== window.location.hostname) {
        referrerHost = refUrl.hostname.slice(0, 60);
      }
    } catch {
      referrerHost = undefined;
    }
  }

  return {
    utmSource: sanitizeParam("utm_source"),
    utmMedium: sanitizeParam("utm_medium"),
    utmCampaign: sanitizeParam("utm_campaign"),
    referrerHost,
  };
}

export function formatWaitlistSource(baseSource: "Hero" | "CTA"): string {
  const attr = readCampaignAttribution();
  const tag = attr.utmSource || attr.referrerHost;
  if (!tag) return baseSource;
  const cleanTag = tag.replace(/[^a-zA-Z0-9._-]/g, "");
  return `${baseSource} (${cleanTag})`.slice(0, 64);
}

/**
 * Waitlist Conversion Rate = (Successful Registrations / Unique Visitors) * 100
 */
export function calculateWaitlistConversionRate(
  successfulRegistrations: number,
  uniqueVisitors: number
): number {
  if (!Number.isFinite(uniqueVisitors) || uniqueVisitors <= 0) return 0;
  if (!Number.isFinite(successfulRegistrations) || successfulRegistrations <= 0) {
    return 0;
  }
  return Number(((successfulRegistrations / uniqueVisitors) * 100).toFixed(2));
}

export function trackEvent(
  event: AnalyticsEventName,
  properties: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === "undefined") return;

  const attribution = readCampaignAttribution();
  const deviceCategory = getDeviceCategory();

  const detail: AnalyticsPayload = {
    event,
    deviceCategory,
    attribution,
    properties,
    timestamp: new Date().toISOString(),
  };

  try {
    window.dispatchEvent(new CustomEvent("nearo:analytics", { detail }));

    if (typeof window.gtag === "function") {
      window.gtag("event", event, {
        device_category: deviceCategory,
        utm_source: attribution.utmSource,
        utm_medium: attribution.utmMedium,
        utm_campaign: attribution.utmCampaign,
        referrer_host: attribution.referrerHost,
        ...properties,
      });
    }

    if (typeof window.va === "function") {
      window.va("event", {
        name: event,
        data: {
          deviceCategory,
          ...(attribution.utmSource ? { utmSource: attribution.utmSource } : {}),
          ...(attribution.utmCampaign
            ? { utmCampaign: attribution.utmCampaign }
            : {}),
          ...properties,
        },
      });
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event,
        deviceCategory,
        ...attribution,
        ...properties,
      });
    }
  } catch {
    // Analytics must never interrupt user journeys
  }
}
