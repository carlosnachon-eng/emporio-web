export const COMMERCIAL_ATTRIBUTION_ROUTES = new Set([
  "/contacto",
  "/propietarios",
  "/administracion",
  "/administracion-de-propiedades-veracruz",
  "/inmobiliaria-veracruz",
  "/vender-propiedad-puebla",
  "/vender-propiedad-veracruz",
  "/casas-en-venta-puebla",
  "/departamentos-en-venta-puebla",
]);

export function cleanPath(path) {
  return String(path || "").split(/[?#]/)[0].replace(/\/+$/, "") || "/";
}

export function isCommercialAttributionPath(path) {
  const clean = cleanPath(path);
  return COMMERCIAL_ATTRIBUTION_ROUTES.has(clean) || /^\/propiedades\/[^/]+$/.test(clean);
}
