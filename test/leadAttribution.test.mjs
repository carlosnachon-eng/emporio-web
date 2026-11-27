import test from "node:test";
import assert from "node:assert/strict";
import {
  ATTRIBUTION_TTL_MS,
  createLeadSubmissionContext,
  readLeadAttribution,
  UUID_PATTERN,
} from "../lib/leadAttribution.js";

function memoryStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) || null,
    setItem: (key, value) => values.set(key, value),
  };
}

test("conserva first touch y actualiza last touch sin datos personales", () => {
  const storage = memoryStorage();
  const first = readLeadAttribution({
    location: { pathname: "/casas-en-venta-puebla", search: "?utm_source=google&utm_medium=cpc&utm_campaign=ventas" },
    documentRef: { referrer: "https://www.google.com/search?q=persona%40example.com" },
    storage,
    now: "2026-11-01T12:00:00.000Z",
  });
  const second = readLeadAttribution({
    location: { pathname: "/contacto", search: "" },
    documentRef: { referrer: "https://www.emporioinmobiliario.com.mx/casas-en-venta-puebla" },
    storage,
    now: "2026-11-01T12:05:00.000Z",
  });

  assert.equal(second.attribution_id, first.attribution_id);
  assert.equal(second.first_touch.landing_path, "/casas-en-venta-puebla");
  assert.equal(second.first_touch.referrer, "https://www.google.com/search");
  assert.equal(second.last_touch.landing_path, "/contacto");
  assert.equal(JSON.stringify(second).includes("@"), false);
  assert.equal(Date.parse(first.expires_at) - Date.parse("2026-11-01T12:00:00.000Z"), ATTRIBUTION_TTL_MS);
});

test("renueva la atribución cuando el identificador ya caducó", () => {
  const storage = memoryStorage();
  const first = readLeadAttribution({
    location: { pathname: "/", search: "" }, documentRef: { referrer: "" }, storage,
    now: "2026-11-01T00:00:00.000Z",
  });
  const later = readLeadAttribution({
    location: { pathname: "/contacto", search: "" }, documentRef: { referrer: "" }, storage,
    now: "2026-11-02T00:00:01.000Z",
  });
  assert.notEqual(later.attribution_id, first.attribution_id);
  assert.equal(later.first_touch.landing_path, "/contacto");
});

test("genera un lead_id nuevo por envío", () => {
  globalThis.window = { localStorage: { getItem: () => "accepted", removeItem: () => {} } };
  const options = {
    location: { pathname: "/administracion", search: "" },
    documentRef: { referrer: "" },
    storage: memoryStorage(),
  };
  const context = createLeadSubmissionContext(options);
  assert.match(context.lead_id, UUID_PATTERN);
  assert.match(context.attribution_id, UUID_PATTERN);
});

test("sin consentimiento conserva el identificador operativo pero omite atribución", () => {
  globalThis.window = { localStorage: { getItem: () => "rejected", removeItem: () => {} } };
  const context = createLeadSubmissionContext({
    location: { pathname: "/administracion", search: "?utm_source=google" },
    documentRef: { referrer: "" },
    storage: memoryStorage(),
  });
  assert.match(context.lead_id, UUID_PATTERN);
  assert.equal(context.attribution_id, undefined);
  assert.equal(context.first_touch, undefined);
});
