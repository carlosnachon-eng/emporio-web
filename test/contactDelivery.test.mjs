import test from "node:test";
import assert from "node:assert/strict";
import { resolveContactDelivery } from "../lib/contactDelivery.mjs";

test("el modo normal conserva el buzón comercial", () => {
  assert.deepEqual(resolveContactDelivery({}).recipients, ["ventas@emporioinmobiliario.mx"]);
});

test("QA sólo acepta delivered@resend.dev fuera de producción", () => {
  const qa = resolveContactDelivery({
    VERCEL_ENV: "preview",
    CONTACT_QA_DELIVERY_ENABLED: "true",
    CONTACT_QA_DELIVERY_RECIPIENT: "delivered@resend.dev",
  });
  assert.equal(qa.isQa, true);
  assert.deepEqual(qa.recipients, ["delivered@resend.dev"]);

  const production = resolveContactDelivery({
    VERCEL_ENV: "production",
    CONTACT_QA_DELIVERY_ENABLED: "true",
    CONTACT_QA_DELIVERY_RECIPIENT: "delivered@resend.dev",
  });
  assert.equal(production.isQa, false);
  assert.deepEqual(production.recipients, ["ventas@emporioinmobiliario.mx"]);
});

test("QA rechaza cualquier destinatario arbitrario", () => {
  const result = resolveContactDelivery({
    VERCEL_ENV: "preview",
    CONTACT_QA_DELIVERY_ENABLED: "true",
    CONTACT_QA_DELIVERY_RECIPIENT: "persona@example.com",
  });
  assert.equal(result.isQa, false);
  assert.deepEqual(result.recipients, ["ventas@emporioinmobiliario.mx"]);
});
