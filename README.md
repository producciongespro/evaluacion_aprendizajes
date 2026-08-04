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

## Estructura heredada

El directorio `app/` contiene el sitio anterior y se conserva temporalmente como referencia. La nueva aplicación se encuentra en `src/`; no se debe modificar o eliminar el sitio heredado sin una especificación y autorización explícitas.

## Proceso

Antes de implementar una funcionalidad, consultar `AGENTS.md`, `specs/spec-driven-dev.md` y la especificación correspondiente en `specs/features/`.
