# Defectos

## Estado de la ejecucion

No se encontraron defectos funcionales confirmados durante la validacion automatizada actual.

Resultado de referencia:

- `npm run test:api`: escenarios API ejecutados correctamente.
- `npm run test:ui`: escenario UI ejecutado correctamente.
- `npm run test:all`: regresion API + UI ejecutada correctamente.

## Defectos encontrados

| ID | Titulo | Severidad | Estado | Comentario |
| --- | --- | --- | --- | --- |
| N/A | Sin defectos funcionales confirmados | N/A | Cerrado | La suite automatizada paso en la validacion realizada. |

## Formato sugerido

| ID | Titulo | Severidad | Ambiente | Pasos | Resultado esperado | Resultado actual | Evidencia | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DEF-001 | Ejemplo si se detecta un defecto | Media | Contact List App | 1. Abrir login 2. Ingresar credenciales validas 3. Enviar formulario | El usuario ingresa a la lista de contactos | Se muestra error inesperado | Screenshot/reporte | Abierto |

## Observaciones preventivas

- La aplicacion indica que la base de datos puede ser purgada para reducir costos. Si una prueba falla por datos inexistentes, se debe confirmar disponibilidad del ambiente antes de clasificarlo como defecto funcional.
- Si la UI cambia textos o IDs HTML, el fallo puede corresponder a mantenimiento de automatizacion y no necesariamente a defecto del producto.
