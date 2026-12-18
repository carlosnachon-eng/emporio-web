const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { INTENTS } = require("../lib/developmentIntents.cjs");
const inventory = require("../lib/equiahInventory.cjs");
const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
test("intent routes are distinct and sitemap includes each exactly once", () => {
  assert.notEqual(INTENTS.preventa.path, INTENTS.inmediata.path);
  const sitemap = read("pages/sitemap.xml.js");
  for (const data of Object.values(INTENTS)) {
    assert.ok(read("pages" + data.path + ".js").includes("DevelopmentIntentPage"));
    assert.equal(sitemap.split('loc: "'+data.path+'"').length, 2);
    assert.ok(read("components/DevelopmentLinks.js").includes(data.path));
  }
});
test("Equiah price and immediate units derive from list", () => {
  const immediate = INTENTS.inmediata.items.find(item => item.href === "/equiah");
  const future = INTENTS.preventa.items.find(item => item.href === "/equiah");
  assert.equal(immediate.precio, inventory.fmt(inventory.minPrecio(inventory.IMMEDIATOS)));
  assert.equal(future.precio, inventory.fmt(inventory.minPrecio(inventory.DEPARTAMENTOS.filter(unit => unit.entrega !== "Inmediata"))));
  for (const unit of inventory.IMMEDIATOS) assert.ok(immediate.detalle.includes(unit.modelo+" "+unit.id));
});
test("purchase timing pages link only to applicable department projects", () => {
  assert.deepEqual(INTENTS.preventa.items.map(item => item.href), ["/torre-zaia","/equiah"]);
  assert.deepEqual(INTENTS.inmediata.items.map(item => item.href), ["/bau22","/equiah"]);
  assert.equal(INTENTS.inmediata.alternate.href, "/rincon-de-los-suenos");
});
