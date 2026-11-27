import { hasAnalyticsConsent } from "./analyticsConsent.js";

const STORAGE_KEY = "emporio_lead_attribution_v2";
const LEGACY_STORAGE_KEY = "emporio_lead_attribution_v1";
const ATTRIBUTION_TTL_MS = 24 * 60 * 60 * 1000;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

function clean(value, maxLength = 240) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function fallbackUuid() {
  const bytes = new Uint8Array(16);
  if (typeof globalThis.crypto?.getRandomValues === "function") {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Math.floor(Math.random() * 256);
    }
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function createLeadId() {
  const value = typeof globalThis.crypto?.randomUUID === "function"
    ? globalThis.crypto.randomUUID()
    : fallbackUuid();
  return UUID_PATTERN.test(value) ? value : fallbackUuid();
}

function parseStored(storage, nowMs) {
  try {
    const parsed = JSON.parse(storage?.getItem(STORAGE_KEY) || "null");
    if (
      !parsed ||
      !UUID_PATTERN.test(parsed.attribution_id || "") ||
      !Number.isFinite(Date.parse(parsed.expires_at)) ||
      Date.parse(parsed.expires_at) <= nowMs
    ) {
      storage?.removeItem?.(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function sourceFromReferrer(referrer) {
  if (!referrer) return { source: "direct", medium: "none" };
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    if (/google\./i.test(host)) return { source: "google", medium: "organic" };
    if (/bing\./i.test(host)) return { source: "bing", medium: "organic" };
    if (/facebook\.|instagram\.|tiktok\.|youtube\./i.test(host)) {
      return { source: host, medium: "social" };
    }
    return { source: host, medium: "referral" };
  } catch {
    return { source: "unknown", medium: "referral" };
  }
}

function safeReferrer(value) {
  const raw = clean(value, 300);
  if (!raw) return "";
  try {
    const url = new URL(raw);
    return `${url.origin}${url.pathname}`.slice(0, 300);
  } catch {
    return "";
  }
}

function buildTouch({ location, documentRef, now }) {
  const params = new URLSearchParams(location?.search || "");
  const referrer = safeReferrer(documentRef?.referrer);
  const inferred = sourceFromReferrer(referrer);
  const utm = Object.fromEntries(UTM_KEYS.map((key) => [key, clean(params.get(key), 100)]));
  return {
    source: utm.utm_source || inferred.source,
    medium: utm.utm_medium || inferred.medium,
    campaign: utm.utm_campaign,
    term: utm.utm_term,
    content: utm.utm_content,
    landing_path: clean(location?.pathname || "/", 240) || "/",
    referrer,
    seen_at: now,
  };
}

export function readLeadAttribution({
  location = globalThis.window?.location,
  documentRef = globalThis.document,
  storage = globalThis.window?.sessionStorage,
  now = new Date().toISOString(),
} = {}) {
  const nowMs = Date.parse(now);
  try {
    globalThis.window?.localStorage?.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    // La limpieza del identificador legado no debe bloquear la navegación.
  }
  const currentTouch = buildTouch({ location, documentRef, now });
  const stored = parseStored(storage, nowMs);
  const attribution = {
    attribution_id: stored?.attribution_id || createLeadId(),
    first_touch: stored?.first_touch || currentTouch,
    last_touch: currentTouch,
    expires_at: stored?.expires_at || new Date(nowMs + ATTRIBUTION_TTL_MS).toISOString(),
  };
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // La atribución sigue funcionando en memoria si el navegador bloquea storage.
  }
  return attribution;
}

export function createLeadSubmissionContext(options = {}) {
  const context = { lead_id: createLeadId() };
  return hasAnalyticsConsent() ? { ...context, ...readLeadAttribution(options) } : context;
}

export { ATTRIBUTION_TTL_MS, LEGACY_STORAGE_KEY, STORAGE_KEY, UUID_PATTERN };
