const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

function read(relative) {
  return fs.readFileSync(path.join(__dirname, "..", relative), "utf8");
}

test("la trazabilidad nueva queda limitada a rutas comerciales", () => {
  const source = read("components/SiteAnalytics.js");
  assert.match(source, /RUTAS_TRAZABILIDAD_COMERCIAL/);
  assert.match(source, /permiteTrazabilidadComercial\(ruta\)/);
  assert.doesNotMatch(source.match(/const RUTAS_TRAZABILIDAD_COMERCIAL[\s\S]*?\]\);/)?.[0] || "", /blindaje-legal|torre-zaia/);
  assert.match(source, /site_whatsapp_click" && trazabilidadComercial/);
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
