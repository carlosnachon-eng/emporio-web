# Política interna propuesta de conservación y eliminación de datos

> **Borrador operativo para revisión de Dirección y Jurídico. No publicar ni considerar implementado hasta su aprobación.**

## 1. Objetivo

Establecer criterios internos para conservar, bloquear, cancelar, suprimir o disociar los datos personales tratados por Emporio Inmobiliario, procurando que cada categoría se mantenga únicamente durante el tiempo necesario para sus finalidades y las obligaciones aplicables.

Esta política no sustituye el aviso de privacidad, los contratos ni las obligaciones legales específicas. Tampoco afirma que exista eliminación automática en sistemas donde todavía no se ha implementado o verificado.

## 2. Alcance

Aplica a los datos recabados mediante el sitio web, formularios comerciales, solicitudes relacionadas con propiedades, correos electrónicos, bases de datos, expedientes contractuales y respaldos vinculados con Emporio.

Respond.io permanece fuera del flujo activo de la Fase 1. No deberá incorporarse a este inventario como repositorio operativo hasta que su integración sea autorizada, documentada y validada.

## 3. Roles operativos

- **Administración:** recibe solicitudes ARCO en administracion@emporioinmobiliario.com.mx, coordina la localización de registros y mantiene evidencia de su atención.
- **Jurídico:** revisa las respuestas, procedencia, excepciones, bloqueos, obligaciones de conservación y ampliaciones justificadas.
- **Responsables de cada sistema:** identifican los registros correspondientes, ejecutan las medidas autorizadas y documentan el resultado.
- **Dirección:** aprueba cambios de plazo, incorporación de proveedores y automatizaciones de conservación o eliminación.

## 4. Principios de conservación

1. Conservar sólo los datos necesarios para finalidades informadas, relaciones vigentes y obligaciones aplicables.
2. Calcular los plazos a partir del evento definido para cada categoría y documentar las excepciones.
3. Suspender la eliminación cuando exista una solicitud vigente, relación contractual, reclamación, investigación, obligación legal, conservación probatoria o instrucción de Jurídico.
4. Evitar duplicados y limitar el acceso según funciones.
5. No afirmar ni registrar una eliminación como automática mientras el control no esté implementado y probado.
6. Documentar toda eliminación, bloqueo, disociación o excepción relevante sin conservar innecesariamente los datos que se pretendían eliminar.

## 5. Matriz propuesta de conservación

| Categoría | Ejemplos y sistemas detectados | Inicio del cómputo | Plazo o criterio | Acción prevista | Estado del control |
|---|---|---|---|---|---|
| Identificadores temporales de atribución | `attribution_id`, primera y última interacción en `sessionStorage` | Creación del identificador | Máximo 24 horas; puede desaparecer antes al cerrar la pestaña o borrar el almacenamiento de sesión | Caducidad en navegador | Implementado en código; debe conservarse la prueba de funcionamiento |
| Identificador de envío o clic | `lead_id` asociado con formularios o referencias de WhatsApp | Generación del identificador | Se conserva con el registro al que esté asociado y sigue la categoría de ese registro | Eliminar o disociar junto con el registro principal | Implementado como identificador seudónimo; no existe depuración central automática documentada |
| Prospectos sin contrato | Formularios generales, solicitudes de propietarios, administración e interés en propiedades | Última interacción comercial relevante documentada | 12 meses, salvo solicitud vigente u otra excepción legal aplicable | Eliminar, bloquear o disociar según determine Jurídico y el sistema | Plazo aprobado; ejecución automática no implementada ni verificada |
| Clientes y operaciones vigentes | Datos de personas con servicio u operación formalizada | Cierre o terminación de la relación correspondiente | Durante la relación y posteriormente por los plazos legales, fiscales, contractuales, probatorios o de prescripción aplicables | Bloqueo y posterior cancelación o supresión cuando proceda | Plazos específicos pendientes de inventario y validación jurídica; no se asigna un plazo genérico |
| Expedientes contractuales | Contratos, anexos, investigaciones, documentos de operación, administración, cobranza, reclamaciones y procedimientos | Cierre, terminación o evento jurídico aplicable | Conforme a la disposición y al tipo de expediente correspondiente | Conservación restringida, bloqueo y eliminación cuando legalmente proceda | Requiere matriz jurídica por tipo documental; no se presume eliminación automática |
| Correos electrónicos | Solicitudes enviadas mediante Resend y recibidas en buzones de Emporio | Última interacción o cierre de la relación vinculada | Según la categoría del registro: prospecto sin contrato, cliente u expediente | Depuración del buzón y, cuando proceda, solicitud o configuración en el proveedor | Retención y eliminación actuales del buzón y de Resend pendientes de verificación |
| Supabase | Solicitudes de interés en propiedades, datos operativos e identificadores asociados | Última interacción o evento de la categoría correspondiente | Según la categoría del registro almacenado | Consulta periódica, bloqueo, eliminación o disociación controlada | Existen escrituras de formularios de interés; no se verificó una tarea automática de eliminación |
| Analítica digital | Eventos de GA4 con ruta, evento, contexto, `lead_id`, `attribution_id` y etapa cuando aplica | Fecha del evento | Según la configuración efectiva de retención de GA4 que se confirme | Configurar retención y evitar dimensiones con datos personales | No se envían deliberadamente nombres, correos, teléfonos ni mensajes; configuración de retención y requisitos de consentimiento pendientes de revisión |
| Respaldos | Copias administradas por proveedores o procesos internos | Creación de cada respaldo | Según ciclos técnicos y obligaciones aplicables que se documenten | Expiración del respaldo o supresión conforme a capacidades del proveedor | Proveedores, ciclos, restauraciones y eliminación pendientes de inventario; no se presume borrado inmediato |
| Registros técnicos y de entrega | Logs de Vercel, identificadores y resultados de envío de Resend | Fecha del evento o entrega | Mínimo necesario para seguridad, diagnóstico y evidencia, según configuración contractual y técnica confirmada | Expiración o depuración conforme al proveedor y política interna | Configuración y retención efectivas pendientes de verificación |

## 6. Definición de última interacción comercial relevante

Para prospectos sin contrato, puede considerarse interacción comercial relevante una respuesta de la persona, una nueva solicitud, una llamada o conversación documentada, el envío de información solicitada, la coordinación de una visita o una actividad equivalente que demuestre seguimiento vigente.

No deberá reiniciarse el plazo únicamente por comunicaciones automáticas, intentos de contacto sin respuesta, consultas internas o campañas promocionales no solicitadas.

## 7. Procedimiento propuesto

1. Mantener un inventario de sistemas, responsables, tablas, buzones, carpetas, respaldos y proveedores.
2. Clasificar cada registro como prospecto sin contrato, cliente, operación, expediente contractual, solicitud ARCO, registro técnico u otra categoría aprobada.
3. Registrar, cuando sea viable, la fecha de última interacción comercial relevante y el fundamento de cualquier excepción.
4. Revisar periódicamente los registros que hayan alcanzado el plazo aplicable.
5. Solicitar revisión de Jurídico cuando exista una relación vigente, reclamación, obligación legal, expediente contractual o duda sobre la procedencia de la eliminación.
6. Ejecutar de forma controlada la eliminación, bloqueo o disociación autorizada en cada sistema y documentar el resultado.
7. Considerar los ciclos de respaldos y proveedores sin prometer eliminación inmediata cuando técnicamente no pueda realizarse.
8. Verificar mediante muestreo que el registro dejó de estar disponible en los sistemas activos que correspondan.

## 8. Proveedores tecnológicos detectados

La clasificación siguiente es operativa y deberá validarse contra los contratos, configuraciones, términos y finalidades efectivas:

| Proveedor o canal | Uso detectado | Clasificación preliminar que debe confirmarse |
|---|---|---|
| Vercel | Alojamiento, ejecución de la aplicación y logs técnicos | Posible encargado respecto de datos tratados por cuenta de Emporio; confirmar contrato y retención de logs |
| Supabase | Base de datos de propiedades y almacenamiento de solicitudes de interés; componentes piloto desactivables | Posible encargado respecto de la base administrada por Emporio; confirmar proyecto, tablas, respaldos, regiones, accesos y retención |
| Resend | Envío de correos transaccionales de formularios | Posible encargado; confirmar contenido conservado, logs, destinatarios, subencargados y eliminación |
| Google Analytics 4 | Analítica de navegación y eventos seudónimos | Clasificación jurídica y base aplicable pendientes de revisión según configuración, términos, finalidades y transferencias |
| WhatsApp/Meta | Canal externo abierto por decisión de la persona usuaria; puede recibir un mensaje y una referencia seudónima | Posible responsable independiente respecto de su propia plataforma; confirmar información previa y tratamiento aplicable |
| Google Maps | Enlaces y mapas para ubicación de inmuebles | Posible responsable independiente cuando la persona carga o abre el servicio; confirmar alcance real y mecanismo de información |
| Google Fonts mediante `next/font` | Descarga durante el proceso de compilación y servicio local desde el sitio | No se detectó una solicitud directa del navegador a Google Fonts en el comportamiento previsto; conservar verificación en cada cambio técnico |
| EasyBroker | Fuente o integración para información de inventario inmobiliario mediante credencial de API | Determinar si existe tratamiento de datos personales, el rol contractual y la información intercambiada antes de clasificarlo |
| Respond.io | Integración comercial prevista en código | Desactivado en la Fase 1; no autorizar ni transferir datos hasta completar evaluación, aviso y configuración |

## 9. Analítica y almacenamiento técnico

Antes de publicación, Jurídico y el responsable técnico deberán revisar:

- si GA4, `sessionStorage` y los identificadores seudónimos requieren información adicional, consentimiento, oposición o una herramienta de gestión de preferencias;
- la configuración efectiva de retención, señales regionales, Google Signals, publicidad, personalización y compartición de datos en GA4;
- que los eventos no incluyan nombres, correos, teléfonos, mensajes, documentos ni parámetros que permitan incorporar esos datos;
- que las referencias de WhatsApp sean seudónimas y estén limitadas a las páginas comerciales autorizadas;
- que cualquier nueva herramienta o finalidad se incorpore al inventario antes de activarse.

## 10. Controles pendientes antes de considerar vigente esta política

1. Aprobar la matriz jurídica de plazos para clientes y expedientes contractuales.
2. Verificar y documentar la retención real de buzones, Resend, Supabase, Vercel, GA4 y respaldos.
3. Definir responsables nominales por sistema y un calendario de revisión.
4. Diseñar y probar el procedimiento manual inicial de depuración de prospectos a 12 meses.
5. Evaluar posteriormente una automatización con registro, revisión, exclusiones y mecanismo de reversión; no asumir que ya existe.
6. Validar la clasificación contractual de proveedores y las transferencias aplicables.
7. Resolver los requisitos adicionales de información, consentimiento u oposición para analítica y almacenamiento técnico.
