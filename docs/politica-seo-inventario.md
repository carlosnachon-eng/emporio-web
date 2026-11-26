# Política SEO para inventario inmobiliario

Esta política evita eliminar fichas útiles o redirigir propiedades en masa sin conocer su situación. La decisión se toma por inmueble y requiere que el estado comercial esté confirmado.

| Estado confirmado | Respuesta | Indexación | Experiencia pública | Acción operativa |
| --- | ---: | --- | --- | --- |
| Publicada | 200 | `index, follow` | Ficha y contacto activos | Mantener en categorías correspondientes |
| Reservada | 200 | `index, follow` | Aviso de reserva y contacto | Mantener visible mientras exista posibilidad comercial real |
| Vendida | 200 | `index, follow` | Estado vendido, sin formulario, con alternativas | Conservar como referencia; revisar demanda y enlaces antes de retirarla |
| Rentada | 200 | `index, follow` | Estado rentado, sin formulario, con alternativas | Conservar como referencia; revisar demanda y enlaces antes de retirarla |
| Retirada temporalmente | 200 | `noindex, follow` | Aviso neutral y fecha interna de revisión | Revalidar el estado; no redirigir mientras pueda regresar |
| Retirada definitivamente | 410 | `noindex, follow` | Mensaje de no disponibilidad | Sólo después de confirmar que no existe sustituto equivalente ni valor histórico que conservar |
| Desconocida o URL inválida | 404 | `noindex, follow` | No encontrada | Investigar si fue un error de URL o carga |

## Cuándo usar una redirección 301

Una 301 sólo procede cuando existe una URL individual realmente equivalente: el mismo inmueble publicado con una URL consolidada, o un duplicado confirmado. No se redirigen masivamente fichas retiradas a Home, `/propiedades` ni a una categoría; esa práctica confunde al usuario y puede producir *soft 404*.

## Verificación obligatoria antes de cambiar una ficha

1. Confirmar estado con el responsable comercial.
2. Revisar si la propiedad puede regresar al mercado.
3. Comprobar clics, impresiones, enlaces externos y conversiones históricas de la URL.
4. Buscar duplicados o una ficha equivalente real.
5. Verificar que las categorías sólo incluyan inventario publicado o reservado.
6. Registrar responsable, fecha y decisión aplicada.
7. Revisar Search Console después del cambio sin solicitar eliminaciones masivas.

El estado `temporarily_withdrawn` queda diseñado pero no debe usarse en producción hasta que el modelo de datos y el flujo operativo lo adopten de manera explícita.
