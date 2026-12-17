// First-touch traffic attribution.
// Records where a visitor came from (UTM parameters, ad click ids, external
// referrer) so a lead can later be tied to the campaign that produced it.
// Stored first-party in localStorage for 30 days; no third-party calls.

export interface Attribution {
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
  clickId: string;
  referrer: string;
  landingPath: string;
  capturedAt: string;
}

const KEY = "attribution_v1";
const TTL_MS = 30 * 24 * 60 * 60 * 1000;
const CLICK_ID_SOURCES: Record<string, string> = {
  gclid: "google",
  fbclid: "facebook",
  li_fat_id: "linkedin",
  msclkid: "bing",
};

const clip = (v: string | null | undefined, max = 200) =>
  (v ?? "").trim().slice(0, max);

const read = (): Attribution | null => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Attribution;
    if (Date.now() - new Date(parsed.capturedAt).getTime() > TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
};

const externalReferrer = (): string => {
  if (!document.referrer) return "";
  try {
    const url = new URL(document.referrer);
    return url.hostname === window.location.hostname ? "" : url.hostname;
  } catch {
    return "";
  }
};

/**
 * Call once on app start. Keeps the first recorded touch, and replaces it only
 * when the visitor arrives with fresh campaign parameters.
 */
export const captureAttribution = (): void => {
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = clip(params.get("utm_source"));
    const clickParam = Object.keys(CLICK_ID_SOURCES).find((p) => params.get(p));
    const clickId = clickParam ? clip(params.get(clickParam)) : "";
    const hasCampaign = Boolean(utmSource || clickId);
    const referrer = externalReferrer();
    const existing = read();

    if (existing && !hasCampaign) return;
    const attribution: Attribution = {
      source:
        utmSource ||
        (clickParam ? CLICK_ID_SOURCES[clickParam] : "") ||
        referrer ||
        "direct",
      medium:
        clip(params.get("utm_medium")) ||
        (clickParam ? "paid" : referrer ? "referral" : "none"),
      campaign: clip(params.get("utm_campaign")),
      term: clip(params.get("utm_term")),
      content: clip(params.get("utm_content")),
      clickId,
      referrer,
      landingPath: clip(window.location.pathname, 300),
      capturedAt: new Date().toISOString(),
    };
    localStorage.setItem(KEY, JSON.stringify(attribution));
  } catch {
    /* storage unavailable */
  }
};

export const getAttribution = (): Attribution | null => read();
