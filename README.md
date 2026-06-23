# Kata Semisenior QA JSBR

Proyecto de automatizacion para Contact List App usando JavaScript, Playwright y Cucumber/Gherkin.

## Alcance

- API: usuarios, autenticacion y contactos.
- UI: login, creacion, consulta, edicion y eliminacion de contactos.
- Patron UI: Page Object Model.
- Features escritos en Gherkin.
- Steps separados para API y UI.
- Documentacion de plan de pruebas, defectos y sustentacion.

## Estructura

```text
features/
  api/                         # Escenarios Gherkin de API
  ui/                          # Escenarios Gherkin de UI
  step_definitions/
    api/                       # Steps de API
    ui/                        # Steps de UI
src/
  api/                         # Clientes API con Playwright request
  config/                      # Variables de ambiente
  pages/                       # Page Objects
  support/                     # Hooks, World y datos de prueba
docs/                          # Plan, defectos y sustentacion
scripts/                       # Reporte HTML consolidado
reports/                       # Evidencias generadas
```

## Instalacion

Version recomendada de Node.js: 22 LTS. El proyecto tambien es compatible con Node.js 20 LTS.

```bash
npm install
npx playwright install chromium
```

En Windows con PowerShell restringido se recomienda usar:

```powershell
npm.cmd install
npx.cmd playwright install chromium
```

## Variables de ambiente

Copia `.env.example` como `.env` si necesitas ajustar valores.

```env
BASE_URL=https://thinking-tester-contact-list.herokuapp.com
API_BASE_URL=https://thinking-tester-contact-list.herokuapp.com
HEADLESS=true
BROWSER=chromium
DEFAULT_TIMEOUT=30000
```

## Ejecucion

```bash
npm run test:api
npm run test:ui
npm run test:all
npm run test:report
```

En Windows:

```powershell
npm.cmd run test:api
npm.cmd run test:ui
npm.cmd run test:all
npm.cmd run test:report
```

Los reportes quedan en `reports/`. El consolidado queda en `reports/html/index.html`.

### Que ejecuta cada script

| Script | Proposito | Perfil Cucumber |
| --- | --- | --- |
| `npm run test:api` | Ejecuta escenarios Gherkin marcados como API: usuarios, contactos y validacion negativa de autenticacion. | `api` |
| `npm run test:ui` | Ejecuta escenarios Gherkin UI en navegador usando Page Object Model. | `ui` |
| `npm run test:all` | Ejecuta toda la regresion automatizada API + UI. | `default` |
| `npm run test:report` | Genera reporte HTML consolidado a partir de los JSON de Cucumber. | N/A |

## Notas de diseno

- Cada escenario crea un usuario unico para reducir dependencia entre pruebas.
- Los contactos creados se limpian en hooks cuando quedan pendientes.
- Los escenarios UI usan API solo para preparar el usuario; el flujo funcional de contacto se ejecuta desde la interfaz.
- Ante fallos UI se adjunta screenshot al reporte Cucumber.
- El Page Object Model esta implementado en `src/pages/`: cada clase representa una pantalla y expone acciones de negocio, dejando los selectores fuera de los steps.
- Los escenarios positivos, negativos y de regresion se identifican con tags como `@positive`, `@negative` y `@regression`.

## Dependencias locales necesarias

El proyecto no necesita archivos locales externos para ejecutarse. El PDF original del reto solo se usa como referencia de evaluacion y no es dependencia del codigo.

## Antes de subir a GitHub

- Confirmar que `node_modules/`, `.env`, reportes, screenshots, videos y trazas no se incluyan en el commit.
- Mantener versionados `package.json` y `package-lock.json` para instalar dependencias de forma reproducible.
- Ejecutar `npm run test:all` antes del push final.
- Generar el reporte con `npm run test:report` solo como evidencia local; los reportes generados estan ignorados por Git.
- Revisar que `.env.example` no tenga credenciales reales.

## Sustentacion rapida

1. Ejecutar `npm run test:api` para demostrar cobertura de servicios.
2. Ejecutar `npm run test:ui` para demostrar flujo end-to-end con Page Object Model.
3. Ejecutar `npm run test:report` para presentar reporte consolidado.
4. Revisar `docs/PlanDePruebas.md`, `docs/Defectos.md` y `docs/Sustentacion.md`.
