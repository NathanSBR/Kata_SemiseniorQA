# Plan de Pruebas

## Objetivo

Validar los flujos criticos de Contact List App desde API y UI, asegurando que un usuario pueda autenticarse y administrar contactos mediante operaciones CRUD.

## Alcance

Incluido:

- Creacion de usuarios por API.
- Login y logout por API.
- Consulta de perfil autenticado.
- Creacion, consulta, actualizacion, listado y eliminacion de contactos por API.
- Login UI.
- Creacion, consulta, edicion y eliminacion de contactos por UI.
- Evidencia en reportes Cucumber HTML/JSON y screenshots en fallo.

No incluido:

- Pruebas de carga o rendimiento.
- Pruebas de accesibilidad completas.
- Validaciones visuales pixel a pixel.
- Pruebas en multiples navegadores dentro de la ejecucion por defecto.

## Estrategia

- Los escenarios estan escritos en Gherkin para expresar comportamiento esperado.
- API se automatiza con `playwright.request`.
- UI se automatiza con Playwright y Page Object Model.
- Los datos se generan de forma dinamica para evitar colisiones.
- Cada escenario usa usuarios independientes y los elimina al finalizar.

## Tipos de prueba

| Tipo | Cobertura | Herramienta |
| --- | --- | --- |
| Funcional API | Usuarios y contactos | Playwright request + Cucumber |
| Funcional UI | Login y CRUD contactos | Playwright browser + Cucumber |
| Regresion basica | Flujo API + UI completo | `npm run test:all` |
| Negativa API | Acceso sin token | Playwright request + Cucumber |

## Criterio usado para definir el plan

El plan se basa en los flujos de mayor valor y mayor riesgo del producto: autenticacion, autorizacion y CRUD de contactos. Se prioriza regresion porque el reto pide validar que las funciones existentes sigan operando al ejecutar cambios o nuevas versiones. La cobertura combina pruebas API para validar reglas de servicio de forma rapida y pruebas UI para confirmar que el usuario puede completar el flujo critico desde el navegador.

Los casos positivos cubren el camino feliz de negocio. Los casos negativos se enfocan en reglas de seguridad y validacion que podrian permitir acceso indebido o datos invalidos. Los casos de regresion agrupan los recorridos que deberian ejecutarse antes de entregar una nueva version.

## Casos de prueba positivos

| ID | Tipo | Capa | Caso | Resultado esperado | Automatizado |
| --- | --- | --- | --- | --- | --- |
| CP-API-001 | Positivo | API | Crear usuario y consultar perfil autenticado. | Usuario creado, token generado y perfil consultable. | Si |
| CP-API-002 | Positivo | API | Iniciar y cerrar sesion con usuario existente. | Login exitoso, token valido y logout correcto. | Si |
| CP-API-003 | Positivo | API | Crear, listar, consultar, actualizar y eliminar contacto. | Contacto cumple el ciclo CRUD completo. | Si |
| CP-UI-001 | Positivo | UI | Login y CRUD completo de contacto desde la interfaz. | El usuario crea, consulta, edita y elimina el contacto. | Si |

## Casos de prueba negativos

| ID | Tipo | Capa | Caso | Resultado esperado | Automatizado |
| --- | --- | --- | --- | --- | --- |
| CN-API-001 | Negativo | API | Consultar contactos sin token. | La API responde 401 y solicita autenticacion. | Si |
| CN-API-002 | Negativo | API | Crear contacto sin campos obligatorios. | La API rechaza la solicitud con error de validacion. | Pendiente |
| CN-API-003 | Negativo | API | Login con credenciales invalidas. | La API rechaza el acceso. | Pendiente |
| CN-UI-001 | Negativo | UI | Intentar login con credenciales invalidas. | La UI muestra mensaje de error y no permite ingresar. | Pendiente |
| CN-UI-002 | Negativo | UI | Intentar crear contacto sin nombre o apellido. | La UI/API muestra validacion y no crea el contacto. | Pendiente |

## Suite de regresion

| ID | Flujo | Escenarios incluidos | Comando |
| --- | --- | --- | --- |
| RG-001 | Regresion API | Usuarios, contactos y autorizacion sin token. | `npm run test:api` |
| RG-002 | Regresion UI | Login y CRUD completo de contacto. | `npm run test:ui` |
| RG-003 | Regresion total | API + UI. | `npm run test:all` |

## Criterios de entrada

- Node.js instalado.
- Dependencias instaladas con `npm install`.
- Browser instalado con `npx playwright install chromium`.
- Aplicacion y API disponibles publicamente.

## Criterios de salida

- Escenarios API ejecutados sin fallos.
- Escenarios UI ejecutados sin fallos.
- Reporte HTML generado.
- Defectos documentados con pasos, resultado esperado y resultado actual si aparecen.

## Riesgos

- La base de datos de la app publica puede ser purgada sin aviso.
- La disponibilidad de Heroku puede variar.
- Cambios en IDs o estructura HTML pueden impactar los Page Objects.
- Al ser una app publica de pruebas, los tiempos de respuesta pueden fluctuar.

## Matriz de cobertura

| Requerimiento | Escenario |
| --- | --- |
| Automatizar API usuarios | `features/api/users.feature` |
| Automatizar API contactos | `features/api/contacts.feature` |
| Automatizar caso negativo API | `features/api/contacts.feature` |
| Automatizar login UI | `features/ui/contact-crud.feature` |
| Automatizar creacion contacto UI | `features/ui/contact-crud.feature` |
| Automatizar edicion contacto UI | `features/ui/contact-crud.feature` |
| Automatizar consulta contacto UI | `features/ui/contact-crud.feature` |
| Automatizar eliminacion contacto UI | `features/ui/contact-crud.feature` |
| Gherkin obligatorio | Todos los `.feature` |
| Page Object Model | `src/pages/` |
