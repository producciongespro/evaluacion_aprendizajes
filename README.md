# Evaluación de los Aprendizajes

Reingeniería frontend del sitio del Departamento de Evaluación de los Aprendizajes del MEP, desarrollada con React y guiada por las especificaciones de `specs/`.

## Requisitos

- Node.js 24 o superior.
- npm 11 o superior.

## Instalación

```bash
npm install
```

Para instalar el navegador usado por las pruebas E2E:

```bash
npx playwright install chromium
```

## Desarrollo

```bash
npm run dev
```

## Verificación

```bash
npm run lint
npm run format:check
npm run test
npm run build
npm run test:e2e
```

## Organización del repositorio

- `public-web/`: vista pública en React. `npm run build` genera `public-web/dist/`.
- `admin-web/`: espacio reservado para el panel editorial.
- `api/`: espacio reservado para el servidor y los datos.
- `app/`: sitio heredado, conservado sin cambios.
- `specs/`: especificaciones y criterios de aceptación.

Los comandos de instalación, desarrollo, compilación y pruebas se mantienen en la raíz. El nombre de la carpeta no cambia por sí solo las URLs públicas. Antes de publicar, verificar la base y el retorno de rutas en el servidor institucional.

## Proceso

Antes de implementar una funcionalidad, consultar `AGENTS.md`, `specs/spec-driven-dev.md` y la especificación correspondiente en `specs/features/`.

## Prototipo local del panel y la API

Solo para datos ficticios. No usa Entra ID ni una base de datos. Las pantallas de prueba son independientes de la vista pública real.

```bash
npm run prototype:build
npm run prototype:start
```

Abrí `http://127.0.0.1:4178/admin` para crear y publicar un borrador o `http://127.0.0.1:4178/vista-prueba` para comprobar qué se ve públicamente. La API escucha solo en la máquina local y pierde los datos al detenerla. No debe desplegarse.

Verificación: `npm run prototype:test` comprueba la API; `npm run prototype:test:browser` comprueba el recorrido en Chromium después de compilar.

### Laboratorio de reemplazo de PDF en MySQL

Usa una base y un volumen propios. No publica puertos de MySQL y no requiere credenciales institucionales. En PowerShell, para iniciar una copia nueva desde la raíz:

```powershell
$project = 'evaluacion-pdf-demo-' + [guid]::NewGuid().ToString('N').Substring(0,8)
$env:EVAL_PDF_ROOT_PASSWORD = [guid]::NewGuid().ToString('N')
$env:EVAL_PDF_PASSWORD = [guid]::NewGuid().ToString('N')
docker compose -p $project -f compose.pdf-lab.yml up -d
$env:EVAL_PDF_CONTAINER = docker compose -p $project -f compose.pdf-lab.yml ps -q db | ForEach-Object { docker inspect --format '{{.Name}}' $_ } | ForEach-Object { $_.TrimStart('/') }
$env:PROTOTYPE_PORT = '4180'
npm.cmd run prototype:build
npm.cmd run prototype:start
```

En el panel local, la sección **Versiones de PDF** permite preparar y publicar una versión 2 de muestra. La vista pública de prueba descarga el PDF vigente desde una URL fija. La prueba de Chromium se ejecuta con `node admin-web/pdf-lab.browser.mjs` sobre un volumen nuevo; también reinicia ese contenedor para comprobar persistencia. Detené solo este proyecto con `docker compose -p $project -f compose.pdf-lab.yml stop` cuando terminés. No versionar claves ni desplegar el laboratorio.
