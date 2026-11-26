import crypto from "node:crypto";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const LIFECYCLE_STAGES = new Set(["conversation_started", "qualified", "closed_won", "closed_lost"]);

function clean(value, maxLength = 240) {
  const normalized = String(value || "").normalize("NFKC").trim();
  return normalized ? normalized.slice(0, maxLength) : null;
}

function cleanTouch(value) {
  if (!value || typeof value !== "object") return null;
  const landingPath = clean(value.landing_path, 240);
  const seenAt = clean(value.seen_at, 40);
  if (!landingPath?.startsWith("/") || !seenAt || Number.isNaN(Date.parse(seenAt))) return null;
  return {
    source: clean(value.source, 100),
    medium: clean(value.medium, 100),
    campaign: clean(value.campaign, 100),
    term: clean(value.term, 100),
    content: clean(value.content, 100),
    landing_path: landingPath,
    referrer: clean(value.referrer, 300),
    seen_at: new Date(seenAt).toISOString(),
  };
}

export function prepareLeadEnvelope(payload = {}) {
  const proposedLeadId = clean(payload.lead_id, 36);
  const proposedAttributionId = clean(payload.attribution_id, 36);
  return Object.freeze({
    leadId: UUID_PATTERN.test(proposedLeadId || "") ? proposedLeadId : crypto.randomUUID(),
    attributionId: UUID_PATTERN.test(proposedAttributionId || "") ? proposedAttributionId : null,
    firstTouch: cleanTouch(payload.first_touch),
    lastTouch: cleanTouch(payload.last_touch),
  });
}

export function buildRespondioLeadPayload({ lead, contact }) {
  return {
    contact: {
      name: clean(contact?.name, 120),
      phone: clean(contact?.phone, 40),
      email: clean(contact?.email, 160),
    },
    custom_fields: {
      website_lead_id: lead.leadId,
      attribution_id: lead.attributionId,
      acquisition_source: lead.lastTouch?.source || lead.firstTouch?.source || "unknown",
      acquisition_medium: lead.lastTouch?.medium || lead.firstTouch?.medium || "unknown",
      landing_page: lead.lastTouch?.landing_path || lead.firstTouch?.landing_path || "/",
      service: clean(contact?.service, 80),
    },
  };
}

export async function syncLeadToRespondio({ env, lead, contact, fetchImpl = fetch }) {
  if (String(env.RESPONDIO_LEAD_SYNC_ENABLED || "").toLowerCase() !== "true") {
    return { status: "disabled" };
  }
  const endpoint = clean(env.RESPONDIO_LEAD_SYNC_URL, 500);
  const token = clean(env.RESPONDIO_LEAD_SYNC_TOKEN, 500);
  if (!endpoint?.startsWith("https://") || !token) return { status: "misconfigured" };
  const response = await fetchImpl(endpoint, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(buildRespondioLeadPayload({ lead, contact })),
  });
  return { status: response.ok ? "accepted" : "rejected", httpStatus: response.status };
}

export function validateLifecycleUpdate(payload = {}) {
  const leadId = clean(payload.lead_id, 36);
  const stage = clean(payload.stage, 40);
  if (!UUID_PATTERN.test(leadId || "") || !LIFECYCLE_STAGES.has(stage)) return null;
  return {
    leadId,
    stage,
    occurredAt: clean(payload.occurred_at, 40) || new Date().toISOString(),
  };
}

export async function sendLifecycleEventToGa4({ env, update, fetchImpl = fetch }) {
  const measurementId = clean(env.GA4_MEASUREMENT_ID, 40);
  const apiSecret = clean(env.GA4_API_SECRET, 200);
  if (!measurementId || !apiSecret) return { status: "disabled" };
  const eventName = {
    conversation_started: "site_conversation_started",
    qualified: "site_lead_qualified",
    closed_won: "site_operation_closed",
    closed_lost: "site_operation_lost",
  }[update.stage];
  const url = `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(measurementId)}&api_secret=${encodeURIComponent(apiSecret)}`;
  const response = await fetchImpl(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: update.leadId,
      events: [{ name: eventName, params: { lead_id: update.leadId, lead_stage: update.stage } }],
    }),
  });
  return { status: response.ok ? "accepted" : "rejected", httpStatus: response.status };
}

export { LIFECYCLE_STAGES, UUID_PATTERN };
