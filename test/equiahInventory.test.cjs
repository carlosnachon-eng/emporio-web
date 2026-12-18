const test = require("node:test");
const assert = require("node:assert/strict");
const { ENCINO, SAUCE, DEPARTAMENTOS, LOTES, IMMEDIATOS, EDIFICIOS, minPrecio, fmt } = require("../lib/equiahInventory.cjs");

test("inventory matches December 2026 price list", () => {
  assert.deepEqual(ENCINO.map(u => u.id), ["D1","D2","C2","B1","B2","A1","A2","A3","B3"]);
  assert.deepEqual(SAUCE.map(u => u.id), ["E2","F2","G2"]);
  assert.equal(new Set(DEPARTAMENTOS.map(u => u.id)).size, 12);
  assert.deepEqual(DEPARTAMENTOS.map(u => u.precio), [6148800,5550000,5400000,6098800,5447000,6098800,5447000,6031350,6031350,8950000,8920000,8890000]);
  assert.deepEqual(DEPARTAMENTOS.map(u => u.total), [261.65,223.15,224.05,268.82,223.81,275.03,224.35,334.4,334.1,271.9,275.2,272.6]);
  assert.deepEqual(DEPARTAMENTOS.map(u => u.entrega), ["Inmediata","Inmediata","Marzo 2027","Octubre 2027","Noviembre 2027","Diciembre 2027","Diciembre 2027","Diciembre 2027","Noviembre 2027","Inmediata","Mayo 2027","Marzo 2027"]);
  assert.deepEqual(IMMEDIATOS.map(u => u.id), ["D1","D2","E2"]);
  assert.deepEqual(ENCINO.filter(u => u.terceraRecamara).map(u => u.id), ["A3","B3"]);
  assert.equal(minPrecio(ENCINO), 5400000);
  assert.equal(minPrecio(SAUCE), 8890000);
});
test("lot prices use private square meters only and retain condition", () => {
  assert.deepEqual(LOTES.map(u => u.id), ["1","2","27","28","29","33"]);
  assert.deepEqual(LOTES.map(u => u.precio), [8986564.58,8755204.76,5722029.12,5470327.72,5470327.72,5470327.72]);
  assert.deepEqual(LOTES.filter(u => u.condicionado).map(u => u.id), ["1"]);
  assert.equal(minPrecio(LOTES), 5470327.72);
  assert.equal(fmt(minPrecio(LOTES),2), "$5,470,327.72");
});
test("every apartment is associated with a mapped building and every building has an apartment", () => {
  assert.deepEqual([...new Set(DEPARTAMENTOS.map(u => u.id[0]))].sort(), EDIFICIOS.map(b => b.id));
});
