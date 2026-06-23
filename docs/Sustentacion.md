# Sustentacion

## Guion sugerido de 5 a 7 minutos

### 1. Contexto y objetivo (30 segundos)

Esta solucion automatiza pruebas de regresion para Contact List App, una aplicacion demo con interfaz web y API REST para gestionar usuarios y contactos. El objetivo fue cubrir los flujos criticos pedidos en el reto: autenticacion y CRUD de contactos, usando JavaScript, Playwright y Gherkin.

### 2. Stack y cumplimiento del reto (45 segundos)

El runner principal es Cucumber porque Gherkin era obligatorio. Playwright se usa en dos niveles: `request` para API y navegador para UI. Para la UI se implemento Page Object Model, que era uno de los patrones permitidos junto con Screenplay. El proyecto funciona localmente con los scripts `test:api`, `test:ui`, `test:all` y `test:report`.

### 3. Composicion del proyecto (1 minuto)

La carpeta `features/` contiene los escenarios de negocio escritos en Gherkin y separados por capa: `features/api` y `features/ui`. Los steps estan separados en `features/step_definitions/api` y `features/step_definitions/ui`. La carpeta `src/api` encapsula los llamados REST, `src/pages` contiene los Page Objects y `src/support` contiene hooks, World y generacion de datos de prueba.

### 4. Como funciona la automatizacion API (1 minuto)

Los escenarios API crean usuarios dinamicos para evitar dependencia de datos fijos. Al crear o iniciar sesion se guarda el token en el contexto del escenario. Con ese token se ejecutan operaciones sobre contactos: crear, listar, consultar, actualizar y eliminar. Tambien se incluye un caso negativo donde se consulta contactos sin token y se valida que la API rechace la solicitud con 401.

### 5. Como funciona la automatizacion UI (1 minuto)

El escenario UI prepara el usuario por API para ahorrar tiempo y reducir fragilidad, pero el flujo funcional de contacto se hace desde el navegador: login, crear contacto, verlo en la lista, abrir detalle, editar, validar datos actualizados y eliminar. Los selectores y acciones estan en Page Objects, por eso los steps quedan legibles y orientados a negocio.

### 6. Criterio del plan de pruebas (1 minuto)

El plan se definio priorizando riesgo y valor de negocio. Autenticacion y CRUD son los flujos centrales de la aplicacion; si fallan, el producto pierde su funcion principal. Por eso hay casos positivos para confirmar el camino feliz, negativos para validar restricciones como autenticacion obligatoria y una suite de regresion que junta API y UI para confirmar estabilidad antes de una entrega.

### 7. Evidencias, defectos y cierre (45 segundos)

La ejecucion genera reportes JSON/HTML en `reports/` y un reporte consolidado con `npm run test:report`. Si aparece un fallo de UI, el hook adjunta screenshot al reporte. En la validacion actual no se encontraron defectos funcionales confirmados; si se detectan, se documentan en `docs/Defectos.md` con pasos, esperado, actual y evidencia.

## Decisiones tecnicas

- Se usa Cucumber como runner para cumplir el requisito de Gherkin obligatorio.
- Se usa Playwright tanto para API como para UI, aprovechando `request.newContext` y automatizacion de navegador.
- La UI usa Page Object Model para centralizar selectores y acciones por pantalla.
- Los steps estan separados entre `api` y `ui` para facilitar mantenimiento.
- Los datos se generan dinamicamente para evitar dependencia de datos fijos.

## Flujo API

1. Crear usuario.
2. Guardar token.
3. Consultar perfil autenticado.
4. Crear contacto.
5. Listar y consultar contacto.
6. Actualizar contacto.
7. Eliminar contacto.
8. Limpiar usuario.

## Flujo UI

1. Preparar usuario por API.
2. Abrir login.
3. Iniciar sesion con usuario preparado.
4. Crear contacto desde la UI.
5. Validar que aparece en la lista.
6. Abrir detalle.
7. Editar contacto.
8. Validar informacion actualizada.
9. Eliminar contacto.
10. Validar que ya no aparece en la lista.

## Como sustentar la solucion

- Mostrar `features/` para evidenciar los escenarios en lenguaje de negocio.
- Mostrar `src/pages/` para evidenciar Page Object Model.
- Mostrar `src/api/` para evidenciar encapsulamiento de endpoints.
- Ejecutar `npm run test:api`.
- Ejecutar `npm run test:ui`.
- Generar reporte con `npm run test:report`.

## Posibles mejoras

- Agregar ejecucion en multiples navegadores.
- Integrar CI con GitHub Actions.
- Agregar escenarios negativos de validacion de campos obligatorios.
- Agregar tags por prioridad, smoke y regression.
- Publicar reporte como artefacto de pipeline.
