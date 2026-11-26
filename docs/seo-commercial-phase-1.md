# Fase 1 SEO comercial — propuesta implementada en rama

Rama de trabajo: `codex/seo-commercial-phase-1`. Esta entrega no modifica producción ni las automatizaciones activas de Respond.io.

## 1. Trazabilidad comercial

### Antes

- GA4 medía clics y envíos de formulario, pero no existía un identificador común para reconciliarlos con una conversación o una operación.
- El piloto de fichas generaba identidad cifrada, pero recibía la atribución como `null`.
- Un clic a WhatsApp podía contarse, aunque la persona nunca enviara el mensaje.

### Después propuesto

- Cada envío de formulario recibe un UUID anónimo `lead_id` y un `attribution_id` persistente.
- Se conservan durante la sesión, con caducidad máxima de 24 horas, la primera y última interacción: fuente, medio, campaña, ruta inicial, referencia sin query string y fecha. No se guardan datos personales en GA4.
- El `lead_id` aparece en el correo interno y viaja al registro de solicitudes y al piloto cifrado de fichas.
- Los enlaces a WhatsApp añaden `Referencia: <lead_id>` al mensaje precargado. `site_whatsapp_click` sigue significando sólo clic.
- Un endpoint autenticado acepta posteriormente las etapas `conversation_started`, `qualified`, `closed_won` y `closed_lost` y envía a GA4 únicamente `lead_id` y etapa.
- El adaptador de Respond.io está desactivado por defecto. Sólo se activa con `RESPONDIO_LEAD_SYNC_ENABLED=true`, una URL HTTPS y un token. Activarlo y mapear sus campos requiere autorización independiente.

## 2. Categorías de venta

### `/casas-en-venta-puebla`

| Elemento | Antes | Propuesta en rama |
| --- | --- | --- |
| Title | Plantilla: “Casas en venta en Puebla — Emporio Inmobiliario” | “Casas en venta en Puebla \| Opciones disponibles \| Emporio” |
| Description | Texto generado según cantidad de propiedades | “Consulta casas en venta en Puebla y su zona metropolitana. Compara ubicación, precio y características del inventario disponible con atención de Emporio.” |
| H1 | “Casas en venta en Puebla” | “Casas en venta en Puebla y zona metropolitana” |
| Contenido | Introducción genérica | Texto orientado a comparar y solicitar opciones vigentes |
| Enlaces | Guía relacionada | Departamentos en venta, inventario general y contacto |

### `/departamentos-en-venta-puebla`

| Elemento | Antes | Propuesta en rama |
| --- | --- | --- |
| Title | “Departamentos en venta en Puebla \| Precios y opciones \| Emporio” | “Departamentos en venta en Puebla \| Opciones disponibles \| Emporio” |
| Description | Afirmaba preventa o entrega inmediata sin depender del inventario real | Texto verificable sobre Puebla, Cholula y zona metropolitana |
| H1 | “Departamentos en venta en Puebla” | “Departamentos en venta en Puebla y zona metropolitana” |
| Contenido | Introducción genérica | Comparación, disponibilidad y solicitud de visita |
| Enlaces | Guía relacionada | Casas en venta, inventario general y contacto |

Ambas URLs conservan canonical y ruta. Se agrega `CollectionPage` además de `ItemList` y breadcrumbs. En la rama se mantienen en 200 cuando el inventario llega temporalmente a cero, mostrando una alternativa útil; autorizar este comportamiento para producción es una decisión explícita.

## 3. Administración

| Elemento | Antes | Propuesta en rama |
| --- | --- | --- |
| Title | “Administración de Propiedades en Puebla \| Emporio” | “Administración de Propiedades y Rentas en Puebla \| Emporio” |
| Description | Listado de funciones y honorario | Enfoque en propietarios, operación y seguimiento, sin añadir condiciones comerciales |
| H1 | “Administración de propiedades en Puebla, sin complicaciones” | “Administración de propiedades y rentas en Puebla, con seguimiento profesional” |
| Hero | Promesa general de recuperar tiempo | Explica qué se delega y cómo se informa al propietario |
| Separación de intención | No era explícita | Bloque que dirige administración de condominios a su landing específica |

No se tocaron Blindaje Legal, Torre Zaia ni otras páginas. Las condiciones comerciales existentes no fueron ampliadas ni usadas para crear nuevas promesas.

## 4. Riesgos y controles

- **Atribución:** se usa `sessionStorage`, con caducidad máxima de 24 horas y limpieza del identificador legado de `localStorage`. Bloquear el almacenamiento reduce la continuidad, pero no impide crear el `lead_id` del envío.
- **Prueba de inventario vacío:** sólo en entornos no productivos, `ENABLE_QA_EMPTY_INVENTORY_PREVIEW=true` permite usar `?qa_empty_inventory=1` para comprobar visualmente el estado vacío de una categoría comercial estable. La condición está bloqueada cuando `VERCEL_ENV=production`.
- **WhatsApp:** el identificador sólo llega al sistema comercial si la persona envía el mensaje; un clic no se reclasifica como conversación.
- **Respond.io:** el endpoint y los nombres reales de campos deben validarse antes de activar el adaptador. La integración falla de forma abierta y no bloquea el formulario.
- **Categorías sin inventario:** mantener 200 estabiliza la URL, pero exige una revisión editorial y comercial periódica para que el contenido siga siendo útil.
- **Administración:** modificar una página con visibilidad actual puede mover posición y CTR; debe medirse con periodos completos y sin atribuir causalidad prematura.
- **Inventario retirado:** aplicar 410 o 301 sin verificación inmueble por inmueble puede perder demanda o enlaces acumulados.

## 5. Autorizaciones requeridas para producción

1. Publicar el código de `lead_id`, primera/última interacción y eventos de ciclo comercial.
2. Aprobar el aviso de privacidad y retención aplicable a los identificadores internos.
3. Definir en Respond.io los campos `website_lead_id`, `attribution_id`, fuente, medio, landing y servicio; validar endpoint/token y después activar `RESPONDIO_LEAD_SYNC_ENABLED`.
4. Publicar las modificaciones de metadata, contenido, enlaces y schema de las dos categorías.
5. Autorizar que esas dos categorías respondan 200 cuando no haya inventario publicado.
6. Publicar la segunda iteración de `/administracion`.
7. Adoptar la política de inventario y, por separado, crear el estado operativo `temporarily_withdrawn` si Dirección lo necesita.

## 6. Medición a 30 y 60 días

### A 30 días

- Search Console por URL: clics, impresiones, CTR, posición y consultas comerciales no branded para las dos categorías y `/administracion`.
- GA4: sesiones orgánicas por landing, `site_whatsapp_click`, formularios enviados y `lead_id` únicos; no sumar clics como prospectos.
- Comercial: conversaciones iniciadas, prospectos calificados y razón calificados/formularios por `lead_id` reconciliado.
- Calidad técnica: errores de API, proporción de sincronizaciones Respond aceptadas/rechazadas cuando se autorice, 404/410 y estado de indexación.

### A 60 días

- Comparar dos bloques completos de 30 días contra el baseline previo, separando demanda (impresiones), ranking, CTR y conversión.
- Medir operaciones ganadas, valor cuando Dirección autorice su uso interno y tiempo desde primer contacto hasta cierre.
- Decidir mantener, iterar o revertir cada landing. No decidir por una sola métrica ni con muestras pequeñas.

La unidad comercial principal será `lead_id` reconciliado hasta prospecto calificado u operación cerrada, no el número bruto de eventos.
