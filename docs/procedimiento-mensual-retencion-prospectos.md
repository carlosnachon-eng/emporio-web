# Procedimiento mensual de revisión de prospectos sin contrato

> Procedimiento preparado para aprobación operativa. No ejecuta borrados automáticos ni autoriza eliminaciones sin revisión.

## Responsables

- **Administración:** ejecuta la revisión mensual, documenta resultados y mantiene la bitácora.
- **Jurídico:** determina excepciones, bloqueos y procedencia de eliminación o disociación.
- **Responsable técnico de cada sistema:** ejecuta únicamente las acciones aprobadas y aporta evidencia.

## Frecuencia y alcance

La revisión se realizará una vez al mes sobre prospectos sin contrato cuya última interacción comercial relevante tenga más de 12 meses. Deben revisarse, como mínimo, los registros activos en Supabase, los buzones que reciben formularios y los registros asociados que puedan localizarse sin tratar más datos de los necesarios.

No reinician el plazo los mensajes automáticos, intentos de contacto sin respuesta, consultas internas ni campañas no solicitadas.

## Pasos verificables

1. Administración abre una bitácora con fecha, responsable, sistemas revisados y periodo de corte.
2. Genera una lista de candidatos usando sólo identificador interno, fecha de última interacción y sistema de origen. La lista de trabajo no debe incluir datos personales adicionales si no son necesarios.
3. Comprueba que cada candidato sea un prospecto sin contrato y que la fecha corresponda a una interacción comercial relevante.
4. Se excluyen y documentan los registros con relación vigente, solicitud abierta, expediente contractual, reclamación, solicitud ARCO, obligación legal o instrucción de conservación.
5. Jurídico revisa los candidatos restantes y determina por registro o lote si procede bloqueo, eliminación, disociación o conservación justificada.
6. El responsable técnico prepara una copia de seguridad o mecanismo de reversión cuando resulte apropiado y ejecuta sólo las acciones autorizadas.
7. Administración verifica mediante muestreo que el resultado coincide con la autorización y registra cantidades, sistemas, resultado, incidencias y responsable.
8. La bitácora conserva evidencia de la revisión y de las excepciones sin replicar innecesariamente los datos eliminados.

## Bitácora mínima

| Campo | Registro |
|---|---|
| Mes y fecha de revisión | |
| Responsable de Administración | |
| Revisor de Jurídico | |
| Sistemas revisados | |
| Fecha límite aplicada | |
| Candidatos detectados | |
| Excepciones aprobadas | |
| Bloqueados | |
| Eliminados | |
| Disociados | |
| Incidencias o acciones pendientes | |
| Evidencia de verificación | |

## Estado técnico al preparar este procedimiento

- No se implementó una tarea automática de eliminación.
- La revisión de Supabase detectó cero solicitudes de propiedad con más de 12 meses al 26 de noviembre de 2026.
- Cualquier primera ejecución con eliminación requiere autorización operativa y jurídica específica.
