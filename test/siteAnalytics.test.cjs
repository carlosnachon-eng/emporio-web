const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

async function cargarAnalytics() {
  const source = fs.readFileSync(
    path.join(__dirname, "../lib/siteAnalytics.js"),
    "utf8"
  ).replace(
    'import { hasAnalyticsConsent } from "./analyticsConsent";',
    'const hasAnalyticsConsent = () => globalThis.window?.localStorage?.getItem("emporio_analytics_consent_v1") === "accepted";'
  );
  const moduleUrl = `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
  return import(moduleUrl);
}

function prepararVentana() {
  const eventos = [];
  global.CustomEvent = class CustomEvent {
    constructor(type, init) {
      this.type = type;
      this.detail = init.detail;
    }
  };
  global.window = {
    dataLayer: [],
    gtag: (...args) => eventos.push(args),
    dispatchEvent: () => {},
    localStorage: { getItem: () => "accepted" },
  };
  return eventos;
}

test("envía errores de formulario sin PII y limpia la ruta", async () => {
  const { registrarEventoSitio } = await cargarAnalytics();
  const eventos = prepararVentana();

  registrarEventoSitio("site_form_error", {
    contexto: "contacto",
    tipo_formulario: "contacto_general",
    ruta: "/contacto?email=persona@example.com#formulario",
    estado: "respuesta_no_exitosa",
    email: "persona@example.com",
    telefono: "2221234567",
  });

  assert.equal(eventos.length, 1);
  assert.equal(eventos[0][0], "event");
  assert.equal(eventos[0][1], "site_form_error");
  assert.deepEqual(eventos[0][2], {
    contexto: "contacto",
    tipo_formulario: "contacto_general",
    ruta: "/contacto",
    estado: "respuesta_no_exitosa",
  });
});

test("no activa eventos antes del consentimiento o después de rechazar", async () => {
  const { registrarEventoSitio } = await cargarAnalytics();
  const eventos = prepararVentana();
  window.localStorage.getItem = () => "rejected";

  registrarEventoSitio("site_form_submit", { contexto: "contacto", ruta: "/contacto" });

  assert.equal(eventos.length, 0);
  assert.equal(window.dataLayer.length, 0);
});

test("ignora eventos no autorizados", async () => {
  const { registrarEventoSitio } = await cargarAnalytics();
  const eventos = prepararVentana();

  registrarEventoSitio("evento_inventado", {
    contexto: "contacto",
  });

  assert.equal(eventos.length, 0);
});

test("acepta identificadores anónimos y descarta PII en el embudo", async () => {
  const { registrarEventoSitio } = await cargarAnalytics();
  const eventos = prepararVentana();

  registrarEventoSitio("site_form_submit", {
    contexto: "administracion_inmuebles",
    ruta: "/administracion",
    lead_id: "123e4567-e89b-42d3-a456-426614174000",
    attribution_id: "123e4567-e89b-42d3-a456-426614174001",
    lead_stage: "form_submitted",
    email: "persona@example.com",
    telefono: "2221234567",
  });

  assert.equal(eventos.length, 1);
  assert.equal(eventos[0][2].lead_stage, "form_submitted");
  assert.equal(eventos[0][2].email, undefined);
  assert.equal(eventos[0][2].telefono, undefined);
});

