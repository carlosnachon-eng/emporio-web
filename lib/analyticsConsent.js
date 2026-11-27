export const ANALYTICS_CONSENT_KEY = "emporio_analytics_consent_v1";
export const ANALYTICS_CONSENT_EVENT = "emporio:analytics-consent-changed";

const ALLOWED_VALUES = new Set(["accepted", "rejected"]);

export function readAnalyticsConsent() {
  if (typeof window === "undefined") return "unknown";
  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return ALLOWED_VALUES.has(value) ? value : "unknown";
  } catch {
    return "unknown";
  }
}

export function hasAnalyticsConsent() {
  return readAnalyticsConsent() === "accepted";
}

function deleteAnalyticsCookies() {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, ".emporioinmobiliario.com.mx"];
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_")) return;
    domains.forEach((domain) => {
      const domainPart = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; Max-Age=0; path=/${domainPart}; SameSite=Lax`;
    });
  });
}

export function saveAnalyticsConsent(value) {
  if (typeof window === "undefined" || !ALLOWED_VALUES.has(value)) return false;
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
  } catch {
    return false;
  }
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: value === "accepted" ? "granted" : "denied",
    });
  }
  if (value === "rejected") deleteAnalyticsCookies();
  window.dispatchEvent(new CustomEvent(ANALYTICS_CONSENT_EVENT, { detail: { value } }));
  return true;
}
