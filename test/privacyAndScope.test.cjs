const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

function read(relative) {
  return fs.readFileSync(path.join(__dirname, "..", relative), "utf8");
}

test("la trazabilidad nueva queda limitada a rutas comerciales", () => {
  const source = read("components/SiteAnalytics.js");
  const scope = read("lib/commercialPrivacy.js");
  assert.match(source, /isCommercialAttributionPath\(ruta\)/);
  assert.doesNotMatch(scope, /blindaje-legal|torre-zaia/);
  assert.match(source, /site_whatsapp_click" && trazabilidadComercial/);
});

test("GA4 y la atribución se activan sólo con consentimiento aceptado", () => {
  assert.doesNotMatch(read("pages/_app.js"), /<GoogleAnalytics \/>/);
  assert.match(read("components/AnalyticsConsentManager.js"), /preference === "accepted" \? <GoogleAnalytics \/>/);
  assert.match(read("lib/siteAnalytics.js"), /!hasAnalyticsConsent\(\)/);
  assert.match(read("lib/leadAttribution.js"), /hasAnalyticsConsent\(\)/);
});

test("la preferencia puede rechazarse y modificarse sin bloquear formularios", () => {
  const source = read("components/AnalyticsConsentManager.js");
  assert.match(source, />Rechazar</);
  assert.match(source, />Aceptar analítica</);
  assert.match(source, /Modificar preferencias de privacidad/);
  assert.doesNotMatch(source, /required|preventDefault/);
});

test("el aviso integrado informa atribución, conservación y finalidades secundarias", () => {
  const source = read("pages/aviso-privacidad.js");
  assert.match(source, /attribution_id/);
  assert.match(source, /12 meses/);
  assert.match(source, /no utilizará los datos recabados mediante estos formularios para campañas promocionales/);
  assert.match(source, /Respond\.io permanecerá desactivada/);
});

test("formularios de propietarios requieren consentimiento expreso", () => {
  assert.match(read("components/OwnerLeadForm.js"), /FormPrivacyNotice explicit/);
  assert.match(read("pages/propietarios.js"), /FormPrivacyNotice[\s\S]*explicit/);
  assert.match(read("pages/api/contacto.js"), /EXPLICIT_CONSENT_SERVICES/);
});

test("consultas generales muestran aviso sin casilla obligatoria", () => {
  assert.match(read("pages/contacto.js"), /<FormPrivacyNotice \/>/);
  assert.match(read("pages/propiedades/[id].js"), /<FormPrivacyNotice \/>/);
});
