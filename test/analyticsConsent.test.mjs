import test from "node:test";
import assert from "node:assert/strict";
import {
  ANALYTICS_CONSENT_KEY,
  hasAnalyticsConsent,
  readAnalyticsConsent,
  saveAnalyticsConsent,
} from "../lib/analyticsConsent.js";

function browserMock(initial = null) {
  const storage = new Map(initial ? [[ANALYTICS_CONSENT_KEY, initial]] : []);
  const events = [];
  globalThis.CustomEvent = class CustomEvent {
    constructor(type, init) { this.type = type; this.detail = init.detail; }
  };
  globalThis.document = { cookie: "" };
  globalThis.window = {
    location: { hostname: "www.emporioinmobiliario.com.mx" },
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
    dispatchEvent: (event) => events.push(event),
  };
  return { storage, events };
}

test("el estado inicial es desconocido y no concede analítica", () => {
  browserMock();
  assert.equal(readAnalyticsConsent(), "unknown");
  assert.equal(hasAnalyticsConsent(), false);
});

test("aceptar y rechazar persisten una preferencia explícita", () => {
  const { storage, events } = browserMock();
  assert.equal(saveAnalyticsConsent("accepted"), true);
  assert.equal(storage.get(ANALYTICS_CONSENT_KEY), "accepted");
  assert.equal(hasAnalyticsConsent(), true);
  assert.equal(saveAnalyticsConsent("rejected"), true);
  assert.equal(storage.get(ANALYTICS_CONSENT_KEY), "rejected");
  assert.equal(hasAnalyticsConsent(), false);
  assert.equal(events.length, 2);
});

test("ignora valores que no representan una decisión válida", () => {
  const { storage } = browserMock();
  assert.equal(saveAnalyticsConsent("implicit"), false);
  assert.equal(storage.has(ANALYTICS_CONSENT_KEY), false);
});
