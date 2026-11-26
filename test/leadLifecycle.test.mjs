import test from "node:test";
import assert from "node:assert/strict";
import {
  buildRespondioLeadPayload,
  prepareLeadEnvelope,
  sendLifecycleEventToGa4,
  syncLeadToRespondio,
  validateLifecycleUpdate,
} from "../lib/leadLifecycle.mjs";

const LEAD_ID = "123e4567-e89b-42d3-a456-426614174000";

test("normaliza el sobre y mantiene PII fuera del identificador", () => {
  const lead = prepareLeadEnvelope({
    lead_id: LEAD_ID,
    first_touch: { source: "google", medium: "organic", landing_path: "/administracion", seen_at: "2026-11-01T12:00:00Z" },
  });
  assert.equal(lead.leadId, LEAD_ID);
  const payload = buildRespondioLeadPayload({
    lead,
    contact: { name: "Persona", phone: "2220000000", email: "persona@example.com", service: "PROPERTY_MANAGEMENT" },
  });
  assert.equal(payload.custom_fields.website_lead_id, LEAD_ID);
  assert.equal(payload.custom_fields.landing_page, "/administracion");
  assert.equal(payload.custom_fields.email, undefined);
});

test("Respond.io permanece desactivado por defecto", async () => {
  let called = false;
  const result = await syncLeadToRespondio({
    env: {},
    lead: prepareLeadEnvelope({ lead_id: LEAD_ID }),
    contact: {},
    fetchImpl: async () => { called = true; },
  });
  assert.equal(result.status, "disabled");
  assert.equal(called, false);
});

test("valida etapas comerciales y GA4 recibe sólo lead_id y etapa", async () => {
  const update = validateLifecycleUpdate({ lead_id: LEAD_ID, stage: "qualified" });
  assert.ok(update);
  let body;
  await sendLifecycleEventToGa4({
    env: { GA4_MEASUREMENT_ID: "G-TEST", GA4_API_SECRET: "secret" },
    update,
    fetchImpl: async (_url, init) => {
      body = JSON.parse(init.body);
      return { ok: true, status: 204 };
    },
  });
  assert.deepEqual(body.events[0].params, { lead_id: LEAD_ID, lead_stage: "qualified" });
  assert.equal(JSON.stringify(body).includes("persona@example.com"), false);
  assert.equal(validateLifecycleUpdate({ lead_id: LEAD_ID, stage: "clicked" }), null);
});
