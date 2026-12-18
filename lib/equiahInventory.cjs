// Lista comercial Equiah, diciembre de 2026. Las superficies totales se
// transcriben de la lista del desarrollador, sin recalcularlas.
const LIST_DATE = "Diciembre 2026";
const encinoNote = "Incluye muebles del estudio y ampliación del clóset principal. No incluye muebles adicionales de las dos recámaras.";
const encinoImmediateNote = "Incluye muebles del estudio, ampliación del clóset principal y muebles adicionales de las dos recámaras.";
const ENCINO = [
  { id: "D1", nivel: "1 (PB)", m2: 161.64, jardin: 37.5, roof: null, bodega: 6.50, total: 261.65, precio: 6148800, entrega: "Inmediata", nota: encinoImmediateNote },
  { id: "D2", nivel: "2", m2: 161.64, jardin: null, roof: null, bodega: 5.50, total: 223.15, precio: 5550000, entrega: "Inmediata", nota: encinoImmediateNote },
  { id: "C2", nivel: "2", m2: 161.64, jardin: null, roof: null, bodega: 6.40, total: 224.05, precio: 5400000, entrega: "Marzo 2027", nota: encinoNote },
  { id: "B1", nivel: "1 (PB)", m2: 161.64, jardin: 43.36, roof: null, bodega: 7.81, total: 268.82, precio: 6098800, entrega: "Octubre 2027", nota: encinoNote },
  { id: "B2", nivel: "2", m2: 161.64, jardin: null, roof: null, bodega: 6.16, total: 223.81, precio: 5447000, entrega: "Noviembre 2027", nota: encinoNote },
  { id: "A1", nivel: "1 (PB)", m2: 161.64, jardin: 49.48, roof: null, bodega: 7.90, total: 275.03, precio: 6098800, entrega: "Diciembre 2027", nota: encinoNote },
  { id: "A2", nivel: "2", m2: 161.64, jardin: null, roof: null, bodega: 6.70, total: 224.35, precio: 5447000, entrega: "Diciembre 2027", nota: encinoNote },
  { id: "A3", nivel: "3 y 4", m2: 162.21, jardin: null, roof: 109.52, bodega: 6.70, total: 334.40, precio: 6031350, entrega: "Diciembre 2027", nota: encinoNote, terceraRecamara: true },
  { id: "B3", nivel: "3 y 4", m2: 162.21, jardin: null, roof: 109.52, bodega: 6.40, total: 334.10, precio: 6031350, entrega: "Noviembre 2027", nota: encinoNote, terceraRecamara: true },
].map(unit => ({ ...unit, modelo: "Encino", recamaras: 2, cajonesM2: 28.01 }));

const SAUCE = [
  { id: "E2", m2: 243.87, total: 271.9, precio: 8950000, entrega: "Inmediata", nota: "Incluye muebles del estudio, mueble negro del pasillo y asador de terraza." },
  { id: "F2", m2: 247.16, total: 275.2, precio: 8920000, entrega: "Mayo 2027", nota: "No incluye mueble negro ni mueble de asador de terraza." },
  { id: "G2", m2: 244.60, total: 272.6, precio: 8890000, entrega: "Marzo 2027", nota: "No incluye mueble negro ni mueble de asador de terraza." },
].map(unit => ({ ...unit, modelo: "Sauce", recamaras: 3, nivel: "2", jardin: null, roof: null, bodega: "Incluida en construcción", cajonesM2: 28.01 }));

const DEPARTAMENTOS = [...ENCINO, ...SAUCE];
const LOTES = [
  { id: "1", privativos: 837.83, comunes: 394.86, total: 1233, precioM2: 10726, condicionado: true },
  { id: "2", privativos: 816.26, comunes: 384.70, total: 1201, precioM2: 10726 },
  { id: "27", privativos: 487.23, comunes: 229.63, total: 717, precioM2: 11744 },
  ...["28", "29", "33"].map(id => ({ id, privativos: 463.43, comunes: 218.41, total: 682, precioM2: 11804 })),
].map(lote => ({ ...lote, precio: Math.round(lote.privativos * 100) * lote.precioM2 / 100 }));

const fmt = (number, decimals = 0) => new Intl.NumberFormat("es-MX", {
  style: "currency", currency: "MXN", minimumFractionDigits: decimals, maximumFractionDigits: decimals,
}).format(number);
const fmtM2 = number => new Intl.NumberFormat("es-MX", { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(number);
const minPrecio = units => Math.min(...units.map(unit => unit.precio));
const IMMEDIATOS = DEPARTAMENTOS.filter(unit => unit.entrega === "Inmediata");
const EDIFICIOS = [
  { id: "A", x: 29, y: 22 }, { id: "B", x: 23, y: 29 }, { id: "C", x: 18, y: 38 },
  { id: "D", x: 12, y: 61 }, { id: "E", x: 23, y: 68 },
  { id: "F", x: 43, y: 73 }, { id: "G", x: 63, y: 80 },
];
module.exports = { LIST_DATE, ENCINO, SAUCE, DEPARTAMENTOS, LOTES, IMMEDIATOS, EDIFICIOS, fmt, fmtM2, minPrecio };
