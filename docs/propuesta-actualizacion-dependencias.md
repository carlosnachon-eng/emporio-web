# Propuesta independiente de actualización de dependencias

> Documento diagnóstico. No forma parte de la publicación SEO Comercial Fase 1.

## Riesgos confirmados

- `next` está fijado en `14.2.3`; la línea 14 ya no se encuentra dentro del soporte vigente de Next.js.
- El proyecto no versiona un lockfile, por lo que instalaciones realizadas en fechas distintas pueden resolver versiones transitivas diferentes.
- La versión de `@supabase/supabase-js` resuelta durante la validación advierte que Node.js 20 dejará de ser compatible en versiones futuras.
- Vercel actualmente construye el proyecto con Node.js 24.x, mientras que la validación adicional solicitada se realizó con Node.js 20.20.2.

## Fase propuesta, separada de SEO

1. Crear una rama exclusiva de mantenimiento.
2. Definir y documentar la versión objetivo de Node para desarrollo, CI y Vercel.
3. Generar y versionar un lockfile con el gestor elegido por Dirección.
4. Actualizar primero a una versión soportada de Next.js y React compatible, revisando avisos oficiales y migraciones.
5. Ejecutar build, pruebas de API, formularios, rutas dinámicas, sitemap y Preview completa.
6. Comparar páginas críticas y revisar errores de runtime antes de solicitar producción.
7. Publicar la actualización de dependencias en una ventana separada para no mezclar sus efectos con el experimento SEO.
