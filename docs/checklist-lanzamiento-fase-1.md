# Checklist de lanzamiento — Fase 1 SEO Comercial

> Base revisada: commit `c65ff75`. Documento de preparación; no autoriza publicación.

## 1. Puertas de lanzamiento

- [x] La trazabilidad comercial está limitada a las rutas autorizadas y no altera Home, Blindaje Legal ni Torre Zaia.
- [x] `lead_id` es un UUID nuevo por envío o clic identificado y `attribution_id` es seudónimo.
- [x] La atribución usa `sessionStorage`, caduca en un máximo de 24 horas y no usa almacenamiento local persistente.
- [x] La lista permitida de parámetros de GA4 excluye nombre, correo, teléfono, mensajes y documentos.
- [x] Respond.io está desactivado por defecto y no existen variables `RESPONDIO_*` en el proyecto Vercel revisado.
- [x] Las variables QA de correo y de inventario vacío no están configuradas en producción; el estado vacío QA también está bloqueado por código en `VERCEL_ENV=production`.
- [x] Supabase tiene RLS habilitado en `solicitudes_contacto_propiedad` y en las tablas de Lead Engine inspeccionadas.
- [ ] **Bloqueo:** autorizar y trasladar el aviso integral consolidado a la página pública `/aviso-privacidad` en el mismo lanzamiento. El documento aprobado existe, pero la página pública aún no fue sustituida por este texto.
- [ ] **Bloqueo:** Dirección/Jurídico debe elegir la solución mínima para GA4 y almacenamiento técnico descrita en el apartado 4.
- [ ] **Bloqueo:** migrar `RESEND_API_KEY` y `EASYBROKER_API_KEY` de la modalidad heredada marcada por Vercel como `readable-secret` al tipo Secret, sin cambiar sus valores ni alcance, y volver a desplegar. No se realizó en esta fase.
- [ ] **Bloqueo:** confirmar el valor efectivo de `LEAD_ENGINE_PROPERTY_PILOT_ENABLED` en producción. La variable existe, pero su valor no fue legible mediante las herramientas de solo lectura.
- [ ] **Riesgo aceptable sólo con decisión expresa:** Next.js 14.2.3 está fuera de la línea actual de soporte y no existe lockfile versionado. La actualización debe realizarse en una fase separada.

## 2. Procedimiento manual mensual de conservación

Responsable operativo: Administración. Revisor de excepciones: Jurídico.

- [ ] Ejecutar el procedimiento una vez al mes, con fecha de corte y folio de revisión.
- [ ] Inventariar registros de prospectos en Supabase, buzones de correo y cualquier repositorio comercial activo.
- [ ] Identificar candidatos cuya última interacción comercial relevante sea anterior a 12 meses.
- [ ] Excluir provisionalmente clientes, contratos, operaciones vigentes, reclamaciones, solicitudes ARCO, obligaciones legales, conservación probatoria y cualquier caso que Jurídico indique.
- [ ] Elaborar una relación de candidatos con identificador interno, sistema, fecha de última interacción y motivo; evitar copiar PII al acta cuando no sea indispensable.
- [ ] Obtener revisión de Jurídico antes de eliminar o bloquear.
- [ ] Ejecutar la acción autorizada por sistema: eliminación, bloqueo o disociación.
- [ ] Verificar por consulta o muestreo que los registros dejaron de estar disponibles en los sistemas activos correspondientes.
- [ ] Registrar cantidades revisadas, excluidas, eliminadas, bloqueadas, errores y responsable de ejecución.
- [ ] Registrar por separado los datos que permanezcan temporalmente en respaldos y el ciclo técnico que impida su eliminación inmediata.
- [ ] Conservar el acta de ejecución sin reconstruir ni duplicar los datos eliminados.

### Primera verificación disponible

- [x] Tabla `public.solicitudes_contacto_propiedad`: 124 registros al 26 de noviembre de 2026.
- [x] Registro más antiguo: 22 de junio de 2026; más reciente: 25 de noviembre de 2026.
- [x] Registros con antigüedad mayor a 12 meses: 0.
- [x] `pg_cron` está instalado, pero el único trabajo activo detectado no toca solicitudes de propiedad ni tablas de Lead Engine y no contiene una operación de eliminación.
- [x] No existe una eliminación automática comprobada para prospectos; la primera ejecución mensual será de control y deberá producir un acta con cero eliminaciones si la situación no cambia.

## 3. Retención real por sistema

- [x] **Supabase:** se verificaron tabla, columnas, conteos, fechas, RLS, triggers y trabajos cron sin leer PII. No se detectó depuración automática de prospectos.
- [ ] **Supabase respaldos:** ciclos y retención no fueron expuestos por las herramientas disponibles; comprobar en Dashboard/contrato y documentar antes de declarar un plazo.
- [ ] **GA4:** la conexión de consulta disponible respondió `INVALID_ARGUMENT`; no fue posible comprobar desde ella la retención configurada, Google Signals, publicidad, personalización ni compartición de datos. Revisar GA4 Admin con un usuario autorizado.
- [x] **GA4 en código:** carga globalmente después de la interacción, ejecuta `send_page_view: true` y no establece Consent Mode ni un valor inicial de `analytics_storage`.
- [x] **GA4 en código:** eventos comerciales pasan por una allowlist y no admiten nombre, correo, teléfono ni mensaje libre.
- [ ] **Resend:** el envío real QA fue validado, pero la retención de contenido y logs no puede comprobarse desde el repositorio ni con las herramientas conectadas. Revisar Dashboard, contrato y subencargados.
- [ ] **Vercel:** se comprobaron nombres, alcance y tipo de variables sin descifrar sus valores. La retención de logs y respaldos no fue expuesta por la herramienta disponible; revisar plan y configuración contractual.
- [ ] **Buzones de correo:** confirmar política y depuración del buzón receptor; el sitio no controla su retención.
- [ ] **Respaldos externos o internos:** inventariar proveedor, ciclo, restauración y expiración. No se presume eliminación inmediata.

## 4. Solución mínima de privacidad pendiente de decisión

### Comportamiento comprobado

- [x] GA4 carga en todo el sitio cuando existe `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
- [x] La atribución con `sessionStorage` sólo se crea en las rutas comerciales autorizadas y en fichas individuales de propiedades.
- [x] No se introdujeron cookies propias para `lead_id` o `attribution_id`.
- [x] La referencia de WhatsApp es un UUID seudónimo; no contiene nombre, correo, teléfono, inmueble ni mensaje del formulario.
- [x] La referencia se agrega al texto de WhatsApp únicamente al hacer clic y no reemplaza el mensaje comercial existente.

### Propuesta mínima

- [ ] Publicar el aviso integral consolidado y mantenerlo enlazado desde formularios y footer.
- [ ] Mostrar, únicamente en las rutas comerciales que crean atribución, una nota informativa compacta y no modal: uso de identificadores seudónimos durante un máximo de 24 horas, analítica limitada y enlace al aviso.
- [ ] Añadir junto a los CTA de WhatsApp enriquecidos una nota breve indicando que, al continuar, WhatsApp recibirá el mensaje y una referencia técnica seudónima.
- [ ] Si Jurídico determina que la configuración actual de GA4 requiere consentimiento previo, implementar Consent Mode con `analytics_storage` denegado por defecto y un control sencillo de aceptar/rechazar analítica. No mostrarlo en páginas o contextos donde no resulte aplicable.
- [ ] Si Jurídico determina que basta información y oposición para esta configuración, conservar GA4 sin bloqueo previo y ofrecer una opción accesible para desactivar analítica; documentar fundamento y configuración revisada.

### Decisión requerida

- [ ] Dirección/Jurídico debe elegir entre consentimiento previo o información/oposición para GA4 y almacenamiento técnico después de revisar la configuración real de GA4. No publicar la Fase 1 antes de esta decisión.

## 5. Formularios y consentimiento

- [x] **Contacto general:** nombre, correo, WhatsApp y mensaje. Aviso informativo, sin checkbox obligatorio. Requiere nombre y WhatsApp para enviar.
- [x] **Interés en una propiedad:** nombre, teléfono, correo, mensaje, ID y título del inmueble. Aviso informativo, sin checkbox obligatorio. Se almacena en Supabase y se envía por Resend.
- [x] **Propietarios:** nombre, correo, WhatsApp, zona, tipo de propiedad, operación, plaza y comentarios. Consentimiento expreso obligatorio en interfaz y API.
- [x] **Opinión de Valor Puebla/Veracruz e Inmobiliaria Veracruz:** nombre, WhatsApp, correo, tipo, zona, situación comercial, precio esperado y comentarios. Consentimiento expreso obligatorio en interfaz y API.
- [x] **Administración Puebla:** nombre, WhatsApp, correo, tipo, colonia y comentarios. Consentimiento expreso obligatorio en interfaz y API.
- [x] **Administración Veracruz:** nombre, WhatsApp, correo, tipo, modalidad, zona y comentarios. Consentimiento expreso obligatorio en interfaz y API.
- [ ] Jurídico debe confirmar que contacto general e interés en una propiedad pueden operar con aviso informativo y consentimiento tácito bajo su contenido real.
- [ ] No activar finalidades promocionales ni agregar una casilla promocional en esta fase.

## 6. Inventario exacto de archivos para publicación

Comparación contra `origin/main` (`bd47b2e`):

- [ ] `components/FormPrivacyNotice.js`
- [ ] `components/OwnerLeadForm.js`
- [ ] `components/SiteAnalytics.js`
- [ ] `components/administracion/AdministrationExperience.js`
- [ ] `components/administracion/VeracruzAdministrationExperience.js`
- [ ] `docs/checklist-lanzamiento-fase-1.md`
- [ ] `docs/politica-interna-conservacion-datos-fase-1.md`
- [ ] `docs/politica-seo-inventario.md`
- [ ] `docs/propuesta-actualizacion-dependencias.md`
- [ ] `docs/propuesta-aviso-privacidad-fase-1.md`
- [ ] `docs/seo-commercial-phase-1.md`
- [ ] `lib/contactDelivery.mjs`
- [ ] `lib/inventorySeoPolicy.js`
- [ ] `lib/lead-engine-pilot/property-capture.mjs`
- [ ] `lib/leadAttribution.js`
- [ ] `lib/leadLifecycle.mjs`
- [ ] `lib/siteAnalytics.js`
- [ ] `pages/[zonaTipo].js`
- [ ] `pages/administracion.js`
- [ ] `pages/api/contacto-propiedad.js`
- [ ] `pages/api/contacto.js`
- [ ] `pages/api/lead-lifecycle.js`
- [ ] `pages/aviso-privacidad.js` — **todavía no modificado; debe actualizarse sólo después de autorización del texto público**.
- [ ] `pages/contacto.js`
- [ ] `pages/propiedades/[id].js`
- [ ] `pages/propietarios.js`
- [ ] `test/commercialCategories.test.cjs`
- [ ] `test/contactApis.test.mjs`
- [ ] `test/contactDelivery.test.mjs`
- [ ] `test/inventorySeoPolicy.test.mjs`
- [ ] `test/leadAttribution.test.mjs`
- [ ] `test/leadLifecycle.test.mjs`
- [ ] `test/privacyAndScope.test.cjs`
- [ ] `test/siteAnalytics.test.cjs`

## 7. Dependencias y variables

- [x] No se agregaron dependencias para la Fase 1.
- [x] Versiones actuales conservadas: Next.js 14.2.3, React 18 y `@supabase/supabase-js` con rango `^2.45.0`.
- [ ] Crear y validar un lockfile en una fase independiente; no hacerlo dentro de este lanzamiento sin revisión completa.
- [x] `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` y `EASYBROKER_API_KEY` existen para producción según Vercel.
- [x] No hay variables `RESPONDIO_*` ni `CONTACT_QA_*` en el proyecto revisado.
- [ ] Migrar los secretos legibles heredados de Resend y EasyBroker al tipo Secret y verificar un nuevo deployment.
- [ ] Confirmar explícitamente el valor de `LEAD_ENGINE_PROPERTY_PILOT_ENABLED` antes del despliegue.

## 8. Pruebas previas y posteriores al despliegue

### Antes

- [x] Suite completa: 58/58 pruebas aprobadas.
- [x] Suite específica de privacidad y formularios: 13/13 pruebas aprobadas.
- [x] Build completo aprobado con 53 páginas generadas.
- [x] Seis formularios probados en Preview sin duplicaciones ni PII en GA4.
- [x] Prueba real controlada de Resend aprobada con destinatario de simulación; Respond.io reportó `disabled`.
- [x] Estados sin inventario comprobados con HTTP 200, canonical propio, mensaje útil y CTA.

### Después

- [ ] Confirmar SHA, deployment y variables del release.
- [ ] Verificar HTTP 200, canonical y metadata de `/casas-en-venta-puebla`, `/departamentos-en-venta-puebla` y `/administracion`.
- [ ] Verificar Home, Blindaje Legal y Torre Zaia sin cambios funcionales ni metadata inesperada.
- [ ] Ejecutar un formulario controlado con datos QA claramente identificados y confirmar una sola recepción.
- [ ] Confirmar que GA4 recibe sólo parámetros permitidos y no PII.
- [ ] Confirmar creación, reutilización y caducidad de `attribution_id` en una misma pestaña.
- [ ] Confirmar que WhatsApp conserva el mensaje y agrega sólo un UUID de referencia.
- [ ] Confirmar que Respond.io continúa en estado `disabled`.
- [ ] Confirmar que el aviso público corresponde exactamente al texto autorizado.
- [ ] Revisar errores de runtime y entregas de Resend durante la ventana de observación.

## 9. Rollback

- [ ] Registrar antes del lanzamiento el ID y URL del deployment de producción estable.
- [ ] Publicar primero un deployment inmutable y conservar la referencia del nuevo deployment.
- [ ] Definir como disparadores de rollback: formularios sin entrega, duplicación, exposición de PII en analítica, activación de Respond.io, errores 5xx, canonical incorrecto o regresión de rutas fuera de alcance.
- [ ] Ante un disparador, promover nuevamente el deployment estable anterior mediante Vercel y comprobar las rutas críticas.
- [ ] No ejecutar rollback de base de datos: esta fase no contiene migraciones. Los registros creados durante la ventana deben conservarse o tratarse conforme a la política, no eliminarse indiscriminadamente.
- [ ] Documentar incidente, periodo afectado, registros implicados y resultado de la reversión.

## 10. Decisiones finales de Dirección

- [ ] Autorizar la sustitución pública de `/aviso-privacidad` por el texto consolidado.
- [ ] Elegir el mecanismo mínimo para GA4: consentimiento previo o información/oposición documentada.
- [ ] Autorizar las notas informativas compactas para atribución y WhatsApp.
- [ ] Autorizar la migración de secretos heredados en Vercel.
- [ ] Confirmar si `LEAD_ENGINE_PROPERTY_PILOT_ENABLED` debe permanecer apagado o formar parte del lanzamiento.
- [ ] Aceptar temporalmente el riesgo de Next.js 14 y ausencia de lockfile, con actualización separada.
- [ ] Autorizar, después de resolver los bloqueos anteriores, push, merge y deployment de producción.
