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
