import test from "node:test";
import assert from "node:assert/strict";

const LEAD_ID = "123e4567-e89b-42d3-a456-426614174000";
const ATTRIBUTION_ID = "123e4567-e89b-42d3-a456-426614174001";

function responseRecorder() {
  return {
    statusCode: 200,
    payload: null,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.payload = payload; return this; },
  };
}

test("contacto envía una vez, conserva lead_id y no activa Respond.io", async () => {
  const originalFetch = globalThis.fetch;
  const originalFlag = process.env.RESPONDIO_LEAD_SYNC_ENABLED;
  delete process.env.RESPONDIO_LEAD_SYNC_ENABLED;
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return new Response(JSON.stringify({ id: "resend-test" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
  try {
    const { default: handler } = await import(`../pages/api/contacto.js?test=${Date.now()}`);
    const res = responseRecorder();
    await handler({
      method: "POST",
      body: {
        nombre: "Prueba QA",
        whatsapp: "2220000000",
        email: "qa@example.com",
        service: "GENERAL_CONTACT",
        lead_id: LEAD_ID,
        attribution_id: ATTRIBUTION_ID,
      },
    }, res);

    assert.equal(res.statusCode, 200);
    assert.deepEqual(res.payload, { success: true, lead_id: LEAD_ID });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "https://api.resend.com/emails");
    assert.match(JSON.parse(calls[0].init.body).html, new RegExp(LEAD_ID));
  } finally {
    globalThis.fetch = originalFetch;
    if (originalFlag === undefined) delete process.env.RESPONDIO_LEAD_SYNC_ENABLED;
    else process.env.RESPONDIO_LEAD_SYNC_ENABLED = originalFlag;
  }
});

test("contacto rechaza solicitudes incompletas antes de llamar servicios", async () => {
  const originalFetch = globalThis.fetch;
  let called = false;
  globalThis.fetch = async () => { called = true; throw new Error("unexpected"); };
  try {
    const { default: handler } = await import(`../pages/api/contacto.js?invalid=${Date.now()}`);
    const res = responseRecorder();
    await handler({ method: "POST", body: { nombre: "Sin teléfono" } }, res);
    assert.equal(res.statusCode, 400);
    assert.equal(called, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("contacto exige consentimiento expreso para servicios patrimoniales", async () => {
  const originalFetch = globalThis.fetch;
  let called = false;
  globalThis.fetch = async () => { called = true; throw new Error("unexpected"); };
  try {
    const { default: handler } = await import(`../pages/api/contacto.js?consent=${Date.now()}`);
    const res = responseRecorder();
    await handler({
      method: "POST",
      body: { nombre: "Propietario QA", whatsapp: "2220000000", service: "SELL_PROPERTY" },
    }, res);
    assert.equal(res.statusCode, 400);
    assert.match(res.payload.error, /consentimiento/);
    assert.equal(called, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("modo QA usa únicamente el destinatario de prueba de Resend", async () => {
  const originalFetch = globalThis.fetch;
  const snapshot = {
    VERCEL_ENV: process.env.VERCEL_ENV,
    CONTACT_QA_DELIVERY_ENABLED: process.env.CONTACT_QA_DELIVERY_ENABLED,
    CONTACT_QA_DELIVERY_RECIPIENT: process.env.CONTACT_QA_DELIVERY_RECIPIENT,
    RESPONDIO_LEAD_SYNC_ENABLED: process.env.RESPONDIO_LEAD_SYNC_ENABLED,
  };
  const calls = [];
  process.env.VERCEL_ENV = "preview";
  process.env.CONTACT_QA_DELIVERY_ENABLED = "true";
  process.env.CONTACT_QA_DELIVERY_RECIPIENT = "delivered@resend.dev";
  delete process.env.RESPONDIO_LEAD_SYNC_ENABLED;
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return new Response(JSON.stringify({ id: "resend-qa-delivery" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
  try {
    const { default: handler } = await import(`../pages/api/contacto.js?qa=${Date.now()}`);
    const res = responseRecorder();
    await handler({
      method: "POST",
      body: {
        nombre: "QA PRUEBA CONTROLADA",
        whatsapp: "2220000000",
        service: "GENERAL_CONTACT",
        lead_id: LEAD_ID,
        attribution_id: ATTRIBUTION_ID,
      },
    }, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.payload.qa_delivery, true);
    assert.equal(res.payload.resend_id, "resend-qa-delivery");
    assert.equal(calls.length, 1);
    const body = JSON.parse(calls[0].init.body);
    assert.deepEqual(body.to, ["delivered@resend.dev"]);
    assert.match(body.subject, /^\[QA PRUEBA CONTROLADA\]/);
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(snapshot)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});
