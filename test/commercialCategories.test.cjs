const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "../pages/[zonaTipo].js"), "utf8");

test("las categorías comerciales conservan URL y contenido específico", () => {
  assert.match(source, /"casas-en-venta-puebla"/);
  assert.match(source, /Casas en venta en Puebla \| Opciones disponibles \| Emporio/);
  assert.match(source, /Departamentos en venta en Puebla \| Opciones disponibles \| Emporio/);
  assert.match(source, /const esLandingComercialEstable = Boolean\(LANDINGS_COMERCIALES\[slug\]\)/);
});

test("incluye CollectionPage, ItemList y enlazado de compra", () => {
  assert.match(source, /"@type": "CollectionPage"/);
  assert.match(source, /"@type": "ItemList"/);
  assert.match(source, /Ver departamentos en venta/);
  assert.match(source, /Ver casas en venta/);
});
